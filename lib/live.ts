"use client";
// Live voice call with AI Sarvesh (Gemini Live API, native audio).
// Mic → 16 kHz PCM → Gemini; Gemini → 24 kHz PCM → speakers. The visitor can interrupt at any time.
// The API key stays on the server: /api/live/token hands out a single-use, locked token.
import { GoogleGenAI, type LiveServerMessage, type Session } from "@google/genai";

export type CallState = "mic" | "connecting" | "listening" | "speaking" | "ended" | "error";
type Handlers = {
  onState: (s: CallState, detail?: string) => void;
  onCaption: (who: "user" | "ai", text: string, final: boolean) => void;
  onLevel?: (v: number) => void; // mic level 0..1 for the animation
  onTool?: (name: string, args: Record<string, unknown>) => void; // e.g. show_section during the tour
};

// Runs on the audio thread: downsample the mic to 16 kHz 16-bit PCM in ~100 ms chunks.
const WORKLET = `
class Mic extends AudioWorkletProcessor {
  constructor() { super(); this.buf = []; this.ratio = sampleRate / 16000; this.pos = 0; }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0];
    if (!ch) return true;
    let peak = 0;
    for (let i = 0; i < ch.length; i++) { const a = Math.abs(ch[i]); if (a > peak) peak = a; }
    for (; this.pos < ch.length; this.pos += this.ratio) {
      const s = Math.max(-1, Math.min(1, ch[Math.floor(this.pos)]));
      this.buf.push(s < 0 ? s * 0x8000 : s * 0x7fff);
    }
    this.pos -= ch.length;
    if (this.buf.length >= 1600) {
      const out = new Int16Array(this.buf); this.buf = [];
      this.port.postMessage({ pcm: out.buffer, peak }, [out.buffer]);
    }
    return true;
  }
}
registerProcessor("mic", Mic);`;

