"use client";
import { useEffect, useRef, useState } from "react";
import { person } from "@/content/profile";
import type { LiveCall, CallState } from "@/lib/live";

// The voice-call code (Gemini Live SDK, ~90 KB) loads just after the page shows, not with it.
type LiveMod = typeof import("@/lib/live");
let liveMod: LiveMod | null = null;
const loadLive = () => import("@/lib/live").then(m => (liveMod = m));

type Lead = { type: string; name: string; email: string; phone: string; company: string; country: string; need: string; budget: string; timeline: string; meeting?: string };
type Msg = { role: "user" | "assistant"; content: string; book?: boolean; error?: boolean; chips?: string[]; lead?: Lead; voice?: boolean };

const GREETING: Msg = {
  role: "assistant",
  content: "Hi, I'm AI Sarvesh 👋 an AI trained on my real work. Tell me what you want to build, or talk to me live by voice in your language.",
};
const SUGGESTIONS = [
  "I want to build a website or app",
  "I need an AI voice or WhatsApp agent",
  "I need tech or AI consulting",
  "I want to hire developers or hire you",
];
// A WhatsApp message with the lead's details filled in, so nothing gets lost.
const waText = (l: Lead) => `${person.whatsapp}?text=${encodeURIComponent(
  `Hi Sarvesh, I just spoke with AI Sarvesh.\nName: ${l.name}\n${l.company ? `Company: ${l.company}\n` : ""}${l.type === "job" ? "Role" : "Need"}: ${l.need}${l.budget ? `\nBudget: ${l.budget}` : ""}${l.timeline ? `\nTimeline: ${l.timeline}` : ""}${l.meeting ? `\nCall requested: ${l.meeting}` : ""}`)}`;

