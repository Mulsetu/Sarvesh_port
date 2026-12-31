// Search-engine and AI-assistant facts about the site, in one place (robots, sitemap, structured data, llms.txt).
// Facts follow the portfolio's rules: Growwmatics is the CURRENT role; TLB Enterprises and TrackMyStartup are PAST.
import { person, honours, architecture, clients, faq } from "@/content/profile";

export const SITE = person.web.replace(/\/$/, "");

// Ordered roughly from the most-searched terms in this field to the most specific. (Google ignores the keywords
// meta tag; what counts is the same words appearing naturally in titles, headings and page text, as they do here.)
// These are estimates, not measured volumes: check real numbers in Google Keyword Planner and Search Console.
export const keywords = [
  "Sarvesh Gadkari",
  // broad, high demand
  "website development", "mobile app development", "AI automation", "AI agents", "AI chatbot", "business automation",
  "WhatsApp automation", "SaaS development", "MVP development", "software development", "startup founder", "entrepreneur",
  "business consultant", "hire developers", "CTO as a service", "fractional CTO", "startup mentor", "startup mentoring",
  // what he is
  "AI product builder", "AI product engineer", "product engineer", "business solution architect", "solution architecture",
  "business process consulting", "business process mapping", "startup CTO",
  // specific and local
  "AI voice agent", "AI calling agent", "AI developer India", "freelance full stack developer Pune", "app developer Pune",
  "freelance full stack developer Nashik", "app developer Nashik", "AI developer Nashik", "software consultant India",
  "remote CTO", "Nashik", "Pune", "India", "Growwmatics", "Mulsetu",
];

export const title = `${person.name} | Startup Founder, AI Product Builder, Solution Architect`;
export const description =
  "Sarvesh Gadkari is a startup founder, entrepreneur and AI product builder in Nashik and Pune, India, working remotely worldwide. Business solution architect: CTO at Growwmatics, founder of Mulsetu, former CTO of TrackMyStartup.";

// JSON-LD (schema.org): tells Google and AI assistants who this is, in a machine-readable way.
export function jsonLd() {
  const personId = `${SITE}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: person.name,
        url: SITE,
        image: `${SITE}/me.jpg`,
        jobTitle: "Startup Founder, Entrepreneur, AI Product Builder and Business Solution Architect",
        description,
        address: [
          { "@type": "PostalAddress", addressLocality: "Nashik", addressRegion: "Maharashtra", addressCountry: "IN" },
          { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
        ],
        worksFor: { "@type": "Organization", name: "Growwmatics", url: "https://growwmatics.com/" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Pimpri Chinchwad College of Engineering (PCCOE), Pune" },
        award: honours.slice(0, 2),
        knowsAbout: [
          "Startup founding", "Entrepreneurship", "AI product building", "Product engineering", "Business solution architecture", "Business process consulting", "AI automation", "AI chatbots", "AI agents", "Voice agents", "WhatsApp automation",
          "SaaS and MVP development", "Next.js", "React", "TypeScript", "Supabase", "Startup mentoring",
        ],
        sameAs: [person.linkedin, person.card],
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#mulsetu`,
        name: person.company,
        founder: { "@id": personId },
        areaServed: "Worldwide",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: `${person.name}: portfolio`,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE}/#service`,
        name: `${person.name}: solution architecture, AI and software development`,
        url: SITE,
        provider: { "@id": personId },
        areaServed: [{ "@type": "City", name: "Nashik" }, { "@type": "City", name: "Pune" }, { "@type": "Country", name: "India" }, "Worldwide"],
        serviceType: [
          "Business solution architecture and consulting", "Business process mapping", "AI automation", "AI agents", "AI chatbots",
          "AI voice and calling agents", "WhatsApp automation", "Website development", "Mobile app development",
          "SaaS and MVP development", "Custom software and ERP", "CTO as a service", "Fractional CTO", "Hire developers",
          "Startup mentoring",
        ],
      },
    ],
  };
}

// Plain-text summary for AI assistants (served at /llms.txt).
export function llmsTxt() {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${description}`,
    "",
    "## Who he is",
    `- Startup founder, entrepreneur and AI product builder, and a business solution architect, based in ${person.base}, and available remotely worldwide.`,
    "- Current role: CTO at Growwmatics (AI that keeps local businesses active on Google and answers their leads on WhatsApp, 24/7).",
    `- Founder and CEO of ${person.company} (Mulsetu), which works as an in-house tech team for clients.`,
    "- Past roles: CTO and founding member at TrackMyStartup (platform that reached 500+ startups and 100+ investors in 30+ countries); ran the entire tech for TLB Enterprises, a 37-year-old US company.",
    "- International Partner at Gold Ventures Investment (GVI), which connects startups, investors and innovators worldwide.",
    "- Mentors students and early-stage founders on building real products and startups with AI; speaks at universities and events (PCCOE Pune, IEEE Pune Section Congress 2026).",
    "",
    "## What he does for businesses",
    `- Solution architecture and consulting: ${architecture.lede}`,
    "- Builds websites, mobile apps, AI agents and chatbots, AI voice and calling agents, WhatsApp and business automation, custom software, ERP, SaaS and MVPs. Available as a CTO as a service, fractional CTO, or developers for hire.",
    "- Works as a monthly tech partner, fixed-price projects, fractional CTO, or hiring developers from his team. The first consultation is free (20 minutes).",
    "",
    "## Companies he has worked with",
    ...clients.map(c => `- ${c.name} (${c.where}): ${c.what}`),
    "",
    "## Frequently asked questions",
    ...faq.flatMap(f => [`### ${f.q}`, f.a, ""]),
    "## Pages",
    `- [Home and portfolio](${SITE}/)`,
    `- [Nashik: what he builds for businesses in Nashik](${SITE}/nashik)`,
    `- [Pune: startup founder, AI product builder and solution architect in Pune](${SITE}/pune)`,
    `- [Updates: events, talks, awards and the startup journey](${SITE}/updates)`,
    `- [Mentored students](${SITE}/students)`,
    `- [Mail Sender: free desktop app for personal one-to-one email](${SITE}/mail-sender)`,
    "",
    "## Contact",
    `- Email: ${person.email}`,
    `- LinkedIn: ${person.linkedin}`,
    `- Book a free consultation: ${person.booking}`,
    "",
  ];
  return lines.join("\n");
}
