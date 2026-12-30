import { person, architecture as a } from "@/content/profile";

const bookHref = person.booking || person.whatsapp;

// "Solution architecture and consulting": how I study the owner's whole process, then design the right solution.
export default function Architecture() {
  return (
    <section className="band arch" id="architecture" aria-labelledby="arch-h">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <span className="kicker">{a.kicker}</span>
          <h2 id="arch-h">{a.title}</h2>
          <p className="lede">{a.lede}</p>
        </div>
        <ol className="arch-steps">
          {a.steps.map((s, i) => (
            <li key={s.n} data-reveal data-tilt style={{ ["--d" as string]: `${i * 0.07}s` }}>
              <span className="arch-n" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="arch-foot" data-reveal>
          <div>
            <span className="arch-label">What you walk away with</span>
            <ul className="arch-gets">{a.gets.map(g => <li key={g}>✓ {g}</li>)}</ul>
            <p className="arch-for"><b>Best for:</b> {a.for}</p>
          </div>
          <div className="ctas">
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
            <a className="btn ghost" href="#ask" data-open-ai>Ask AI Sarvesh</a>
          </div>
        </div>
      </div>
    </section>
  );
}
