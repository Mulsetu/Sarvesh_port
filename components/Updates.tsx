"use client";
// "Updates": the journey in photos (events, talks, startup milestones, mentoring), newest first.
// Hidden until content/profile.ts has updates. Tap a card to open the full-screen slider.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { updates, type Update } from "@/content/profile";

// newest first; updates without a date go last
const sorted = [...updates].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
const tags = ["All", ...Array.from(new Set(sorted.map(u => u.tag)))];
const PAGE = 12;
const SLIDE_MS = 5000;

function when(date?: string) {
  if (!date) return "";
  const [y, m, d] = date.split("-").map(Number);
  const month = new Date(y, (m || 1) - 1, d || 1).toLocaleString("en-GB", { month: "short" });
  return d ? `${d} ${month} ${y}` : `${month} ${y}`;
}

// Home page: <Updates limit={2} /> shows the latest few with a "See all" link.
// The /updates page: <Updates page /> shows everything, with filters.
export default function Updates({ limit, page }: { limit?: number; page?: boolean }) {
  const [tag, setTag] = useState("All");
  const [shown, setShown] = useState(limit ?? PAGE);
  const [open, setOpen] = useState<number | null>(null);
  // arriving from the home page keeps its scroll position: start this page at the top
  useEffect(() => { if (page && !location.hash) window.scrollTo(0, 0); }, [page]);

  if (!sorted.length) return null;
  const list = sorted.filter(u => tag === "All" || u.tag === tag).slice(0, limit);
  const featured = tag === "All" && list.length >= 2;
  const solo = list.length === 1;
  // keep the last row full on desktop (3 columns; the featured card takes 4 cells, so count % 3 still works)
  const count = Math.min(list.length, shown);
  const tail = count > 2 ? (count % 3 === 1 ? " u-solo" : count % 3 === 2 ? " u-span2" : "") : "";

  return (
    <section className={`band updates${page ? " u-page" : ""}`} id="updates">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          {page && <Link className="u-back" href="/">← Back to home</Link>}
          <span className="kicker">Updates</span>
          {page ? <h1>The journey, in photos</h1> : <h2>The journey, in photos</h2>}
          <p className="lede">Events, talks, mentoring and the startup journey, as it happens.</p>
        </div>

        {!limit && tags.length > 2 && (
          <div className="u-tabs" role="tablist">
            {tags.map(t => (
              <button key={t} role="tab" aria-selected={tag === t} className={tag === t ? "on" : ""} onClick={() => { setTag(t); setShown(PAGE); }}>{t}</button>
            ))}
          </div>
        )}

        <div className={`u-grid${list.length === 2 ? " u-two" : ""}`}>
          {list.slice(0, shown).map((u, k) => (
            <button key={u.title} className={`u-card${featured && k === 0 ? " u-feat" : ""}${solo ? " u-solo" : ""}${k === count - 1 ? tail : ""}${u.tag === "Awards" ? " u-award" : ""}`} onClick={() => setOpen(k)}>
              {u.photos?.[0]
                ? <span className="u-img"><img src={u.photos[0]} alt="" loading="lazy" />{badge(u) && <em>{badge(u)}</em>}{u.video && <i aria-hidden="true">▶</i>}</span>
                : <span className="u-img u-none" aria-hidden="true">{u.video ? <i>▶</i> : "✦"}</span>}
              {(featured || solo) && k === 0 && <span className="u-latest">Latest</span>}
              {u.tag === "Awards" && !(featured && k === 0) && <span className="u-latest u-ribbon">🏆 Award</span>}
              <span className="u-body-c">
                <span className="u-meta"><b>{u.tag}</b>{u.date && <> · {when(u.date)}</>}</span>
                <span className="u-title">{u.title}</span>
                <span className="u-text">{u.text}</span>
                <span className="u-go">Open the story →</span>
              </span>
            </button>
          ))}
        </div>
        {!limit && list.length > shown && <button className="btn ghost u-more" onClick={() => setShown(s => s + PAGE)}>Show more</button>}
        {limit && sorted.length > limit && (
          <Link className="btn primary u-more" href="/updates">See all {sorted.length} updates →</Link>
        )}
      </div>

      {open !== null && list[open] && (
        <Slider list={list} at={open} go={setOpen} close={() => setOpen(null)} />
      )}
    </section>
  );
}

