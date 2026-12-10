// Résumé / portfolio PDF: a short, calm version of the website (content/profile.ts), laid out for A4.
// View it at /resume. `npm run resume` saves it as public/Sarvesh-Gadkari-Resume.pdf (all links clickable).
import type { Metadata } from "next";
import { person, clients, caseStudies, work, packages, process, timeline, honours, workshop, skills, gallery } from "@/content/profile";
import "./resume.css";

export const metadata: Metadata = {
  title: `${person.name} — Résumé and portfolio`,
  description: person.sub,
  robots: { index: false },
};

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// One short line per role (the website has the longer stories).
const ROLE_LINE: Record<string, string> = {
  "Growwmatics": "AI that brings local businesses customers from Google and WhatsApp.",
  "Turne, Desun Technology and Desun Academy": "Building products with partners and teaching system design.",
  "TLB Enterprises (USA)": "Ran the entire tech of a 37-year-old US company.",
  "TrackMyStartup": "Zero to 500+ startups in 30+ countries, in under 3 months.",
  "LASU Edutech": "AI lead engine: 1.4M+ records scored, 70% less manual CRM work.",
  "Mulsetu Agrotech Pvt. Ltd.": "From agritech marketplace to product studio: TagX, AI Interviewer, ERP.",
  "Frevolt": "First production code in a real team.",
};

// One short line per project.
const WORK_LINE: Record<string, string> = {
  "TagX by Mulsetu": "QR asset management SaaS",
  "AI Interviewer": "AI that runs job interviews",
  "AI Front Desk for Diagnostic Labs": "Voice AI receptionist for labs (demo video)",
  "GBP booster AI Agent": "AI that grows Google Business listings",
  "Educational ERP": "ERP for training institutes",
  "Dairy OS": "Dairy operations platform",
  "Judge My Lawyer": "Legal analytics platform",
  "Startup Nation India": "Startup program platform",
  "Academy OS": "Institute management system",
  "Voice call agent": "AI voice agent for an academy",
  "Matsya Sathi": "App for fish farmers",
  "AI outreach and lead engine": "1.4M+ records scored",
  "Precision agriculture AI": "IoT and ML, patent filed",
  "Market price intelligence": "ML commodity price forecasts",
  "Turne": "Live events and giveaways app",
  "V.S. Arora": "Law firm website",
  "Hearing 360 Degree": "Clinic site with booking",
  "Trustnet Consultancy": "IT security company site",
  "Maya Enterprise": "Industrial electronics firm",
  "ANSPL": "Automation engineering firm",
  "TLBPS Infratech": "Real estate, investor data room",
};


const BUILD = ["Websites", "Mobile apps", "AI agents", "Voice agents", "WhatsApp automation", "Custom software and ERP", "SaaS and MVPs"];

const experience = [...timeline].filter(t => t.when !== "Education").reverse();
const education = timeline.find(t => t.when === "Education");

function Link({ href, children, className }: { href?: string; children: React.ReactNode; className?: string }) {
  return href ? <a className={className} href={href} target="_blank" rel="noopener">{children}</a> : <span className={className}>{children}</span>;
}

