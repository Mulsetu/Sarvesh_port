import { gallery } from "@/content/profile";

// "In action": photos and videos of the work. Hidden until content/profile.ts has items.
export default function Gallery() {
  if (!gallery.length) return null;
  return (
    <section className="band gallery" id="gallery">
      <div className="wrap">
        <div className="sec-head" data-reveal><span className="kicker">In action</span><h2>Photos and videos from my work</h2></div>
        <div className="g-grid">
          {gallery.map((g, i) => (
            <figure key={i} className={`g-item g-${g.type}`} data-reveal>
              {g.type === "video" && g.src ? (
                <video src={g.src} poster={g.poster} controls preload="none" playsInline />
              ) : g.type === "video" ? (
                <a href={g.url} target="_blank" rel="noopener" className="g-play" aria-label={`Play: ${g.caption}`}>
                  {g.poster && <img src={g.poster} alt="" loading="lazy" />}<span aria-hidden="true">▶</span>
                </a>
              ) : (
                <a href={g.url || g.src} target="_blank" rel="noopener"><img src={g.src} alt={g.caption} loading="lazy" /></a>
              )}
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
