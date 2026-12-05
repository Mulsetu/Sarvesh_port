// Shared Gemini settings for the chat (/api/ask) and voice (/api/voice) routes.

export const GEMINI_BASE = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";

export function geminiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || undefined;
}

// Google's terms: the FREE tier may not be offered to users in the EEA, Switzerland or the UK.
// Until you switch on billing (and set GEMINI_BILLING=on), visitors from those countries get the
// "message me on WhatsApp" fallback instead of the AI. Vercel tells us the visitor's country.
const PAID_ONLY = new Set([
  // EU 27
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  // EU outermost regions with their own country codes
  "GF", "GP", "MQ", "RE", "YT", "MF",
  // Rest of the EEA, Switzerland, UK
  "IS", "LI", "NO", "CH", "GB",
]);

export function blockedOnFreeTier(req: Request): boolean {
  if ((process.env.GEMINI_BILLING || "").toLowerCase() === "on") return false;
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
  return PAID_ONLY.has(country);
}