export default function Resume() {
  return (
    <main className="cv">
      {/* ── Page 1: the résumé ── */}
      <section className="r-sheet">
        <header className="r-head">
          <img className="r-me" src="/me.jpg" alt={person.name} />
          <div>
            <h1>{person.name}</h1>
            <p className="r-title">CTO · Founder · AI product engineer</p>
            <p className="r-muted">{person.city} · working with clients worldwide</p>
          </div>
        </header>

        <p className="r-about">
          I build websites, apps and AI agents that bring businesses more customers. CTO at Growwmatics, founder of Mulsetu,
          and before that I ran the entire tech of a 37-year-old US company.
        </p>

        <div className="r-nums">
          <div><b>500+</b><span>startups on platforms I built</span></div>
          <div><b>30+</b><span>countries using my work</span></div>
          <div><b>20+</b><span>products shipped</span></div>
          <div><b>&lt;3 mo</b><span>zero to production</span></div>
        </div>

        <div className="r-grid">
          <div>
            <h2>Experience</h2>
            <ol className="r-xp">
              {experience.map(t => (
                <li key={t.org + t.role}>
                  <div className="r-row">
                    <h3>{t.role} <span className="r-org">· {t.org.replace(/ Pvt\. Ltd\.$/, "")}</span></h3>
                    <span className={t.now ? "r-when r-on" : "r-when"}>{t.when}</span>
                  </div>
                  <p>{ROLE_LINE[t.org] ?? t.story}</p>
                  {t.projects && <p className="r-proj">{t.projects.slice(0, 5).join(" · ")}{t.projects.length > 5 ? ` · +${t.projects.length - 5} more` : ""}</p>}
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <h2>Contact</h2>
            <ul className="r-plain r-contact">
              <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
              <li><a href={person.whatsapp} target="_blank" rel="noopener">{person.phone}</a></li>
              <li><a href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              {person.site && <li><a href={person.site} target="_blank" rel="noopener">{host(person.site)}</a></li>}
              {person.booking && <li><a href={person.booking} target="_blank" rel="noopener">Free first consultation</a></li>}
            </ul>

            <h2>Education</h2>
            {education && <p className="r-side">{education.role}<br /><span className="r-muted">PCCOE, Pune</span></p>}

            <h2>Honours</h2>
            <ul className="r-plain r-side">
              {honours.map(h => <li key={h}>{h}</li>)}
              <li><a href={workshop.url} target="_blank" rel="noopener">System design workshop ↗</a></li>
            </ul>

            <h2>Skills</h2>
            <p className="r-side">{skills.join(", ")}</p>
          </aside>
        </div>
      </section>

      {/* ── Pages 2–3: selected work, with screenshots ── */}
      {[caseStudies.slice(0, 2), caseStudies.slice(2)].map((pageCases, pi) => (
        <section key={pi} className="r-sheet r-flow">
          {pi === 0 && <h2 className="r-big">Selected work</h2>}
          {pageCases.map(c => (
            <article key={c.id} className="r-case">
              <Link href={c.shots[0]?.url} className="r-shot">
                <span className="r-dots"><i /><i /><i /><em>{c.shots[0]?.label}</em></span>
                <img src={c.shots[0]?.file} alt={`${c.client} screenshot`} />
              </Link>
              <div className="r-case-text">
                <p className="r-kicker">{c.client} · {c.where}</p>
                <h3>{c.title}</h3>
                <p className="r-role">{c.role}</p>
                <div className="r-results">
                  {c.results.slice(0, 3).map(r => <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>)}
                </div>
                <p className="r-stack">{c.stack.slice(0, 5).join(" · ")}</p>
                <p className="r-links">{c.shots.map(s => <a key={s.url} href={s.url} target="_blank" rel="noopener">{s.label} ↗</a>)}</p>
              </div>
              {c.shots.length > 1 && (
                <div className="r-more-shots">
                  {c.shots.slice(1).map(s => (
                    <Link key={s.url} href={s.url} className="r-mini"><img src={s.file} alt="" /><span>{s.label} ↗</span></Link>
                  ))}
                </div>
              )}
            </article>
          ))}
          {pi === 1 && (
            <>
              <h2 className="r-big r-gap">Trusted by</h2>
              <div className="r-logos">
                {clients.map(c => (
                  <Link key={c.name} href={c.url} className="r-logo">
                    {c.logo ? <img src={c.logo} alt="" /> : <i>{c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</i>}
                    <span><b>{c.name}</b><small>{c.what.split(" · ")[0]}</small></span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>
      ))}

      {/* ── Page 4: more work, as a gallery ── */}
      <section className="r-sheet">
        <h2 className="r-big">More I&apos;ve built</h2>
        <div className="r-gallery">
          {work.filter(w => w.shot).slice(0, 9).map(w => (
            <Link key={w.name} href={w.url} className="r-tile">
              <img src={w.shot} alt="" />
              <b>{w.name}{w.url && <em> ↗</em>}</b>
              <span>{WORK_LINE[w.name] ?? w.what}</span>
            </Link>
          ))}
        </div>
        <h3 className="r-group">Also built</h3>
        <ul className="r-plain r-also">
          {[...work.filter(w => w.shot).slice(9), ...work.filter(w => !w.shot)].map(w => (
            <li key={w.name}>
              <Link href={w.url} className="r-name">{w.name}{w.url && " ↗"}</Link>
              <span>{WORK_LINE[w.name] ?? w.what}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── In action: photos and videos (only when content/profile.ts has some) ── */}
      {gallery.length > 0 && (
        <section className="r-sheet">
          <h2 className="r-big">In action</h2>
          <div className="r-photos">
            {gallery.slice(0, 9).map((g, i) => {
              // A PDF can't play video: show the poster with a play mark, linked to the video.
              const href = g.url || (g.src && person.site ? person.site.replace(/\/$/, "") + g.src : undefined);
              const img = g.type === "video" ? g.poster : g.src;
              return (
                <Link key={i} href={g.type === "video" ? href : g.url} className={`r-photo${g.type === "video" ? " r-vid" : ""}`}>
                  {img ? <img src={img} alt="" /> : <span className="r-noimg" />}
                  {g.type === "video" && <i aria-hidden="true">▶</i>}
                  <span>{g.caption}{g.type === "video" && href ? " · Watch ↗" : ""}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Page 5: how to work together ── */}
      <section className="r-sheet r-last">
        <h2 className="r-big">Work with me</h2>
        <p className="r-promise">{person.promise}</p>

        <h3 className="r-group">What I build</h3>
        <p className="r-build">{BUILD.map(b => <span key={b}>{b}</span>)}</p>

        <h3 className="r-group">Ways to work together</h3>
        <div className="r-ways">
          {packages.map(p => <div key={p.name}><b>{p.name}</b><span>{p.for}</span><em>{p.price}</em></div>)}
          <div><b>Hire me or my team</b><span>Companies hiring</span><em>CTO, developers or consulting</em></div>
        </div>

        <h3 className="r-group">How it works</h3>
        <ol className="r-steps">
          {process.map((p, i) => <li key={p.step}><b>0{i + 1}</b><div><h3>{p.step}</h3><p>{p.text}</p></div></li>)}
        </ol>
        <div className="r-tz">
          <b>Pune, India · GMT+5:30</b>
          <p>When you log off, my day starts, so you wake up to progress. Weekly demos and updates on WhatsApp, Slack or email, with overlap in your time zone.</p>
        </div>
        <p className="r-fine">You own 100% of the code · NDA on request · Weekly demos · Contracts with {person.company.replace(/\.$/, "")}.</p>

        <div className="r-cta">
          <div>
            <h3>Tell me what you want to build.</h3>
            <p>The first consultation is free: one short call, then a written plan and a fixed quote.</p>
          </div>
          <div className="r-cta-links">
            {person.booking && <a className="r-btn" href={person.booking} target="_blank" rel="noopener">Book a free consultation</a>}
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.whatsapp} target="_blank" rel="noopener">WhatsApp {person.phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
