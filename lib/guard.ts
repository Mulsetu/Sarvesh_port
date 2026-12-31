// Protections for the public API routes (chat, voice, live token, lead, students).
// These stop casual abuse. They are NOT a replacement for a WAF or bot check (see the security notes).

// Browsers always send an Origin header on a POST. It must be this site, so another website
// can't call our API from a visitor's browser. (A script can fake the header, which is why the
// rate limits and the global caps below also exist.)
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  try { return new URL(origin).host === host; } catch { return false; }
}

// Safety net on everything the AI says: never let a key or token leave the server, even if
// the model were tricked into repeating one.
const SECRET = /AIza[0-9A-Za-z_-]{25,}|eyJ[0-9A-Za-z_-]{20,}\.[0-9A-Za-z_-]{20,}\.[0-9A-Za-z_-]{10,}|sk-[A-Za-z0-9]{20,}|auth_tokens\/[\w-]{10,}/g;
export const redactSecrets = (text: string) => text.replace(SECRET, "[removed]");

// One shared budget for ALL visitors together, per server instance. If a botnet spreads its
// requests over many IPs, this still stops it draining the free Gemini quota.
const budgets = new Map<string, { n: number; reset: number }>();
export function overBudget(bucket: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const b = budgets.get(bucket);
  if (!b || now > b.reset) { budgets.set(bucket, { n: 1, reset: now + windowMs }); return false; }
  b.n += 1;
  return b.n > max;
}

// Read a JSON body, but refuse anything bigger than `max` bytes (so nobody can send us a huge payload).
export async function readJson(req: Request, max: number): Promise<Record<string, unknown> | null> {
  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > max) return null;
  try {
    const text = await req.text();
    if (text.length > max) return null;
    const v = JSON.parse(text);
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch { return null; }
}

export const forbidden = () => Response.json({ error: "forbidden" }, { status: 403 });
export const busy = () => Response.json({ error: "busy" }, { status: 503 });
