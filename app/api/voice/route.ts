import { limited } from "@/lib/ratelimit";
import { sameOrigin, overBudget, forbidden } from "@/lib/guard";
import { GEMINI_BASE, geminiKey, blockedOnFreeTier } from "@/lib/gemini";

export const dynamic = "force-dynamic";

// Speaks text with Gemini text-to-speech.
// GEMINI_VOICE = a prebuilt voice name (default "Charon") or YOUR replicated voice id ("voice_...").
// If this fails for any reason the site falls back to the visitor's browser voice.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const key = geminiKey();
  if (!key || (process.env.GEMINI_VOICE_ENABLED || "on").toLowerCase() === "off") {
    return Response.json({ error: "not_configured" }, { status: 404 });
  }
  if (blockedOnFreeTier(req)) return Response.json({ error: "region" }, { status: 404 });
  if (limited(req, 40, 10 * 60 * 1000, "tts")) return Response.json({ error: "rate_limited" }, { status: 429 });

  if (overBudget("tts", 600, 60 * 60 * 1000)) return Response.json({ error: "busy" }, { status: 404 });
  let text = "";
  try { text = String((await req.json()).text || "").slice(0, 900).trim(); } catch { /* empty */ }
  if (!text) return Response.json({ error: "bad_request" }, { status: 400 });

  const model = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
  const voice = process.env.GEMINI_VOICE || "Charon";
  try {
    const r = await fetch(`${GEMINI_BASE}/v1beta/interactions`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        input: [{
          type: "user_input",
          content: [{
            type: "text", text,
            annotations: [{ type: "speech_metadata", style: "warm, calm and conversational, like a friendly founder on a video call" }],
          }],
        }],
        response_format: { type: "audio" },
        generation_config: { speech_config: [{ voice }] },
      }),
    });
    if (!r.ok) {
      console.error("voice failed", r.status, (await r.text().catch(() => "")).slice(0, 500));
      return Response.json({ error: "upstream" }, { status: 502 });
    }
    const data = await r.json();
    const b64 = findAudio(data);
    if (!b64) return Response.json({ error: "upstream" }, { status: 502 });
    let audio: Buffer = Buffer.from(b64, "base64");
    if (audio.subarray(0, 4).toString("ascii") !== "RIFF") audio = wav(audio, 24000);
    return new Response(new Uint8Array(audio), { headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("voice failed", e);
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}

type Content = { type?: string; data?: string };
// Audio comes back in steps[].content[] (type "audio"); some SDK shapes also expose output_audio.
function findAudio(d: { steps?: { type?: string; content?: Content[] }[]; output_audio?: { data?: string } }): string | undefined {
  const parts = (d.steps || []).flatMap(s => s.content || []).filter(c => c.type === "audio" && c.data);
  return parts.length ? parts[parts.length - 1].data : d.output_audio?.data;
}

// Wraps raw 16-bit mono PCM in a WAV header so browsers can play it.
function wav(pcm: Buffer, rate: number): Buffer {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
