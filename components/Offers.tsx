import { person, offers } from "@/content/profile";

const bookHref = person.booking || person.whatsapp;

// "What I can build for you": its own highlighted section, problem first, then the fix.
export default function Offers() {
  return (
    <section className="band build" id="build">
      <div className="wrap">
        <div className="offers-head" data-reveal>
          <span className="kicker">What I can build for you</span>
          <h2>Got one of these problems? I can solve it.</h2>
        </div>
        <ul className="offers">
          {offers.map((o, i) => (
            <li key={o.name} className="offer" data-reveal data-tilt style={{ ["--d" as string]: `${(i % 4) * 0.07}s` }}>
              <span className="ico" aria-hidden="true">{o.icon}</span>
              <h3>{o.name}</h3>
              <p className="prob">{o.problem}</p>
              <p className="fix">{o.fix}</p>
            </li>
          ))}
        </ul>
        <div className="connect" data-reveal>
          <p><span className="free-tag">Free first consultation</span><b>Planning to bring tech into your business, but not sure how it can help?</b> Tell me how you work today. On a free first call I&apos;ll show you what to automate, what to build, and what it will change for you.</p>
          <div className="ctas">
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
            <a className="btn ghost" href="#ask" data-open-ai>Ask AI Sarvesh</a>
          </div>
        </div>
      </div>
    </section>
  );
}
