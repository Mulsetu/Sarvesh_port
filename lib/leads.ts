// Where AI Sarvesh's leads go. A lead is saved (and updated) as soon as the visitor shares any detail,
// so nothing is lost if they leave halfway.
// 1) Supabase table "portfolio_leads" (if SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set): one row per chat, kept up to date.
// 2) On your computer (npm run dev): leads/<chat id>.json in the project folder.
// 3) LEAD_WEBHOOK_URL (optional): one alert when a lead is complete (Google Sheet, Discord or Slack).
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export type Lead = {
  type: "project" | "consulting" | "team" | "job" | "";
  name: string; email: string; phone: string; company: string; country: string;
  need: string; budget: string; timeline: string;
  meeting: string; // the call slot the visitor asked for, e.g. "Tue 15 Dec 2026, 3 pm Dubai time" (Sarvesh confirms by email)
};
type Line = { role: string; content: string };

const FIELDS = ["name", "email", "phone", "company", "country", "need", "budget", "timeline", "meeting"] as const;
const TYPES = ["project", "consulting", "team", "job"];

export function cleanLead(x: Partial<Lead> & Record<string, unknown>): Lead {
  const s = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const t = s(x.type, 20).toLowerCase();
  // A misheard email ("home.co.uk") must not count as contact details; keep it visible in the need.
  let email = s(x.email, 160).toLowerCase().replace(/\s+/g, "").replace(/[.,;:!?)\]]+$/, "");
  let need = s(x.need, 600);
  if (email && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { if (!need.includes(email)) need = `${need}${need ? " " : ""}(unclear email heard: ${email})`.slice(0, 600); email = ""; }
  const phone = s(x.phone, 40).replace(/[^\d+]/g, "");
  return {
    type: (TYPES.includes(t) ? t : "") as Lead["type"],
    name: s(x.name, 120), email, phone: phone.replace(/\D/g, "").length >= 7 ? phone : "", company: s(x.company, 120),
    country: s(x.country, 60), need, budget: s(x.budget, 80), timeline: s(x.timeline, 80), meeting: s(x.meeting, 120),
  };
}

// Later values win, but an empty value never wipes out something we already know.
export function mergeLead(...parts: Partial<Lead>[]): Lead {
  const out = cleanLead({});
  for (const p of parts) {
    if (p.type) out.type = p.type;
    for (const f of FIELDS) if (p[f]) out[f] = p[f]!;
  }
  return out;
}

export const isComplete = (l: Lead) => !!(l.name && (l.email || l.phone));
const hasAnything = (l: Lead) => FIELDS.some(f => l[f]);

export async function saveLead(session: string, lead: Lead, transcript: Line[], notify: boolean, source: "chat" | "voice" = "chat") {
  if (!hasAnything(lead)) return;
  const status = isComplete(lead) ? "complete" : "partial";
  const chat = transcript.map(t => ({ role: t.role === "user" ? "visitor" : "ai", text: t.content.replace(/\[\[[\s\S]*?\]\]/g, "").trim() }));
  const row = { session_id: session, ...lead, type: lead.type || "project", status, source, transcript: chat, updated_at: new Date().toISOString() };
  if (notify) console.log("NEW LEAD", JSON.stringify({ ...lead, status }));

  await Promise.all([toSupabase(row), toFile(session, row), notify ? toWebhook(lead, chat, source) : null]);
}

async function toSupabase(row: Record<string, unknown>) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const headers: Record<string, string> = {
    apikey: key, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal",
  };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`; // legacy service_role JWT
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/portfolio_leads?on_conflict=session_id`, {
      method: "POST", headers, body: JSON.stringify(row), signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      const err = await r.text().catch(() => "");
      // Table created before the "meeting" column existed: save the slot in notes instead, so no lead is lost.
      if (/meeting/.test(err) && "meeting" in row) {
        const { meeting, ...rest } = row;
        if (meeting) rest.notes = `Call requested: ${meeting}`;
        console.warn("supabase lead: add the meeting column (see supabase/leads.sql); saved the slot in notes for now");
        return toSupabase(rest);
      }
      console.warn("supabase lead", r.status, err.slice(0, 300));
    }
  } catch (e) { console.warn("supabase lead failed", e); }
}

async function toFile(session: string, row: Record<string, unknown>) {
  if (process.env.VERCEL) return; // serverless disk is temporary; use Supabase there
  try {
    const dir = path.join(process.cwd(), "leads");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${session}.json`), JSON.stringify(row, null, 2));
  } catch (e) { console.warn("lead file", e); }
}

async function toWebhook(lead: Lead, chat: { role: string; text: string }[], source: string) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  const label = { project: "🚀 New project lead", consulting: "🧭 New consulting lead", team: "👥 New hire-a-team lead", job: "💼 New job enquiry", "": "🚀 New lead" }[lead.type];
  const text = [
    `${label} from AI Sarvesh${source === "voice" ? " (voice call)" : ""}`,
    `Name: ${lead.name}`, lead.email && `Email: ${lead.email}`, lead.phone && `Phone: ${lead.phone}`,
    lead.company && `Company: ${lead.company}`, lead.country && `Country: ${lead.country}`,
    `Need: ${lead.need || "-"}`, lead.budget && `Budget: ${lead.budget}`, lead.timeline && `Timeline: ${lead.timeline}`,
    lead.meeting && `📅 Call requested: ${lead.meeting} (confirm and email the invite)`,
  ].filter(Boolean).join("\n");
  const transcript = chat.map(c => `${c.role === "visitor" ? "Visitor" : "AI"}: ${c.text}`).join("\n").slice(-6000);
  const payload = url.includes("discord.com") ? { content: text.slice(0, 1900), allowed_mentions: { parse: [] } } // a visitor can never make the alert ping @everyone
    : url.includes("hooks.slack.com") ? { text }
    : { at: new Date().toISOString(), ...lead, transcript };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000) });
    if (!r.ok) console.warn("lead webhook", r.status);
  } catch (e) { console.warn("lead webhook failed", e); }
}
