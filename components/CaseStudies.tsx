"use client";
import { useEffect, useRef, useState } from "react";
import { caseStudies, type CaseStudy } from "@/content/profile";
import { speak, stopSpeaking } from "@/lib/voice";

function Frame({ c }: { c: CaseStudy }) {
  const [i, setI] = useState(0);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const s = c.shots[i];
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setBroken(b => ({ ...b, [s.file]: true }));
  }, [s.file]);
  return (
    <div className="frame">
      <a className="browser" href={s.url} target="_blank" rel="noopener" style={{ display: "block", textDecoration: "none" }}>
        <div className="bar"><i /><i /><i /><span>{s.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span></div>
        <div className="shot">
          {!broken[s.file] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img ref={img} src={s.file} alt={`Screenshot of ${s.label}`} loading="lazy" onError={() => setBroken(b => ({ ...b, [s.file]: true }))} />
          ) : (
            <div className="ph"><b>{s.label}</b>Open the live site</div>
          )}
        </div>
      </a>
      {c.shots.length > 1 && (
        <div className="thumbs" role="group" aria-label={`${c.client} screens`}>
          {c.shots.map((x, k) => (
            <button key={x.file} aria-pressed={k === i} onClick={() => setI(k)}>{x.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CaseStudies() {
  const [playing, setPlaying] = useState<string | null>(null);
  const listen = (c: CaseStudy) => {
    if (playing === c.id) { stopSpeaking(); setPlaying(null); return; }
    setPlaying(c.id);
    speak(c.narration, () => setPlaying(p => (p === c.id ? null : p)));
  };
  return (
    <section className="band cases" id="work">
      <div className="wrap">
        <div className="head" data-reveal>
          <div><span className="kicker">Featured work</span><h2>Products I built and run</h2></div>
          <p>Three stories: the problem, what I built, and what changed. Press &quot;Listen&quot; to hear me walk you through each one.</p>
        </div>
        {caseStudies.map(c => (
          <article className="case" key={c.id} id={`case-${c.id}`}>
            <div data-reveal><Frame c={c} /></div>
            <div data-reveal style={{ ["--d" as string]: ".1s" }}>
              <div className="meta"><span>{c.client}</span><span>{c.where}</span><span>{c.role}</span></div>
              <h3>{c.title}</h3>
              <p className="problem">{c.problem}</p>
              <ul>{c.built.map(b => <li key={b}>{b}</li>)}</ul>
              <div className="stats">{c.results.map(r => <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>)}</div>
              <div className="stack">{c.stack.map(s => <span key={s}>{s}</span>)}</div>
              <button className="listen" aria-pressed={playing === c.id} onClick={() => listen(c)}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  {playing === c.id
                    ? <path d="M3 2h4v12H3zM9 2h4v12H9z" fill="currentColor" />
                    : <path d="M2 6h3l4-3v10l-4-3H2zM11 5c1.3 1.6 1.3 4.4 0 6M13 3c2.4 2.8 2.4 7.2 0 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
                </svg>
                {playing === c.id ? "Stop" : "Listen"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
