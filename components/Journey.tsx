import { timeline, honours, workshop } from "@/content/profile";

// The story, oldest first. The green line fills as you scroll (see Motion.tsx), each step slides in.
export default function Journey() {
  return (
    <section className="band journey" id="journey">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <span className="kicker">My journey</span>
          <h2>From an IT student in Pune to the tech lead behind startups in 30+ countries.</h2>
        </div>
        <ol className="rail">
          {timeline.map((t, i) => (
            <li key={t.org + t.role} className={`step${t.now ? " now" : ""}`} data-reveal style={{ ["--d" as string]: `${Math.min(i, 3) * 0.05}s` }}>
              <span className="pin" aria-hidden="true" />
              <div className="card" data-tilt>
                <span className="when">{t.now && <i aria-hidden="true" />}{t.when}</span>
                <h3>{t.role}</h3>
                <p className="org">{t.org}</p>
                <p className="story">{t.story}</p>
                {t.projects && <p className="projects">{t.projects.map(x => <span key={x}>{x}</span>)}</p>}
                {t.link && <a className="step-link" href={t.link.url} target="_blank" rel="noopener">{t.link.label} ↗</a>}
              </div>
            </li>
          ))}
        </ol>
        <div className="along" data-reveal>
          <div>
            <span className="kicker">Along the way</span>
            <div className="badges">
              {honours.map(h => (
                <span key={h}>
                  ✦ {h}
                </span>
              ))}
              <a href={workshop.url} target="_blank" rel="noopener">
                ▶ {workshop.title}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