// One id per conversation (chat and voice together), so the lead row is updated instead of duplicated.
function chatId() {
  try {
    let id = sessionStorage.getItem("ai-chat-id");
    if (!id) { id = (crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`); sessionStorage.setItem("ai-chat-id", id); }
    return id;
  } catch { return ""; }
}
const bookHref = person.booking || person.whatsapp;
// Quick-start buttons on the greeting card. The voice agent understands far more; visitors can also just speak.
// The first 6 show at once (plus the visitor's own browser language), the rest behind "More languages".
const LANGS = [
  { name: "English", label: "English", code: "en" }, { name: "Spanish", label: "Español", code: "es" },
  { name: "French", label: "Français", code: "fr" }, { name: "German", label: "Deutsch", code: "de" },
  { name: "Arabic", label: "العربية", code: "ar" }, { name: "Hindi", label: "हिंदी", code: "hi" },
  { name: "Portuguese", label: "Português", code: "pt" }, { name: "Italian", label: "Italiano", code: "it" },
  { name: "Dutch", label: "Nederlands", code: "nl" }, { name: "Russian", label: "Русский", code: "ru" },
  { name: "Turkish", label: "Türkçe", code: "tr" }, { name: "Polish", label: "Polski", code: "pl" },
  { name: "Japanese", label: "日本語", code: "ja" }, { name: "Chinese", label: "中文", code: "zh" },
  { name: "Korean", label: "한국어", code: "ko" }, { name: "Indonesian", label: "Bahasa Indonesia", code: "id" },
  { name: "Vietnamese", label: "Tiếng Việt", code: "vi" }, { name: "Thai", label: "ไทย", code: "th" },
  { name: "Urdu", label: "اردو", code: "ur" }, { name: "Bengali", label: "বাংলা", code: "bn" },
  { name: "Marathi", label: "मराठी", code: "mr" }, { name: "Gujarati", label: "ગુજરાતી", code: "gu" },
  { name: "Tamil", label: "தமிழ்", code: "ta" }, { name: "Telugu", label: "తెలుగు", code: "te" },
  { name: "Kannada", label: "ಕನ್ನಡ", code: "kn" }, { name: "Malayalam", label: "മലയാളം", code: "ml" },
  { name: "Punjabi", label: "ਪੰਜਾਬੀ", code: "pa" },
];
const QUICK = 6;
function langOrder() {
  // Put the visitor's own browser language among the first buttons.
  const mine = typeof navigator === "undefined" ? "" : (navigator.language || "").slice(0, 2).toLowerCase();
  const i = LANGS.findIndex(l => l.code === mine);
  if (i < QUICK) return LANGS;
  return [LANGS[0], LANGS[i], ...LANGS.slice(1).filter((_, k) => k + 1 !== i)];
}

const CALL_ERRORS: Record<string, string> = {
  mic: "I need microphone access to talk. Allow the mic in your browser and try again, or just type below.",
  region: "Live voice isn't available in your region yet. You can type to me here, or message the real Sarvesh on WhatsApp.",
  rate_limited: "Lots of calls right now. Try again in a few minutes, or type to me here.",
};

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" fill="currentColor" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
);

export default function AskSarvesh() {
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const leadRef = useRef<Partial<Lead>>({});
  const notifiedRef = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState(false);

  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [allLangs, setAllLangs] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const teaserRef = useRef(false);
  teaserRef.current = teaser;
  const autoRef = useRef(false);

  // Live voice call
  const callRef = useRef<LiveCall | null>(null);
  const [call, setCall] = useState<CallState | null>(null);
  const [muted, setMuted] = useState(false);
  const [caption, setCaption] = useState<{ who: "user" | "ai"; text: string } | null>(null);
  const levelRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<{ role: "user" | "assistant"; content: string }[]>([]); // chat + voice transcript for lead capture

  useEffect(() => {
    const i = new Image(); i.onload = () => setPhoto(true); i.src = "/me.jpg";
    // Fetch the voice-call code once the page is idle, well before the 3 s auto-greet.
    const t = setTimeout(() => { loadLive().catch(() => {}); }, 1200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" }); }, [msgs, busy]);

  function applyLead(data: { lead?: Lead; complete?: boolean; notified?: boolean }) {
    if (data.lead) {
      leadRef.current = data.lead;
      // Keep the confirmation card up to date (e.g. the call slot arrives after the email).
      const l = data.lead;
      setMsgs(ms => ms.some(x => x.lead) ? ms.map(x => x.lead ? { ...x, lead: l } : x) : ms);
    }
    const justDone = !!data.complete && !notifiedRef.current;
    if (data.notified) notifiedRef.current = true;
    return justDone ? data.lead : undefined;
  }

  async function send(text: string) {
    const q = text.trim().slice(0, 1000);
    if (!q || busy) return;
    const history = [...msgs.filter(m => !m.error && m !== GREETING), { role: "user" as const, content: q }];
    setMsgs(m => [...m, { role: "user", content: q }]);
    setInput("");
    setBusy(true);
    try {
      const r = await fetch("/api/ask", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })), session: chatId(), lead: leadRef.current, notified: notifiedRef.current }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) throw new Error(data.error || "offline");
      const lead = applyLead(data);
      setMsgs(m => [...m, { role: "assistant", content: data.reply, book: !!data.book, chips: data.chips?.length ? data.chips : undefined, lead }]);
    } catch (e) {
      const why = e instanceof Error ? e.message : "";
      setMsgs(m => [...m, {
        role: "assistant", error: true, book: true,
        content: why === "rate_limited"
          ? "That's a lot of questions! Let's continue on a call or WhatsApp."
          : why === "busy"
            ? "AI Sarvesh is busy right now. Try again in a minute, or message the real Sarvesh on WhatsApp."
            : "AI Sarvesh isn't available here right now. Message the real Sarvesh on WhatsApp instead.",
      }]);
    } finally {
      setBusy(false);
    }
  }

  // Send the voice transcript (plus any earlier chat) for lead capture.
  const saving = useRef<Promise<void> | null>(null);
  async function saveVoiceLead(final = false) {
    const all = logRef.current.slice(-60);
    if (!all.some(m => m.role === "user")) return;
    await saving.current; // keep updates in order
    saving.current = (async () => {
      try {
        const r = await fetch("/api/live/lead", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: all, session: chatId(), lead: leadRef.current, notified: notifiedRef.current }),
        });
        const data = await r.json().catch(() => ({}));
        const lead = r.ok ? applyLead(data) : undefined;
        if (lead) setMsgs(m => [...m, { role: "assistant", content: final ? "Thanks for the call!" : "Got your details.", lead, voice: true }]);
      } catch { /* the next turn will try again */ }
    })();
    await saving.current;
  }

  // How AI Sarvesh opens the call: in the language the visitor picked, offering a quick tour.
  // `auto` = AI Sarvesh joined by itself after the visitor scrolled; any problem quietly falls back to the greeting card.
  function startCall(lang?: string, auto = false) {
    if (callRef.current) { setOpen(true); return; }
    autoRef.current = auto;
    window.dispatchEvent(new Event("sarvesh:call"));
    setOpen(true); setTeaser(false);
    setCaption(null); setMuted(false);
    const earlier = msgs.filter(m => !m.error && m !== GREETING && !m.lead).map(({ role, content }) => ({ role, content }));
    logRef.current = earlier;
    const context = earlier.slice(-10).map(m => `${m.role === "user" ? "Visitor" : "AI"}: ${m.content}`).join("\n");
    const intro = context
      ? `(The visitor already chatted with you by text:\n${context}\nNow they started a voice call${lang ? ` and chose ${lang}; speak ${lang}` : ""}. Greet them warmly in one short sentence (by name if you know it, otherwise ask their good name), then continue from where the chat left off.)`
      : `(A visitor ${auto ? "is browsing my portfolio and you just joined by voice" : "opened a voice call from the website"}${lang ? ` and already chose ${lang}: speak ${lang} from now on, and skip the language question in the OPENING` : ""}. Start with the OPENING: just the first line, then listen.)`;
    const go = (L: LiveMod["LiveCall"]) => {
    if (callRef.current) return;
    const c = new L({
      onState: (s, detail) => {
        setCall(s);
        if (s === "error" && auto) { callRef.current = null; setCall(null); setOpen(false); setTeaser(true); return; }
        if (s === "error") {
          callRef.current = null;
          setMsgs(m => [...m, { role: "assistant", error: true, book: detail === "region", content: CALL_ERRORS[detail || ""] || "The voice line dropped. Try again, or type to me here." }]);
          setCall(null);
        }
        if (s === "ended") { callRef.current = null; setCall(null); setCaption(null); saveVoiceLead(true); }
      },
      onCaption: (who, text, final) => {
        if (!final) { setCaption({ who, text }); return; }
        const role = who === "user" ? "user" as const : "assistant" as const;
        logRef.current.push({ role, content: text });
        setMsgs(m => [...m, { role, content: text, voice: true }]);
        if (who === "ai") saveVoiceLead();
      },
      onLevel: v => { levelRef.current?.style.setProperty("--lvl", v.toFixed(2)); },
      onTool: (name, args) => { if (name === "show_section") showSection(String(args.section || "")); },
    });
    callRef.current = c;
    setCall("connecting");
    c.start(intro);
    };
    if (liveMod) go(liveMod.LiveCall);
    else {
      setCall("connecting");
      loadLive().then(m => go(m.LiveCall)).catch(() => { setCall(null); if (auto) { setOpen(false); setTeaser(true); } });
    }
  }
  const startRef = useRef(startCall);
  startRef.current = startCall;
  const endCall = () => callRef.current?.end();
  // Tour: scroll to the part of the page AI Sarvesh is talking about and glow it briefly.
  function showSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.querySelectorAll<HTMLElement>("[data-reveal]").forEach(e => e.classList.add("in"));
    el.classList.remove("ai-spot"); void el.offsetWidth; el.classList.add("ai-spot");
    setTimeout(() => el.classList.remove("ai-spot"), 2600);
  }
  const toggleMute = () => { const n = !muted; setMuted(n); callRef.current?.setMuted(n); };
  useEffect(() => () => callRef.current?.end(), []);

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const show = () => startRef.current();
    window.addEventListener("sarvesh:open-ai", show);
    // 3 seconds after landing, AI Sarvesh activates, unless my intro video is playing with sound;
    // then it waits for the video to finish and activates 3 seconds later. Once per visit.
    // Browsers only allow sound after the visitor has clicked or tapped the page: if they have,
    // AI Sarvesh starts talking by itself; if not, the greeting card with language buttons shows.
    let t: ReturnType<typeof setTimeout> | undefined;
    const introOn = () => !!(window as unknown as { sarveshIntro?: boolean }).sarveshIntro;
    const greet = () => {
      if (sessionStorage.getItem("ai-teased") || callRef.current) return;
      if (introOn()) return; // try again when the video ends
      sessionStorage.setItem("ai-teased", "1");
      // Start the voice straight away. The browser asks for the mic (only the first time);
      // as soon as it's allowed, AI Sarvesh starts talking. If the mic is blocked, the greeting card shows.
      startRef.current(undefined, true);
    };
    const onIntro = (e: Event) => {
      const on = !!(e as CustomEvent<boolean>).detail;
      setIntroPlaying(on);
      if (t) clearTimeout(t);
      if (on) { if (autoRef.current && callRef.current) { callRef.current.end(); setOpen(false); } } // the visitor chose my video: step aside
      else t = setTimeout(() => {
        // They tapped the video, so sound is allowed now: if my greeting card is still up, start talking.
        if (teaserRef.current && !callRef.current) startRef.current(undefined, true);
        else greet();
      }, 3000);
    };
    window.addEventListener("sarvesh:intro", onIntro);
    if (!sessionStorage.getItem("ai-teased")) t = setTimeout(greet, 3000);
    return () => { window.removeEventListener("sarvesh:open-ai", show); window.removeEventListener("sarvesh:intro", onIntro); if (t) clearTimeout(t); };
  }, []);
  useEffect(() => {
    if (!open) return;
    setTeaser(false);
    const id = setTimeout(() => inputRef.current?.focus(), 250);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && !callRef.current) setOpen(false); };
    window.addEventListener("keydown", esc);
    return () => { clearTimeout(id); window.removeEventListener("keydown", esc); };
  }, [open]);

  const speaking = call === "speaking";
  const avatar = <i className={speaking ? "talking" : undefined}>{photo ? <img src="/me.jpg" alt="" /> : "SG"}</i>;
  const status = call === "mic" ? "Allow your microphone" : call === "connecting" ? "Connecting…" : call === "speaking" ? "Speaking…" : call === "listening" ? (muted ? "Muted" : "Listening…") : "";

  return (
    <div className="ai-dock" id="ask">
      {teaser && !open && !introPlaying && (
        <div className="teaser greet" role="dialog" aria-label="AI Sarvesh says hello">
          <button className="x" aria-label="Dismiss" onClick={() => setTeaser(false)}>×</button>
          <div className="hi">
            <i>{photo ? <img src="/me.jpg" alt="" /> : "SG"}<span className="online" aria-hidden="true" /></i>
            <div>
              <b>Hello 👋 I&apos;m Sarvesh&apos;s AI.</b>
              <span>Pick your language. I&apos;ll give you a quick intro and tour of this portfolio, by voice.</span>
            </div>
          </div>
          <div className={`langs${allLangs ? " all" : ""}`}>
            {(() => { const list = langOrder(); return (allLangs ? list : list.slice(0, QUICK)).map(l => <button key={l.name} lang={l.code} onClick={() => startCall(l.name)}>{l.label}</button>); })()}
            {!allLangs && <button className="more" onClick={() => setAllLangs(true)}>+ {LANGS.length - QUICK} more</button>}
          </div>
          <p className="any">Don&apos;t see yours? Pick any and just speak your language on the call.</p>
          <button className="type" onClick={() => { setTeaser(false); setOpen(true); }}>I&apos;d rather type</button>
        </div>
      )}
      <div className={`chat panel${open ? " open" : ""}${call ? " in-call" : ""}`} role="dialog" aria-label="Chat with AI Sarvesh" aria-hidden={!open} inert={!open}>
        <div className="bar">
          <div className="who">
            {avatar}
            <div>AI Sarvesh<small>{status || "An AI trained on my real work"}</small></div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {!call && (
              <button className="toggle talk" onClick={() => startCall()} aria-label="Talk to AI Sarvesh live by voice">
                <PhoneIcon /> Talk live
              </button>
            )}
            <button className="close" aria-label="Close chat" onClick={() => { endCall(); setOpen(false); }}>×</button>
          </div>
        </div>

        {call && (
          <div className={`call ${call}`} role="region" aria-label="Live voice call">
            <div className="orb" ref={levelRef}>
              <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
              <div className="face">{photo ? <img src="/me.jpg" alt="" /> : "SG"}</div>
            </div>
            <p className="state" aria-live="polite">{status}</p>
            <p className={`cap ${caption?.who || ""}`}>
              {caption ? caption.text : call === "mic" ? "Click “Allow” on your browser’s microphone prompt, and we can talk." : call === "connecting" ? "Getting AI Sarvesh on the line" : "Say hello, in any language"}
            </p>
            <div className="ctrl">
              <button className={`mute${muted ? " on" : ""}`} onClick={toggleMute} aria-pressed={muted} aria-label={muted ? "Unmute" : "Mute"}>
                {muted ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 4.6 2.5M15 10V6a3 3 0 0 0-5.7-1.3M5 11a7 7 0 0 0 11.3 5.5M19 11a7 7 0 0 1-.6 2.8M12 18v3M3 3l18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                ) : <PhoneIcon />}
              </button>
              <button className="end" onClick={endCall} aria-label="End call">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14.5c5-4.7 13-4.7 18 0l-2.2 2.4-3.6-1.6v-2.6a12 12 0 0 0-6.4 0v2.6l-3.6 1.6z" fill="currentColor" /></svg>
                End
              </button>
            </div>
            <p className="hint">Speak naturally. You can interrupt me anytime.</p>
          </div>
        )}

        <div className="msgs" ref={boxRef} aria-live="polite">
          {msgs.map((m, k) => (
            <div key={k} className={`msg ${m.role === "user" ? "me" : m.error ? "err" : "ai"}${m.voice ? " v" : ""}`}>
              {m.content}
              {m.lead && (
                <div className="lead-card">
                  <b>{m.lead.meeting ? "✓ Call requested" : "✓ Sarvesh will connect with you shortly"}</b>
                  {m.lead.meeting && <span className="slot">📅 {m.lead.meeting}<br />Sarvesh will confirm and email you{m.lead.email ? ` at ${m.lead.email}` : ""}.</span>}
                  <span>{m.lead.need}</span>
                  <a className="btn primary book" href={waText(m.lead)} target="_blank" rel="noopener">Also send on WhatsApp</a>
                </div>
              )}
              {m.chips && k === msgs.length - 1 && !busy && (
                <div className="qr">{m.chips.map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
              )}
              {m.book && !m.lead && (
                <div><a className="btn primary book" href={bookHref} target="_blank" rel="noopener">
                  {person.booking ? "Book a call with Sarvesh" : "Message Sarvesh on WhatsApp"}
                </a></div>
              )}
            </div>
          ))}
          {busy && <div className="msg ai"><span className="typing"><i /><i /><i /></span></div>}
        </div>
        {msgs.length <= 1 && !call && (
          <div className="sugg">
            <button className="live-cta" onClick={() => startCall()}><PhoneIcon /> Talk to me live, in your language</button>
            {SUGGESTIONS.map(s => <button key={s} onClick={() => send(s)}>{s}</button>)}
          </div>
        )}
        <form className="composer" onSubmit={e => { e.preventDefault(); send(input); }}>
          <label htmlFor="ask-input" style={{ position: "absolute", left: -9999 }}>Your message</label>
          <input ref={inputRef} id="ask-input" value={input} onChange={e => setInput(e.target.value)} placeholder="Tell me about your project…" maxLength={1000} autoComplete="off" disabled={!!call} />
          {!call && (
            <button type="button" className="icon" aria-label="Talk live by voice" onClick={() => startCall()}><PhoneIcon /></button>
          )}
          <button type="submit" className="icon send" aria-label="Send" disabled={busy || !!call}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>
        <p className="fine">It&apos;s an AI, so it can make mistakes. Chats are saved so the real Sarvesh can read and follow up.</p>
      </div>
      <button className={`fab${open ? " open" : ""}`} aria-expanded={open} aria-label={open ? "Close AI Sarvesh" : "Talk to AI Sarvesh"} onClick={() => { if (open) { endCall(); setOpen(false); } else startCall(); }}>
        {open ? <span className="xx" aria-hidden="true">×</span> : <>{avatar}<span className="online" aria-hidden="true" /></>}
        {!open && <span className="lbl">Ask AI Sarvesh</span>}
      </button>
    </div>
  );
}
