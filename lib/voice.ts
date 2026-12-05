"use client";
// Speaks text with Gemini's voice (via /api/voice). No robotic browser voice: if Gemini
// isn't available, it stays silent. Only ever starts from a click.
// Fires a "sarvesh:speaking" window event so the avatar can animate while talking.

let current: HTMLAudioElement | null = null;
let cloneAvailable: boolean | null = null;

function emit(on: boolean) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("sarvesh:speaking", { detail: on }));
}

export function stopSpeaking() {
  if (current) { current.pause(); current = null; }
  emit(false);
}

export async function speak(text: string, onEnd?: () => void) {
  stopSpeaking();
  if (cloneAvailable !== false) {
    try {
      const r = await fetch("/api/voice", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }),
      });
      if (r.ok && (r.headers.get("content-type") || "").includes("audio")) {
        cloneAvailable = true;
        const url = URL.createObjectURL(await r.blob());
        const a = new Audio(url);
        current = a;
        a.onended = () => { URL.revokeObjectURL(url); current = null; emit(false); onEnd?.(); };
        a.onpause = () => emit(false);
        await a.play();
        emit(true);
        return;
      }
      cloneAvailable = false;
    } catch {
      cloneAvailable = false;
    }
  }
  onEnd?.();
}
