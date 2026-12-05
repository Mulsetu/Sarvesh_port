// Creates YOUR voice in Gemini from two recordings and prints the voice id for GEMINI_VOICE.
//
// 1. sample.wav  — you speaking naturally for 10–30 seconds (quiet room, no music).
// 2. consent.wav — you reading Google's consent sentence, exactly as shown in
//    https://ai.google.dev/gemini-api/docs/voice-replication (it starts "I am the owner of this voice...").
//
// Run:  GEMINI_API_KEY=your_key node scripts/make-voice.mjs sample.wav consent.wav
// Easier option: do the same in Google AI Studio → Generate speech → Voice replication, and copy the voice_ id.

import fs from "node:fs";

const [sample, consent] = process.argv.slice(2);
const key = process.env.GEMINI_API_KEY;
if (!key || !sample || !consent) {
  console.error("Usage: GEMINI_API_KEY=... node scripts/make-voice.mjs sample.wav consent.wav");
  process.exit(1);
}
const b64 = f => fs.readFileSync(f).toString("base64");

const r = await fetch("https://generativelanguage.googleapis.com/v1beta/voices", {
  method: "POST",
  headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
  body: JSON.stringify({
    store: true,
    voice: {
      model: process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts",
      type: "replicated",
      display_name: "Sarvesh",
      replicated: {
        source_audio: { mime_type: "audio/wav", data: b64(sample) },
        consent_audio: { mime_type: "audio/wav", data: b64(consent) },
      },
    },
  }),
});
const data = await r.json().catch(() => ({}));
if (!r.ok) {
  console.error("Google said no:", r.status, JSON.stringify(data, null, 2));
  process.exit(1);
}
console.log("\nYour voice is ready. Add this in Vercel → Settings → Environment Variables:\n");
console.log(`GEMINI_VOICE=${data.id || data.name}\n`);
