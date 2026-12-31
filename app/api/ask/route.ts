import { budgetOptions, timelineOptions } from "@/content/ai-training";
import { limited } from "@/lib/ratelimit";
import { sameOrigin, redactSecrets, overBudget, forbidden, busy, readJson } from "@/lib/guard";
import { GEMINI_BASE, geminiKey, blockedOnFreeTier } from "@/lib/gemini";
import { cleanLead } from "@/lib/leads";
import { salesPrompt, extractLead, updateLead, cleanMessages, sessionId, type Msg } from "@/lib/sales";

export const dynamic = "force-dynamic";

// Free-tier models get busy at times, so try a few in order.
const MODELS = [process.env.GEMINI_MODEL || "gemini-2.5-flash", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"];

async function ask(model: string, key: string, system: string, messages: Msg[]) {
  const r = await fetch(`${GEMINI_BASE}/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
      generationConfig: { temperature: 0.6, maxOutputTokens: 2048 },
    }),
  });
  if (!r.ok) throw new Error(`${model} ${r.status} ${(await r.text().catch(() => "")).slice(0, 200)}`);
  type Part = { text?: string; thought?: boolean };
  const data = (await r.json()) as { candidates?: { content?: { parts?: Part[] } }[] };
  const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought && typeof p.text === "string").map(p => p.text).join("").trim();
  if (!text) throw new Error(`${model} empty`);
  return text;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const key = geminiKey();
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });
  if (blockedOnFreeTier(req)) return Response.json({ error: "region" }, { status: 503 });
  if (limited(req, 40, 10 * 60 * 1000, "ask")) return Response.json({ error: "rate_limited" }, { status: 429 });

  if (overBudget("ask", 1500, 60 * 60 * 1000)) return busy();
  const body = (await readJson(req, 60_000)) as { messages?: unknown; session?: unknown; lead?: Record<string, unknown>; notified?: boolean } | null;
  if (!body) return Response.json({ error: "bad_request" }, { status: 400 });

  const messages = cleanMessages(body.messages);
  if (!messages.length || messages[messages.length - 1].role !== "user") return Response.json({ error: "bad_request" }, { status: 400 });
  while (messages.length && messages[0].role !== "user") messages.shift();
  const known = cleanLead(body.lead || {});

  const system = `${salesPrompt("chat")}\n\nLEAD SO FAR (already collected, don't ask again): ${JSON.stringify(known)}`;
  const extracting = extractLead(key, messages, known);
  let reply = "";
  for (const m of MODELS) {
    try { reply = await ask(m, key, system, messages); break; }
    catch (e) { console.warn("ask:", e instanceof Error ? e.message : e); }
  }
  if (!reply) return Response.json({ error: "busy" }, { status: 503 });

  // Read the hidden blocks the model adds for the website.
  const book = reply.includes("[[BOOK]]");
  const c = reply.match(/\[\[CHIPS\]\]([\s\S]*?)\[\[\/CHIPS\]\]/);
  const chips: string[] = c ? c[1].split("|").map(s => s.trim()).filter(Boolean).slice(0, 7) : [];
  reply = redactSecrets(reply).replace(/\[\[BOOK\]\]/g, "").replace(/\[\[CHIPS\]\][\s\S]*?(\[\[\/CHIPS\]\]|$)/g, "").replace(/\[\[LEAD\]\][\s\S]*?(\[\[\/LEAD\]\]|$)/g, "").replace(/\[\[[^\]]{0,60}\]\]/g, "").trim();

  const { lead, complete, notified } = await updateLead({
    key, session: sessionId(body.session), messages: [...messages, { role: "assistant", content: reply }],
    known, notified: !!body.notified, extracted: await extracting, source: "chat",
  });
  // If the model asked about budget or timeline but forgot the answer buttons, add them.
  if (!chips.length && /\?\s*$/.test(reply)) {
    const q = reply.slice(reply.lastIndexOf("\n") + 1).toLowerCase();
    if (!lead.budget && lead.type !== "job" && /budget/.test(q)) chips.push(...budgetOptions);
    else if (!lead.timeline && lead.type !== "job" && /(when|timeline|start|live|up and running|deadline)/.test(q)) chips.push(...timelineOptions);
  }
  return Response.json({ reply, book, chips, lead, complete, notified });
}
