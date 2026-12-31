import { limited } from "@/lib/ratelimit";
import { sameOrigin, overBudget, forbidden, busy, readJson } from "@/lib/guard";
import { geminiKey } from "@/lib/gemini";
import { updateLead, cleanMessages, sessionId } from "@/lib/sales";

export const dynamic = "force-dynamic";

// The browser sends the voice call's live transcript here after each turn;
// we pull out the lead details and save them like the text chat does.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const key = geminiKey();
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });
  if (limited(req, 80, 10 * 60 * 1000, "lead")) return Response.json({ error: "rate_limited" }, { status: 429 });
  if (overBudget("lead", 1500, 60 * 60 * 1000)) return busy();
  const body = (await readJson(req, 150_000)) as { messages?: unknown; session?: unknown; lead?: Record<string, unknown>; notified?: boolean } | null;
  if (!body) return Response.json({ error: "bad_request" }, { status: 400 });
  const messages = cleanMessages(body.messages, 60);
  const session = sessionId(body.session);
  if (!messages.some(m => m.role === "user") || !session) return Response.json({ error: "bad_request" }, { status: 400 });
  const r = await updateLead({ key, session, messages, known: body.lead || {}, notified: !!body.notified, source: "voice" });
  return Response.json(r);
}
