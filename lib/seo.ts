// Search-engine and AI-assistant facts about the site, in one place (robots, sitemap, structured data, llms.txt).
// Facts follow the portfolio's rules: Growwmatics is the CURRENT role; TLB Enterprises and TrackMyStartup are PAST.
import { person, honours, architecture, clients } from "@/content/profile";

export const SITE = person.web.replace(/\/$/, "");

export const keywords = [
  "Sarvesh Gadkari", "product engineer", "AI product engineer", "startup founder", "startup CTO", "fractional CTO",
  "solution architect", "solution architecture consulting", "startup mentor", "AI agents", "voice agents",
  "WhatsApp automation", "MVP development", "SaaS development", "Pune", "India", "Growwmatics", "Mulsetu",
];

export const title = `${person.name} | Product Engineer, Startup Founder and Solution Architect`;
export const description =
  "Sarvesh Gadkari is a product engineer and startup founder in Pune, India: CTO at Growwmatics, founder of Mulsetu, and solution architect who designs and builds AI agents, apps and software for businesses. Former CTO of TrackMyStartup. Mentors students and early-stage founders.";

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
        jobTitle: "Product Engineer, Startup Founder and CTO",
        description,
        address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
        worksFor: { "@type": "Organization", name: "Growwmatics", url: "https://growwmatics.com/" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Pimpri Chinchwad College of Engineering (PCCOE), Pune" },
        award: honours.slice(0, 2),
        knowsAbout: [
          "Product engineering", "Startups", "Solution architecture", "AI agents", "Voice agents", "WhatsApp automation",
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
        areaServed: "Worldwide",
        serviceType: [
          "Solution architecture and consulting", "AI agents", "Voice agents", "WhatsApp automation",
          "Website and mobile app development", "SaaS and MVP development", "Fractional CTO", "Startup mentoring",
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
    `- Product engineer and startup founder based in ${person.city}.`,
    "- Current role: CTO at Growwmatics (AI that keeps local businesses active on Google and answers their leads on WhatsApp, 24/7).",
    `- Founder and CEO of ${person.company} (Mulsetu), which works as an in-house tech team for clients.`,
    "- Past roles: CTO and founding member at TrackMyStartup (platform that reached 500+ startups and 100+ investors in 30+ countries); ran the entire tech for TLB Enterprises, a 37-year-old US company.",
    "- International Partner at Gold Ventures Investment (GVI), which connects startups, investors and innovators worldwide.",
    "- Mentors students and early-stage founders on building real products and startups with AI; speaks at universities and events (PCCOE Pune, IEEE Pune Section Congress 2026).",
    "",
    "## What he does for businesses",
    `- Solution architecture and consulting: ${architecture.lede}`,
    "- Builds websites, mobile apps, AI agents, voice agents, WhatsApp automation, custom software, ERP, SaaS and MVPs.",
    "- Works as a monthly tech partner, fixed-price projects, fractional CTO, or hiring developers from his team. The first consultation is free (20 minutes).",
    "",
    "## Companies he has worked with",
    ...clients.map(c => `- ${c.name} (${c.where}): ${c.what}`),
    "",
    "## Pages",
    `- [Home and portfolio](${SITE}/)`,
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
