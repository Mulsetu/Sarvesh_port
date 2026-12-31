// Small in-memory rate limit per visitor IP. Good enough for a portfolio on Vercel
// (each server instance keeps its own counts). Protects your API credits from abuse.
const hits = new Map<string, { n: number; reset: number }>();

// `bucket` keeps each feature's count separate (chatting doesn't use up voice calls).
export function limited(req: Request, max: number, windowMs: number, bucket = "default"): boolean {
  const who = req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || "";
  const ip = `${bucket}:${who.split(",")[0].trim() || "local"}`;
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now > h.reset) {
    hits.set(ip, { n: 1, reset: now + windowMs });
    if (hits.size > 5000) for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
    return false;
  }
  h.n += 1;
  return h.n > max;
}
