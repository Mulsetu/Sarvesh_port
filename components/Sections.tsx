import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { person, clients, packages, process, testimonials, updates } from "@/content/profile";

const bookHref = person.booking || person.whatsapp;

// base="/" on other pages, so the section links go back to the home page.
export function Nav({ base = "" }: { base?: string }) {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href={base || "#top"}><i>SG</i>{person.name}</a>
        <ul>
          <li className="hide-sm"><a href={`${base}#journey`}>Journey</a></li>
          {updates.length > 0 && <li className="hide-sm"><Link href="/updates">Updates</Link></li>}
          <li className="hide-sm"><a href={`${base}#work`}>Work</a></li>
          <li className="hide-sm"><Link href="/students">Students</Link></li>
          <li className="hide-sm"><a href={`${base}#architecture`}>Solutions</a></li>
          <li className="hide-sm"><a href={`${base}#services`}>Services</a></li>
          <li className="hide-sm"><a href={`${base}#contact`}>Contact</a></li>
          <li><ThemeToggle /></li>
          <li><a className="btn primary" href={bookHref} target="_blank" rel="noopener">Book a call</a></li>
        </ul>
      </div>
    </header>
  );
}

// "Trusted by": a grid of company cards with a monogram, where they are, and what I did for them.
const initials = (n: string) => n.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0]).join("").toUpperCase();

export function Trust() {
  return (
    <section className="band trust" id="trusted" aria-labelledby="trust-h">
      <div className="wrap">
        <div className="trust-head" data-reveal>
          <span className="kicker">Trusted by</span>
          <h2 id="trust-h">Companies that trusted me with their tech</h2>
        </div>
        <ul className="clients">
          {clients.map((c, i) => (
            <li key={c.name} className="client-wrap" data-reveal style={{ ["--d" as string]: `${(i % 3) * 0.06}s` }}>
              {(() => {
                const body = (
                  <>
                    {c.logo
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <span className="logo"><img src={c.logo} alt="" loading="lazy" /></span>
                      : <span className="mono" aria-hidden="true">{initials(c.name)}</span>}
                    <div>
                      <b>{c.name}</b>
                      <span>{c.what} · {c.where}</span>
                    </div>
                    {c.url && <span className="go" aria-hidden="true">↗</span>}
                  </>
                );
                return c.url
                  ? <a className="client" href={c.url} target="_blank" rel="noopener" aria-label={`${c.name} website (opens in a new tab)`}>{body}</a>
                  : <div className="client">{body}</div>;
              })()}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section className="band" id="services">
      <div className="wrap">
        <div className="sec-head" data-reveal><span className="kicker">Work with me</span><h2>Ways to work with me</h2></div>
        <p className="lede" style={{ marginTop: 16 }}>A small senior team led by me. Pick a fixed-scope project or a monthly plan, and you get a clear, fixed quote after one short call. Contracts are with {person.company}</p>
        <div className="pk">
          {packages.map((p, i) => (
            <div className={`pkg${p.featured ? " featured" : ""}`} key={p.name} data-reveal data-tilt style={{ ["--d" as string]: `${i * 0.08}s` }}>
              <span className="for">{p.for}</span>
              <h3 style={{ fontSize: 24 }}>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="two-ways">
          <div className="way" data-reveal>
            <span className="tag">Have a project?</span>
            <p><b>Every project is different, so is the price.</b> Tell me what you need and I&apos;ll send a fixed quote within 24 hours.</p>
            <a className="btn primary" href={bookHref} target="_blank" rel="noopener">Get a fixed quote</a>
          </div>
          <div className="way" data-reveal style={{ ["--d" as string]: ".08s" }}>
            <span className="tag">Hiring or need advice?</span>
            <p><b>Hire me</b> as CTO, fractional CTO or senior AI engineer, <b>hire developers</b> from my team, or book <b>tech and AI consulting</b>.</p>
            <div className="ctas">
              <a className="btn primary" href={`mailto:${person.email}?subject=${encodeURIComponent("A role for you")}`}>Let&apos;s talk</a>
              <a className="btn ghost" href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="steps">
          {process.map(s => <div key={s.step}><b>{s.step}</b><span>{s.text}</span></div>)}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="band" id="clients">
      <div className="wrap">
        <h2>What clients say</h2>
        <div className="quotes">
          {testimonials.map(t => (
            <figure key={t.name}><blockquote>{t.quote}</blockquote><figcaption>{t.name}, {t.role}</figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <section className="band contact" id="contact">
        <div className="wrap">
          <h2 data-reveal>Tell me what you want to build.</h2>
          <p className="lede" style={{ marginTop: 16 }}>Share your idea and your deadline. You'll get a plan, a timeline and a fixed price. Not sure yet what you need? The first consultation is free.</p>
          <a className="btn primary" style={{ marginTop: 10 }} href={bookHref} target="_blank" rel="noopener">{person.booking ? "Book a free consultation" : "Message me on WhatsApp"}</a>
          <div className="cgrid">
            <div className="ci"><span>WhatsApp or call</span><a href={person.whatsapp} target="_blank" rel="noopener">{person.phone}</a></div>
            <div className="ci"><span>Email</span><a href={`mailto:${person.email}`}>{person.email}</a></div>
            <div className="ci"><span>LinkedIn</span><a href={person.linkedin} target="_blank" rel="noopener">linkedin.com/in/sarvesh-gadkari</a></div>
            <div className="ci"><span>Save my contact</span><a href={person.card} target="_blank" rel="noopener">sarvesh.mulsetu.com</a></div>
          </div>
        </div>
      </section>
      <footer className="footer"><span>{person.name}, {person.base} · <Link href="/nashik">Nashik</Link> · <Link href="/pune">Pune</Link></span><span>Contracts and invoicing: {person.company}</span></footer>
    </>
  );
}
