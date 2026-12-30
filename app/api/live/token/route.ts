import { GoogleGenAI, Modality, EndSensitivity, Type } from "@google/genai";
import { limited } from "@/lib/ratelimit";
import { sameOrigin, overBudget, forbidden, busy } from "@/lib/guard";
import { geminiKey, blockedOnFreeTier } from "@/lib/gemini";
import { salesPrompt } from "@/lib/sales";

export const dynamic = "force-dynamic";

// The live voice agent runs in the visitor's browser, straight to Gemini.
// The browser never sees the API key: it gets a short-lived, single-use token with the
// model, voice and sales instructions locked in, so it can't be used for anything else.
const LIVE_MODEL = process.env.GEMINI_LIVE_MODEL || "gemini-3.8-live";
// Male voices that sound human: Achird (friendly), Umbriel (easy-going), Zubenelgenubi (casual),
// Algieba (smooth), Sadachbia (lively). Charon sounds more like an announcer.
const VOICE = process.env.GEMINI_LIVE_VOICE || "Achird";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const key = geminiKey();
  if (!key || (process.env.GEMINI_VOICE_ENABLED || "on").toLowerCase() === "off") return Response.json({ error: "not_configured" }, { status: 503 });
  if (blockedOnFreeTier(req)) return Response.json({ error: "region" }, { status: 503 });
  if (limited(req, 8, 10 * 60 * 1000, "live")) return Response.json({ error: "rate_limited" }, { status: 429 });

  if (overBudget("live", 120, 60 * 60 * 1000)) return busy();
  try {
    const ai = new GoogleGenAI({ apiKey: key });
    const now = Date.now();
    const token = await ai.authTokens.create({
      config: {
        uses: 1,
        expireTime: new Date(now + 12 * 60 * 1000).toISOString(),       // a call can last up to ~12 minutes
        newSessionExpireTime: new Date(now + 60 * 1000).toISOString(),  // must connect within a minute
        liveConnectConstraints: {
          model: LIVE_MODEL,
          config: {
            responseModalities: [Modality.AUDIO],
            systemInstruction: salesPrompt("voice"), // built per call so today's date is always right
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            temperature: 0.7,
            // Reply quickly once the visitor stops talking.
            realtimeInputConfig: { automaticActivityDetection: { endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_HIGH, silenceDurationMs: 600 } },
            // Lets AI Sarvesh scroll the page to what it's talking about during the tour.
            tools: [{ functionDeclarations: [{
              name: "show_section",
              description: "Scroll the visitor's screen to a part of the portfolio and highlight it. Call it right when you start talking about that part.",
              parameters: { type: Type.OBJECT, properties: { section: { type: Type.STRING, enum: ["top", "trusted", "journey", "updates", "architecture", "build", "work", "more-work", "services", "contact"] } }, required: ["section"] },
            }] }],
          },
        },
        httpOptions: { apiVersion: "v1alpha" },
      },
    });
    return Response.json({ token: token.name, model: LIVE_MODEL }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("live token failed", e);
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}
