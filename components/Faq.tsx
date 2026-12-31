import { person, faq } from "@/content/profile";

const bookHref = person.booking || person.whatsapp;

// Questions people actually search for, answered plainly. Also published as FAQPage structured data for Google
// and AI assistants. The answers are plain HTML (<details>), so they work without JavaScript and crawlers can read them.
export default function Faq() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="band faq" id="faq" aria-labelledby="faq-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <span className="kicker">Questions, answered</span>
          <h2 id="faq-h">AI voice agents, automation, solution architecture and working with me</h2>
          <p className="lede">The questions founders and business owners ask me most. Not here? Ask my AI, by chat or live by voice.</p>
        </div>
        <div className="faq-list" data-reveal>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <div className="arch-foot" data-reveal>
          <div>
            <span className="arch-label">Talk to my AI voice agent</span>
            <p className="arch-for" style={{ margin: 0 }}>It is live on this page. Ask it anything about my work, in your own language, by voice or chat.</p>
          </div>
          <div className="ctas">
            <a className="btn primary" href="#ask" data-open-ai>Try the live voice agent</a>
            <a className="btn ghost" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
