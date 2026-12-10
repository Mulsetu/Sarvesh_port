"use client";
import { useState } from "react";
import { work } from "@/content/profile";

// A small drawn product preview for projects that have no public site to screenshot.
function Mock({ kind, name }: { kind: string; name: string }) {
  return (
    <div className={`mock m-${kind}`} aria-hidden="true">
      <div className="mbar"><i /><i /><i /><span>{name}</span></div>
      <div className="mbody">
        {kind === "dashboard" && (<>
          <div className="side"><b /><b /><b /><b /></div>
          <div className="main">
            <div className="mstats"><u /><u /><u /></div>
            <div className="bars">{[38, 62, 45, 80, 56, 92, 70].map((h, i) => <s key={i} style={{ height: `${h}%` }} />)}</div>
          </div>
        </>)}
        {kind === "chat" && (<>
          <p className="b ai" /><p className="b me" /><p className="b ai short" />
          <p className="mtyping"><em /><em /><em /></p>
        </>)}
        {kind === "voice" && (<>
          <div className="mwho"><span className="av" /><span className="ln" /></div>
          <div className="wave">{Array.from({ length: 18 }, (_, i) => <s key={i} style={{ animationDelay: `${(i % 6) * 0.12}s` }} />)}</div>
          <div className="btns"><span /><span className="end" /></div>
        </>)}
        {kind === "chart" && (<>
          <div className="kpis"><u /><u /></div>
          <svg viewBox="0 0 200 80" preserveAspectRatio="none">
            <defs><linearGradient id={`g-${name.length}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fae2a" stopOpacity=".35" /><stop offset="1" stopColor="#3fae2a" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 70 L25 58 L50 62 L75 44 L100 48 L125 30 L150 34 L175 16 L200 10 L200 80 L0 80Z" fill={`url(#g-${name.length})`} />
            <path className="line" d="M0 70 L25 58 L50 62 L75 44 L100 48 L125 30 L150 34 L175 16 L200 10" fill="none" stroke="#1d6848" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </>)}
        {kind === "website" && (<>
          <div className="mhero"><div><u className="h1" /><u /><u className="short" /><span className="cta" /></div><div className="img" /></div>
          <div className="cards"><u /><u /><u /></div>
        </>)}
      </div>
    </div>
  );
}

const FILTERS = ["All", "AI", "SaaS", "App", "Website", "Research"] as const;

export default function WorkGrid() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  // Projects with a real screenshot first, then the ones with a designed cover (order kept within each group)
  const shown = work.filter(w => f === "All" || w.tags.includes(f as never)).sort((a, b) => Number(!a.shot) - Number(!b.shot));
  return (
    <section className="band work" id="more-work">
      <div className="wrap">
        <div className="top" data-reveal>
          <div><span className="kicker">More projects</span><h2>Everything else I've shipped</h2></div>
          <div className="chips" role="group" aria-label="Filter work">
            {FILTERS.map(x => (
              <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>
                {x === "App" ? "Apps" : x === "Website" ? "Websites" : x}
              </button>
            ))}
          </div>
        </div>
        <div className="grid">
          {shown.map((w, i) => {
            const body = (
              <>
                <div className={`thumb${w.shot ? "" : " cover"}`} data-tag={w.tags[0]}>
                  {w.shot
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={w.shot} alt={`Screenshot of ${w.name}`} loading="lazy" />
                    : <Mock kind={w.cover || "dashboard"} name={w.name} />}
                  <span className="chip">{w.tags.join(" · ")}</span>
                </div>
                <div className="tbody">
                  <h4>{w.name}{w.url && <span className="arr" aria-hidden="true">↗</span>}</h4>
                  <p>{w.what}</p>
                  <div className="foot"><span>{w.note || ""}</span>{w.url && <b>{w.cta || "View live"}</b>}</div>
                </div>
              </>
            );
            return w.url
              ? <a className="tile pop" key={f + w.name} style={{ ["--d" as string]: `${Math.min(i, 12) * 0.035}s` }} href={w.url} target="_blank" rel="noopener">{body}</a>
              : <div className="tile pop" key={f + w.name} style={{ ["--d" as string]: `${Math.min(i, 12) * 0.035}s` }}>{body}</div>;
          })}
        </div>
      </div>
    </section>
  );
}