function toBase64(buf: ArrayBuffer) {
  const b = new Uint8Array(buf); let s = "";
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromBase64(b64: string) {
  const s = atob(b64); const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

export class LiveCall {
  private session: Session | null = null;
  private micCtx: AudioContext | null = null;
  private outCtx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private node: AudioWorkletNode | null = null;
  private playing = new Set<AudioBufferSourceNode>();
  private nextAt = 0;
  private muted = false;
  private closed = false;
  private state: CallState = "connecting";
  private userText = "";
  private aiText = "";

  constructor(private h: Handlers) {}

  private set(s: CallState, detail?: string) {
    if (this.state === s && !detail) return;
    this.state = s; this.h.onState(s, detail);
  }

  /** Call from a click handler. `intro` tells AI Sarvesh how to open the call. */
  async start(intro: string) {
    // Audio contexts must be created inside the click, or Safari keeps them silent.
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.outCtx = new AC({ sampleRate: 24000 });
    this.micCtx = new AC();
    this.set("connecting");
    try {
      // Microphone first. Besides letting the visitor talk, a live mic is what lets the browser
      // play AI Sarvesh's voice without a tap on the page (Chrome and Safari allow sound while capturing).
      const perm = await navigator.permissions?.query({ name: "microphone" as PermissionName }).catch(() => null);
      if (perm?.state === "prompt") this.set("mic");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
      this.stream = stream;
      if (this.closed) return this.cleanup();
      this.set("connecting");
      const tokenRes = await fetch("/api/live/token", { method: "POST" }).then(r => r.json().then(j => ({ ok: r.ok, ...j })));
      if (this.closed) return this.cleanup();
      if (!tokenRes.ok || !tokenRes.token) throw new Error(tokenRes.error || "token");

      const ai = new GoogleGenAI({ apiKey: tokenRes.token, httpOptions: { apiVersion: "v1alpha" } });
      this.session = await ai.live.connect({
        model: tokenRes.model,
        config: {},
        callbacks: {
          onmessage: m => this.onMessage(m),
          onerror: e => { console.warn("AI Sarvesh voice error", e); this.fail("connection"); },
          onclose: e => { if (!this.closed) { console.warn("AI Sarvesh voice closed", e.code, e.reason); this.end(); } },
        },
      });

      // Mic → worklet → Gemini
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
      await this.micCtx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      const src = this.micCtx.createMediaStreamSource(stream);
      this.node = new AudioWorkletNode(this.micCtx, "mic");
      this.node.port.onmessage = (e: MessageEvent<{ pcm: ArrayBuffer; peak: number }>) => {
        this.h.onLevel?.(this.muted ? 0 : Math.min(1, e.data.peak * 3));
        if (this.muted || !this.session) return;
        this.session.sendRealtimeInput({ audio: { data: toBase64(e.data.pcm), mimeType: "audio/pcm;rate=16000" } });
      };
      src.connect(this.node);
      // If the browser won't allow sound yet (no click on the page), stop and let the site fall back.
      await Promise.race([Promise.all([this.micCtx.resume(), this.outCtx.resume()]), new Promise(r => setTimeout(r, 1500))]);
      if (this.outCtx.state !== "running") throw new Error("autoplay");

      // Let AI Sarvesh speak first.
      this.session.sendClientContent({ turns: [{ role: "user", parts: [{ text: intro }] }], turnComplete: true });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.fail(/denied|permission|NotAllowed/i.test(msg) ? "mic" : msg);
    }
  }

  private onMessage(m: LiveServerMessage) {
    const calls = m.toolCall?.functionCalls;
    if (calls?.length) {
      // Audio is generated ahead of playback, so act when the voice actually reaches this point.
      const ctx = this.outCtx;
      const wait = ctx ? Math.max(0, (this.nextAt - ctx.currentTime) * 1000) : 0;
      // If several sections arrive at once, show them one after another (~9 s apart), not all at once.
      calls.forEach((c, k) => {
        setTimeout(() => { if (!this.closed) { try { this.h.onTool?.(c.name || "", (c.args || {}) as Record<string, unknown>); } catch { /* ignore */ } } }, wait + k * 9000);
      });
      this.session?.sendToolResponse({ functionResponses: calls.map(c => ({ id: c.id, name: c.name, response: { result: "shown" } })) });
    }
    const sc = m.serverContent;
    if (!sc) return;
    if (sc.interrupted) { this.stopPlayback(); this.flushAi(); this.set("listening"); }
    for (const p of sc.modelTurn?.parts || []) if (p.inlineData?.data) this.play(p.inlineData.data);
    if (sc.inputTranscription?.text) {
      if (this.aiText) this.flushAi();
      this.userText += sc.inputTranscription.text;
      this.h.onCaption("user", this.userText.trim(), false);
    }
    if (sc.outputTranscription?.text) {
      if (this.userText) this.flushUser();
      this.aiText += sc.outputTranscription.text;
      this.h.onCaption("ai", this.aiText.trim(), false);
    }
    if (sc.turnComplete) { this.flushUser(); this.flushAi(); }
  }

  private flushUser() { if (this.userText.trim()) this.h.onCaption("user", this.userText.trim(), true); this.userText = ""; }
  private flushAi() { if (this.aiText.trim()) this.h.onCaption("ai", this.aiText.trim(), true); this.aiText = ""; }

  private play(b64: string) {
    const ctx = this.outCtx; if (!ctx) return;
    const bytes = fromBase64(b64);
    const pcm = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength >> 1);
    const buf = ctx.createBuffer(1, pcm.length, 24000);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 0x8000;
    const src = ctx.createBufferSource();
    src.buffer = buf; src.connect(ctx.destination);
    const at = Math.max(this.nextAt, ctx.currentTime + 0.03);
    src.start(at);
    this.nextAt = at + buf.duration;
    this.playing.add(src);
    this.set("speaking");
    src.onended = () => {
      this.playing.delete(src);
      if (!this.playing.size && !this.closed) this.set("listening");
    };
  }

  private stopPlayback() {
    for (const s of this.playing) { try { s.stop(); } catch { /* already stopped */ } }
    this.playing.clear(); this.nextAt = 0;
  }

  setMuted(on: boolean) { this.muted = on; }

  private fail(detail: string) {
    if (this.closed) return;
    console.warn("AI Sarvesh voice failed:", detail);
    this.set("error", detail);
    this.cleanup();
  }

  end() {
    if (this.closed) return;
    this.flushUser(); this.flushAi();
    this.set("ended");
    this.cleanup();
  }

  private cleanup() {
    this.closed = true;
    this.stopPlayback();
    try { this.session?.close(); } catch { /* ignore */ }
    this.session = null;
    this.node?.disconnect();
    this.stream?.getTracks().forEach(t => t.stop());
    this.micCtx?.close().catch(() => {});
    this.outCtx?.close().catch(() => {});
  }
}
