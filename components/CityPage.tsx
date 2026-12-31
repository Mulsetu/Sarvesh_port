import Link from "next/link";
import { person, type City } from "@/content/profile";
import { SITE } from "@/lib/seo";

const bookHref = person.booking || person.whatsapp;

// A real local page: what Sarvesh builds for businesses in this city, the work behind it, and local questions.
export default function CityPage({ c }: { c: City }) {
  const url = `${SITE}/${c.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService", "@id": `${url}#service`, name: `${person.name}: ${c.title}`, url,
        provider: { "@id": `${SITE}/#person` }, areaServed: [{ "@type": "City", name: c.name }, { "@type": "Country", name: "India" }],
        serviceType: c.build.map(b => b.name),
      },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: c.name, item: url },
      ] },
      { "@type": "FAQPage", mainEntity: c.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <section className="band arch city" id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <Link className="u-back" href="/">← Back to home</Link>
          <span className="kicker">Based in Nashik and Pune · Working remotely worldwide</span>
          <h1>{c.h1}</h1>
          <p className="lede">{c.lede}</p>
          <div className="ctas" style={{ marginTop: 20 }}>
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
            <a className="btn ghost" href="#ask" data-open-ai>Ask AI Sarvesh</a>
          </div>
        </div>

        <h2 className="st-h">Who I help in {c.name}</h2>
        <ul className="arch-gets" style={{ marginBottom: 36 }}>{c.who.map(w => <li key={w}>{w}</li>)}</ul>

        <h2 className="st-h">What I can build for you</h2>
        <ul className="offers" style={{ marginBottom: 36 }}>
          {c.build.map((b, i) => (
            <li key={b.name} className="offer" data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.07}s` }}>
              <span className="ico" aria-hidden="true">{b.icon}</span>
              <h3>{b.name}</h3>
              <p className="fix">{b.text}</p>
            </li>
          ))}
        </ul>

        <h2 className="st-h">Work and track record behind it</h2>
        <ul className="city-proof">{c.proof.map(p => <li key={p}>{p}</li>)}</ul>
        <p className="arch-for"><Link href="/#work">See the full portfolio</Link> · <Link href="/updates">Events, talks and awards</Link></p>

        <h2 className="st-h">Questions from {c.name}</h2>
        <div className="faq-list">
          {c.faq.map(f => (
            <details key={f.q}><summary><h3>{f.q}</h3></summary><p>{f.a}</p></details>
          ))}
        </div>

        <div className="arch-foot">
          <div>
            <span className="arch-label">Also working in {c.other.name}</span>
            <p className="arch-for" style={{ margin: 0 }}>I work from Nashik and Pune, and remotely with clients worldwide. <Link href={`/${c.other.slug}`}>See the {c.other.name} page</Link>.</p>
          </div>
          <div className="ctas">
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a free consultation</a>
            <a className="btn ghost" href={person.whatsapp} target="_blank" rel="noopener">WhatsApp me</a>
          </div>
        </div>
      </div>
    </section>
  );
}
