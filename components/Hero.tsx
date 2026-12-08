"use client";
import { useEffect, useRef, useState } from "react";
import { person, intro, proof } from "@/content/profile";
import { speak, stopSpeaking } from "@/lib/voice";

const bookHref = person.booking || person.whatsapp;

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const start = performance.now() + 500;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / 1400));
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <b ref={ref}>{n}{suffix}</b>;
}

function Face() {
  // Your photo from public/me.jpg; the monogram shows until you add it (no made-up face).
  const [photo, setPhoto] = useState(false);
  useEffect(() => { const i = new Image(); i.onload = () => setPhoto(true); i.src = "/me.jpg"; }, []);
  return photo
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src="/me.jpg" alt="Sarvesh Gadkari" />
    : <span className="mono" aria-hidden="true">SG</span>;
}

// The avatar intro. With public/intro/intro.mp4 it plays your recorded video (muted with captions until tapped).
// Without it, your avatar "talks" through the script: captions cycle on their own, and
// "Hear my intro" reads it aloud line by line (your Gemini voice if set up, else the browser's voice).
function AvatarIntro() {
  const lines = intro.script;
  const [hasVideo, setHasVideo] = useState<boolean | null>(null);
  const [line, setLine] = useState(0);
  const [mode, setMode] = useState<"captions" | "voice" | "done">("captions");
  const [muted, setMuted] = useState(true);
  const vid = useRef<HTMLVideoElement>(null);
  const run = useRef(0);

  useEffect(() => {
    fetch(intro.video, { method: "HEAD" })
      .then(r => setHasVideo(r.ok && !(r.headers.get("content-type") || "").includes("html")))
      .catch(() => setHasVideo(false));
  }, []);

  // Silent captions loop: the avatar "speaks" in subtitles so the first 10 seconds work with sound off.
  useEffect(() => {
    if (hasVideo !== false || mode !== "captions") return;
    const id = setInterval(() => setLine(l => (l + 1) % lines.length), 3800);
    return () => clearInterval(id);
  }, [hasVideo, mode, lines.length]);

  useEffect(() => () => stopSpeaking(), []);

  function playVoice() {
    const me = ++run.current;
    setMode("voice");
    const say = (i: number) => {
      if (run.current !== me) return;
      if (i >= lines.length) { setMode("done"); return; }
      setLine(i);
      speak(lines[i], () => say(i + 1));
    };
    say(0);
  }
  function stopVoice() { run.current++; stopSpeaking(); setMode("captions"); }

  // Tell AI Sarvesh when my intro is playing with sound, so it never talks over it.
  const introEvent = (on: boolean) => { (window as unknown as { sarveshIntro?: boolean }).sarveshIntro = on; window.dispatchEvent(new CustomEvent("sarvesh:intro", { detail: on })); };
  useEffect(() => {
    // When a voice call with AI Sarvesh starts, quietly mute the intro.
    const onCall = () => { const v = vid.current; if (v && !v.muted) { v.muted = true; v.loop = true; setMuted(true); introEvent(false); } };
    window.addEventListener("sarvesh:call", onCall);
    return () => window.removeEventListener("sarvesh:call", onCall);
  }, []);

  function unmuteVideo() {
    const v = vid.current; if (!v) return;
    v.muted = false; v.currentTime = 0; v.loop = false; v.play(); setMuted(false);
    introEvent(true); // the video was already playing silently, so "play" won't fire again
  }

  const speaking = mode === "voice";
  return (
    <div className={`avatar-card${speaking ? " speaking" : ""}`} data-reveal data-tilt style={{ ["--d" as string]: ".15s" }}>
      {hasVideo ? (
        <>
          <video ref={vid} src={intro.video} poster={intro.poster} autoPlay muted loop playsInline preload="auto"
            onEnded={() => { const v = vid.current; if (v) { v.muted = true; v.loop = true; v.play(); } setMuted(true); introEvent(false); }}
            onPlay={() => { const v = vid.current; if (v && !v.muted) introEvent(true); }}
            onPause={() => { const v = vid.current; if (v && !v.muted) introEvent(false); }}
            onClick={() => { const v = vid.current; if (v) v.paused ? v.play() : v.pause(); }}>
            <track kind="captions" src={intro.captions} srcLang="en" label="English" default />
          </video>
          {muted && (
            <button className="hear" onClick={unmuteVideo}>
              <span className="dot" aria-hidden="true"><SoundIcon /></span>
              <span>Tap to hear me<small>A {intro.length} hello from me</small></span>
            </button>
          )}
        </>
      ) : (
        <>
          <div className="stage">
            <div className="rings" aria-hidden="true"><i /><i /><i /></div>
            <div className="face"><Face /></div>
            <div className="eq" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          </div>
          <p className="caption" aria-live="polite" key={line}>{lines[line]}</p>
          <div className="progress" aria-hidden="true">
            {lines.map((_, i) => <i key={i} className={i === line ? "on" : i < line ? "seen" : undefined} />)}
          </div>
          {mode === "done" ? (
            <button className="hear" data-open-ai>
              <span className="dot" aria-hidden="true"><ChatIcon /></span>
              <span>Ask my AI twin anything<small>Chat or voice, answers from my real work</small></span>
            </button>
          ) : (
            <button className="hear" onClick={speaking ? stopVoice : playVoice} aria-pressed={speaking}>
              <span className="dot" aria-hidden="true">{speaking ? <StopIcon /> : <SoundIcon />}</span>
              <span>{speaking ? "Stop" : "Hear my intro"}<small>{speaking ? "Playing with sound" : "40 seconds · AI voice preview"}</small></span>
            </button>
          )}
        </>
      )}
    </div>
  );
}

const SoundIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 8h3l5-4v12l-5-4H3zM14 7c1.4 1.7 1.4 4.3 0 6M16.5 4.5c2.6 3 2.6 8 0 11" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const StopIcon = () => (<svg width="16" height="16" viewBox="0 0 16 16"><rect x="3" y="3" width="10" height="10" rx="2" fill="#fff" /></svg>);
const ChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 4h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></svg>
);

export default function Hero() {
  const first = person.name.split(" ")[0];
  return (
    <section className="band hero" id="top">
      <div className="glow" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1 className="hello">
            <span style={{ ["--d" as string]: "0s" }}>Hi, I&apos;m</span>{" "}
            <span className="name" style={{ ["--d" as string]: ".12s" }}>{first}.</span>
          </h1>
          <p className="what" style={{ ["--d" as string]: ".25s" }}>{person.pitch}</p>
          <p className="lede who" style={{ ["--d" as string]: ".35s" }}>{person.sub}</p>
          <p className="promise" style={{ ["--d" as string]: ".4s" }}>{person.promise}</p>
          <div className="ctas" style={{ ["--d" as string]: ".45s" }}>
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
            <a className="btn ghost" href="#journey">See my journey ↓</a>
          </div>
          <dl className="proof" style={{ ["--d" as string]: ".55s" }}>
            {proof.map(p => (
              <div key={p.label}>
                <dt><CountUp to={p.value} suffix={p.suffix} /></dt><dd>{p.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="avatar-zone">
          <AvatarIntro />
        </div>
      </div>
    </section>
  );
}