function Slider({ list, at, go, close }: { list: Update[]; at: number; go: (n: number) => void; close: () => void }) {
  const u = list[at];
  const photos = u.photos || [];
  const igLinks = ([] as string[]).concat(u.instagram || []);
  const igs = igLinks.map(igEmbed).filter((x): x is string => !!x);
  const yt = ytEmbed(u.video);
  // after the photos: the YouTube video (played in place), then Instagram posts and reels
  const embeds = [...(yt ? [{ kind: "yt" as const, src: yt }] : []), ...igs.map(src => ({ kind: "ig" as const, src }))];
  const n = photos.length + embeds.length;
  const [i, setI] = useState(0);
  const embed = i >= photos.length ? embeds[i - photos.length] : undefined;
  const onIg = !!embed;
  const bg = photos[Math.min(i, photos.length - 1)];
  const [dir, setDir] = useState<1 | -1>(1);
  const [playing, setPlaying] = useState(n > 1);
  const [chrome, setChrome] = useState(true);
  const [more, setMore] = useState(false);
  const [full, setFull] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  // a new event starts at its first photo (reset during render so no stale index is ever drawn)
  const [shownAt, setShownAt] = useState(at);
  if (shownAt !== at) {
    setShownAt(at); setI(0); setDir(1); setMore(false);
    setPlaying(n > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  const step = (d: 1 | -1) => { if (n < 2) return; setDir(d); setI(x => (x + d + n) % n); };
  const pick = (k: number) => { setDir(k >= i ? 1 : -1); setI(k); setPlaying(false); };

  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    root.current?.focus();
    document.body.style.overflow = "hidden";
    const fs = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", fs);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("fullscreenchange", fs);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      last?.focus();
    };
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) close();
      else if (e.key === "ArrowRight") { step(1); setPlaying(false); }
      else if (e.key === "ArrowLeft") { step(-1); setPlaying(false); }
      else if (e.key === " " && n > 1) { e.preventDefault(); setPlaying(p => !p); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  // keep the active thumbnail in view, and warm the next photo
  useEffect(() => {
    const strip = thumbs.current, el = strip?.children[i] as HTMLElement | undefined;
    if (strip && el) strip.scrollTo({ left: el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
    const next = photos[(i + 1) % n];
    if (n > 1 && next) { const img = new Image(); img.src = next; }
  }, [i, n, photos]);

  useEffect(() => { if (onIg) setPlaying(false); }, [onIg]);

  const advance = () => { if (i === n - 1) setPlaying(false); else step(1); };

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else root.current?.requestFullscreen?.().catch(() => {});
  };

  const down = (e: React.PointerEvent) => { start.current = { x: e.clientX, y: e.clientY }; };
  const up = (e: React.PointerEvent) => {
    const s = start.current; start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { step(dx < 0 ? 1 : -1); setPlaying(false); }
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) setChrome(c => !c);
  };

  const canFull = typeof document !== "undefined" && document.fullscreenEnabled;

  return (
    <div ref={root} tabIndex={-1} className={`u-slider${chrome ? "" : " bare"}`} role="dialog" aria-modal="true" aria-label={u.title}>
      {bg && <div key={bg} className="u-ambient" style={{ backgroundImage: `url("${bg}")` }} aria-hidden="true" />}

      <div className="u-stagefs" onPointerDown={down} onPointerUp={up}>
        {onIg
          ? <div key={`${at}-${i}`} className={`${embed!.kind === "yt" ? "u-yt" : "u-ig"} ${dir > 0 ? "in-r" : "in-l"}`} onPointerDown={e => e.stopPropagation()} onPointerUp={e => e.stopPropagation()}>
              <iframe src={embed!.src} title={`${u.title} on ${embed!.kind === "yt" ? "YouTube" : "Instagram"}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
          : n > 0
          ? <img key={`${at}-${i}`} className={dir > 0 ? "in-r" : "in-l"} src={photos[i]} alt={`${u.title}, photo ${i + 1} of ${photos.length}`} draggable={false} />
          : <a className="u-vidcta" href={u.video || u.link?.url} target="_blank" rel="noopener" onPointerUp={e => e.stopPropagation()}><i>▶</i><span>{u.video ? "Watch the video" : "Open"}</span></a>}
      </div>

      <div className="u-top">
        {n > 1 && (
          <div className="u-bars" aria-hidden="true">
            {Array.from({ length: n }, (_, k) => (
              <span key={k} className={k < i ? "done" : ""}>
                {k === i && <b key={`${at}-${i}`} style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: playing ? "running" : "paused" }} onAnimationEnd={advance} />}
              </span>
            ))}
          </div>
        )}
        <div className="u-bar-row">
          <p className="u-where"><b className={u.tag === "Awards" ? "gold" : ""}>{u.tag === "Awards" ? "🏆 Award" : u.tag}</b><span>{when(u.date)}</span></p>
          <div className="u-ctrls">
            {n > 1 && <span className="u-num">{String(i + 1).padStart(2, "0")} <i>/ {String(n).padStart(2, "0")}</i></span>}
            {n > 1 && <button onClick={() => setPlaying(p => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>{playing ? <Icon d="M7 5h3v14H7zM14 5h3v14h-3z" fill /> : <Icon d="M8 5v14l11-7z" fill />}</button>}
            {canFull && <button onClick={toggleFull} aria-label={full ? "Exit full screen" : "Full screen"}>{full ? <Icon d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <Icon d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}</button>}
            <button className="u-close" onClick={close} aria-label="Close"><Icon d="M6 6l12 12M18 6L6 18" /></button>
          </div>
        </div>
      </div>

      {n > 1 && (
        <>
          <button className="u-arrow prev" aria-label="Previous photo" onClick={() => { step(-1); setPlaying(false); }}><Icon d="M15 5l-7 7 7 7" /></button>
          <button className="u-arrow next" aria-label="Next photo" onClick={() => { step(1); setPlaying(false); }}><Icon d="M9 5l7 7-7 7" /></button>
        </>
      )}

      <div className="u-cap">
        <div className="u-cap-in">
          <div className="u-cap-text">
            <h3>{u.title}</h3>
            <p className={more ? "open" : ""}>{u.text}</p>
            {u.text.length > 140 && <button className="u-readmore" onClick={() => setMore(m => !m)}>{more ? "Show less" : "Read more"}</button>}
            {(u.link || u.instagram || (u.video && n > 0)) && (
              <div className="u-actions">
                {u.video && n > 0 && (yt
                  ? <button className="u-pill solid" onClick={() => pick(photos.length)}>▶ Watch video</button>
                  : <a className="u-pill solid" href={u.video} target="_blank" rel="noopener">▶ Watch video</a>)}
                {yt && <a className="u-pill" href={u.video} target="_blank" rel="noopener">YouTube ↗</a>}
                {u.link && <a className="u-pill" href={u.link.url} target="_blank" rel="noopener">{u.link.label} ↗</a>}
                {igLinks.map((l, k) => <a key={l} className="u-pill" href={l} target="_blank" rel="noopener">{igLinks.length > 1 ? `Instagram ${/\/reel\//.test(l) ? "reel" : "post"} ${k + 1}` : "View on Instagram"} ↗</a>)}
              </div>
            )}
          </div>
          {list.length > 1 && (
            <span className="u-events">
              <button className="u-pill" disabled={at === 0} onClick={() => go(at - 1)}>← Newer event</button>
              <button className="u-pill" disabled={at === list.length - 1} onClick={() => go(at + 1)}>Older event →</button>
            </span>
          )}
        </div>
        {n > 1 && (
          <div className="u-thumbs" ref={thumbs}>
            {photos.map((p, k) => (
              <button key={p + k} className={k === i ? "on" : ""} onClick={() => pick(k)} aria-label={`Photo ${k + 1}`}>
                <img src={p} alt="" loading="lazy" />
              </button>
            ))}
            {embeds.map((e, k) => (
              <button key={e.src} className={`${e.kind === "yt" ? "u-th-yt" : "u-th-ig"}${i === photos.length + k ? " on" : ""}`} onClick={() => pick(photos.length + k)} aria-label={e.kind === "yt" ? "Video" : `Instagram ${k + 1}`}>{e.kind === "yt" ? <Icon d="M8 5v14l11-7z" fill /> : <IgLogo />}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Icon({ d, fill }: { d: string; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

// YouTube watch, live, shorts or youtu.be links -> a privacy-friendly embed; other video links stay a button
function ytEmbed(url?: string) {
  const m = url?.match(/(?:youtube\.com\/(?:watch\?v=|live\/|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : null;
}

// "https://www.instagram.com/p/ID/?utm..." -> "https://www.instagram.com/p/ID/embed/"
function igEmbed(url?: string) {
  const m = url?.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : null;
}

function IgLogo() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" />
    </svg>
  );
}

// "▣ 7 photos · ▶ Video · Reels" on a card
function badge(u: Update) {
  const ig = ([] as string[]).concat(u.instagram || []);
  return [
    (u.photos?.length || 0) > 1 && `▣ ${u.photos!.length} photos`,
    u.video && "▶ Video",
    ig.length > 0 && (ig.some(l => l.includes("/reel/")) ? "Reels" : "Instagram"),
  ].filter(Boolean).join(" · ");
}
