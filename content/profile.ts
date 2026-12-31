// ─────────────────────────────────────────────────────────────
//  EVERYTHING ON THE SITE COMES FROM THIS FILE.
//  The "Ask AI Sarvesh" assistant also answers ONLY from this file.
//  Edit here, redeploy, done.
// ─────────────────────────────────────────────────────────────

export const person = {
  name: "Sarvesh Gadkari",
  role: "Startup founder, entrepreneur and AI product builder; CTO at Growwmatics, founder of Mulsetu, and business solution architect",
  city: "Pune, India", // used by the résumé, which stays as it is
  base: "Nashik and Pune, India", // where he works from (site, AI and search engines use this); also fully remote
  timezone: "Asia/Kolkata",
  company: "Mulsetu Agrotech Pvt. Ltd.",
  headline: "Websites, apps, AI calling agents and WhatsApp automation that bring businesses more customers.",
  pitch: "Startup founder and AI product builder. As a business solution architect, I study how your business really runs, design the right solution, and build it. I also mentor students and early-stage founders.",
  promise: "You don't need a big agency or a big budget. You need a tech partner who owns the result.",
  sub:
    "I'm CTO at Growwmatics, where we build AI that brings businesses customers from Google and WhatsApp. Before that, I ran the entire tech for TLB Enterprises, a 37-year-old US company, and took TrackMyStartup to 500+ startups in 30 countries.",
  email: "founder@mulsetu.com",
  phone: "+91 84858 60323",
  whatsapp: "https://wa.me/918485860323",
  linkedin: "https://www.linkedin.com/in/sarvesh-gadkari-071483259/",
  card: "https://sarvesh.mulsetu.com/", // the digital contact card ("Save my contact")
  web: "https://sarveshgadkari.mulsetu.com", // the live portfolio website (used by AI Sarvesh)
  // The live portfolio address (shown as a link in the résumé PDF). Leave empty until the site is live.
  site: "",
  // Put your Cal.com / Calendly link here. Until then "Book a call" opens WhatsApp.
  booking: "https://calendar.app.google/gvSuxrbimGe2HPtC7",
};

// Your recorded intro. Put the file at public/intro/intro.mp4 (and a poster image at public/intro/poster.jpg).
export const intro = {
  video: "/intro/intro.mp4",
  poster: "/intro/poster.jpg",
  captions: "/intro/captions.vtt",
  length: "8 sec",
  // What your avatar says in the hero (also shown as captions). Keep each line short.
  script: [
    "Hi, I'm Sarvesh. I build and run the tech for startups.",
    "Today I'm CTO at Growwmatics, building AI that grows local businesses.",
    "Before that, I ran the entire tech for TLB Enterprises, a 37-year-old US company, and as CTO took TrackMyStartup to 500+ startups in 30 countries.",
    "With my company Mulsetu, we become your own tech team: your CTO, developers and designers.",
    "Before we build anything, I map how your business really runs and design the right solution for you.",
    "And I mentor students and young founders on building real startups with AI.",
    "I work from Nashik and Pune, and remotely with clients worldwide. When you log off, my day starts, so you wake up to progress.",
    "Scroll down to see my journey and my work, or ask my AI twin in the corner. Let's build it.",
  ],
};

// The three numbers in the hero (they count up on load)
export const proof = [
  { value: 500, suffix: "+", label: "startups on platforms I built", icon: "chart" },
  { value: 30, suffix: "+", label: "countries using my work", icon: "website" },
  { value: 20, suffix: "+", label: "products shipped", icon: "rocket" },
];

// Companies shown in the "Trusted by" grid: logo (in public/clients/), name, where, and what I did for them.
// No logo yet? Leave it out and a monogram shows instead.
export const clients: { name: string; logo?: string; url?: string; where: string; what: string }[] = [
  { name: "Growwmatics", logo: "/clients/growwmatics.png", url: "https://growwmatics.com/", where: "India", what: "CTO" },
  { name: "TLB Enterprises", logo: "/clients/tlb.png", url: "https://www.tlbisbig.world/", where: "USA", what: "Ran their entire tech · 37-year-old company" },
  { name: "TrackMyStartup", logo: "/clients/trackmystartup.svg", url: "https://www.trackmystartup.com/", where: "30+ countries", what: "CTO and founding member" },
  { name: "Desun Technology", logo: "/clients/desun-technology.png", url: "https://www.desuntechnology.in/", where: "India", what: "Tech partner" },
  { name: "Desun Academy", logo: "/clients/desun-technology.png", where: "India", what: "Developer and trainer" },
  { name: "Turne", logo: "/clients/turne.png", url: "https://www.turne.in/", where: "India", what: "Tech partner" },
  { name: "Matsya Sathi", logo: "/clients/matsyasathi.png", url: "https://matsyasathi.ai/", where: "India", what: "App and website" },
  { name: "Judge My Lawyer", logo: "/clients/judgemylawyer.svg", url: "https://www.judgemylawyer.com/", where: "India", what: "Legal analytics platform" },
  { name: "Startup Nation India", url: "https://www.linkedin.com/company/startup-nation-india/", where: "India", what: "Program platform" },
];

export type Shot = { file: string; url: string; label: string };
export type CaseStudy = {
  id: string; client: string; where: string; role: string; title: string;
  problem: string; built: string[]; results: { value: string; label: string }[];
  stack: string[]; shots: Shot[]; narration: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "growwmatics",
    client: "Growwmatics",
    where: "India",
    role: "CTO",
    title: "AI that grows local businesses on Google",
    problem:
      "Gyms, clinics, salons and restaurants lose customers because their Google profile goes stale and new leads wait hours for a reply.",
    built: [
      "Automated Google Business Profile posts and AI replies to reviews",
      "A WhatsApp agent that qualifies leads and passes them to the CRM",
      "The web platform and the mobile apps, run end to end by me",
    ],
    results: [
      { value: "24/7", label: "lead replies on WhatsApp" },
      { value: "3", label: "platforms: web, iOS and Android" },
    ],
    stack: ["AI agents", "WhatsApp API", "Google Business Profile API", "React", "Mobile"],
    shots: [{ file: "/work/growwmatics.jpg", url: "https://growwmatics.com/", label: "growwmatics.com" }],
    narration:
      "Growwmatics. As CTO I built AI that keeps a local business's Google profile active, replies to reviews, and answers new leads on WhatsApp around the clock.",
  },
  {
    id: "trackmystartup",
    client: "TrackMyStartup",
    where: "Used in 30+ countries",
    role: "CTO and founding member",
    title: "From zero to 500+ startups in one platform",
    problem:
      "Startups, investors and advisors were tracking compliance, investments and meetings across spreadsheets and scattered tools.",
    built: [
      "A multi-role SaaS for startups, investors, advisors and mentors, in React, TypeScript and Supabase",
      "Payments with Razorpay and PayPal, scheduling with Google Calendar and Meet",
      "CI/CD on Vercel with zero-downtime releases, live in under 3 months",
    ],
    results: [
      { value: "500+", label: "startups" },
      { value: "100+", label: "investors" },
      { value: "30+", label: "countries" },
      { value: "<3 mo", label: "zero to production" },
    ],
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Razorpay", "PayPal", "Vercel"],
    shots: [{ file: "/work/trackmystartup.jpg", url: "https://trackmystartup.com/", label: "trackmystartup.com" }],
    narration:
      "TrackMyStartup. I was CTO and built the whole platform from zero to production in under three months. Today it serves more than five hundred startups, a hundred investors and fifty advisors across thirty countries.",
  },
  {
    id: "tlb",
    client: "TLB Enterprises",
    where: "USA · 37 years in business",
    role: "IT Engineering Head",
    title: "Ran the entire tech of a 37-year-old US company",
    problem:
      "A 37-year-old US holding group with divisions across advisory, investment, real estate and education needed its websites, investor platform and internal operations built and run.",
    built: [
      "The group website, plus a capital introduction platform for green companies (WSGCI)",
      "A site for the Arkansas Youth Aviation Initiative and one for TLBPS Infratech in India",
      "Internal AI agents and a work-order system the team uses day to day",
    ],
    results: [
      { value: "4", label: "live websites" },
      { value: "2", label: "internal systems" },
      { value: "37 yr", label: "company, end-to-end tech" },
    ],
    stack: ["Next.js", "React", "AI agents", "Vercel"],
    shots: [
      { file: "/work/wsgci.jpg", url: "https://investor-tlb.vercel.app/", label: "WSGCI investor platform" },
      { file: "/work/tlbisbig.jpg", url: "https://www.tlbisbig.world/", label: "tlbisbig.world" },
      { file: "/work/aviation.jpg", url: "https://aviation-site-gray.vercel.app/", label: "Arkansas Youth Aviation" },
    ],
    narration:
      "TLB Enterprises, a thirty-seven-year-old group based in the United States. I ran their entire tech: the group website, an investor platform, an aviation education site, a real estate site, and the AI agents and work-order system they ran on.",
  },

];

// shot: a screenshot in public/work/projects/ (npm run shots).
// cover: for projects without a public site, a drawn preview: "dashboard" | "chat" | "voice" | "chart" | "website".
export type Work = { name: string; shot?: string; cover?: "dashboard" | "chat" | "voice" | "chart" | "website"; url?: string; what: string; tags: ("AI" | "SaaS" | "Website" | "App" | "Research")[]; note?: string; cta?: string };

export const work: Work[] = [
  { name: "TagX by Mulsetu", shot: "/work/projects/tagx.jpg", url: "https://tagx.mulsetu.com/", what: "QR asset management for factories, campuses, hospitals and warehouses: maintenance tickets, audits, white-label workspaces.", tags: ["SaaS"], note: "Mulsetu product" },
  { name: "AI Interviewer", cover: "chat", url: "https://www.mulsetu.com/products#ai-interviewer", what: "Upload a resume and job description and the AI runs the interview. Offered as SaaS, API or SDK.", tags: ["AI", "SaaS"], note: "Mulsetu product" },
  { name: "AI Front Desk for Diagnostic Labs", shot: "/work/projects/lab-frontdesk.jpg", url: "https://drive.google.com/file/d/1oQiU_dFIQ67vxTFVcXCcIxmys-qg1W0y/view?usp=sharing", what: "A voice AI receptionist that answers a lab's calls in Hindi, English and Hinglish, books tests, reads handwritten prescriptions sent on WhatsApp and calls patients for reminders. With a role-based lab portal.", tags: ["AI"], note: "Demo with sample data", cta: "Watch demo" },
  { name: "GBP booster AI Agent", cover: "dashboard", url: "https://www.mulsetu.com/products#gbp-booster-ai-agent", what: "An AI agent that writes and optimises Google Business Profile listings so local search turns into customers.", tags: ["AI", "SaaS"], note: "Mulsetu product" },
  { name: "Educational ERP", cover: "dashboard", url: "https://www.mulsetu.com/products#educational-erp", what: "A full ERP for online, offline, hybrid and marketplace-style institutes: admissions, academics, billing and delivery.", tags: ["SaaS"], note: "Mulsetu product" },
  { name: "Dairy OS", cover: "dashboard", url: "https://www.mulsetu.com/products#dairy-os", what: "Digitises a whole dairy operation: collection, processing, distribution and reporting in one system.", tags: ["SaaS"], note: "Mulsetu product, in development" },
  { name: "Judge My Lawyer", shot: "/work/projects/judgemylawyer.jpg", url: "https://www.judgemylawyer.com/", what: "Legal analytics platform to find and compare lawyers using verified performance data, plus judges, courts and research articles.", tags: ["SaaS", "Website"], note: "Built by Mulsetu" },
  { name: "Startup Nation India", cover: "dashboard", url: "https://www.linkedin.com/company/startup-nation-india/", what: "Program platform covering startup registration, pitch submissions, shortlisting and mentors.", tags: ["SaaS"], note: "Built by Mulsetu" },
  { name: "Academy OS", cover: "dashboard", what: "Runs a whole training institute, from student onboarding to payments.", tags: ["SaaS"], note: "For Desun Academy, in build" },
  { name: "Voice call agent", cover: "voice", what: "An AI voice agent that handles a training academy's calls.", tags: ["AI"], note: "For Desun Academy, in build" },
  { name: "Matsya Sathi", shot: "/work/projects/matsyasathi.jpg", url: "https://matsyasathi.ai/", what: "Aquaculture app and website for fish farmers: learning, shop, fish-doctor consults, market links.", tags: ["App", "Website"], note: "With Desun Technology" },
  { name: "AI outreach and lead engine", cover: "chart", what: "Scraped and scored 1.4M+ records and ran CRM campaigns end to end. Manual CRM work down 70%.", tags: ["AI"], note: "LASU Edutech" },
  { name: "Precision agriculture AI", cover: "chart", what: "IoT soil sensors and an ML engine that recommend crops and manage pests in real time.", tags: ["AI", "Research"], note: "Patent filed, No. 202521047034" },
  { name: "Market price intelligence", cover: "chart", what: "ML that predicts daily commodity prices for farmers and traders.", tags: ["AI", "Research"] },
  { name: "Turne", shot: "/work/projects/turne.jpg", url: "https://www.turne.in/", what: "Live online events and brand giveaways, preparing to launch.", tags: ["App"], note: "Tech partner" },
  { name: "V.S. Arora", cover: "website", what: "Website for an intellectual property and corporate law firm.", tags: ["Website"], note: "With Desun Technology" },
  { name: "Hearing 360 Degree", shot: "/work/projects/hearing360.jpg", url: "https://hearingaidskolkata.com/", what: "Hearing clinic website with online appointment booking.", tags: ["Website"], note: "With Desun Technology" },
  { name: "Trustnet Consultancy", shot: "/work/projects/trustnet.jpg", url: "https://trustnetconsultancy.com/", what: "IT infrastructure and security company site.", tags: ["Website"], note: "With Desun Technology" },
  { name: "Maya Enterprise", shot: "/work/projects/maya.jpg", url: "https://maya-enterprise-jqqd.vercel.app/", what: "Industrial electronics repair firm serving clients like BPCL, IOCL and Honeywell.", tags: ["Website"], note: "With Desun Technology" },
  { name: "ANSPL", shot: "/work/projects/anspl.jpg", url: "https://anspl-beryl.vercel.app/", what: "Industrial automation engineering firm with its own panel factory.", tags: ["Website"], note: "With Desun Technology" },
  { name: "TLBPS Infratech", shot: "/work/projects/tlbps.jpg", url: "https://www.tlbps.com/", what: "Real estate and infrastructure site with an investor data room.", tags: ["Website"], note: "For TLB Enterprises" },
];

// No prices on the site on purpose: "price" holds how the work is billed and how long it takes.
export const packages = [
  { name: "Tech partner", icon: "gear", price: "Monthly plan · cancel anytime", for: "Non-technical founders",
    points: ["Your CTO and developers on a monthly plan", "Features shipped weekly, with a demo", "Hosting, payments, security and fixes handled", "You own 100% of the code"], featured: true },
  { name: "MVP to launch", icon: "rocket", price: "Fixed price · about 4 weeks", for: "New products",
    points: ["Web app in Next.js with Supabase or Node.js", "iOS and Android apps", "Login, payments, admin panel", "Launch-ready in about 4 weeks"] },
  { name: "AI agents", icon: "ai-agents", price: "Fixed price · live in 2–3 weeks", for: "Teams with manual work",
    points: ["Voice and WhatsApp agents", "AI interviewers and lead qualification", "Data pipelines that replace manual CRM work"] },
  { name: "Website", icon: "website", price: "Fixed price · live in 1–2 weeks", for: "Companies that need enquiries",
    points: ["Designed, built and hosted", "Enquiry forms, WhatsApp and booking", "Ongoing support available"] },
];

export const process = [
  { step: "Talk", text: "A free first consultation (20 minutes): your problem, what to build and by when." },
  { step: "Plan", text: "A written scope, timeline and fixed price." },
  { step: "Ship", text: "Weekly demos until launch, then support or a monthly plan." },
];

// Add real quotes only (name, role, company). The section stays hidden while this is empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];

// Your journey, oldest first. Shown as the animated timeline and used by AI Sarvesh.
// No graduation year on purpose: education shows without dates.
export type Step = { when: string; role: string; org: string; story: string; icon: string; now?: boolean; projects?: string[]; link?: { label: string; url: string } };
export const timeline: Step[] = [
  { when: "Education", role: "B.Tech, Information Technology", org: "Pimpri Chinchwad College of Engineering (PCCOE), Pune",
    icon: "education",
    story: "Where it started. President of ITSA and Secretary of IEEE PCCOE ITSOC, and my first real products." },
  { when: "Mar to Aug 2023", role: "Software intern", org: "Frevolt",
    icon: "laptop",
    story: "My first job in a real team: shipping production code, reviews and deadlines." },
  { when: "Jul 2024 to now", role: "Founder and CEO", org: "Mulsetu Agrotech Pvt. Ltd.",
    icon: "rocket",
    story: "Started as an agritech platform for the agri ecosystem: a bidding marketplace where farmers and traders buy and sell produce directly. Today Mulsetu also builds tech: we work as the in-house tech team for clients, and build our own products like AI Interviewer, GBP booster AI Agent, Educational ERP, TagX and Dairy OS.",
    projects: ["Agritech bidding marketplace", "TagX", "AI Interviewer", "GBP booster AI Agent", "Educational ERP", "Dairy OS", "Judge My Lawyer", "Startup Nation India", "Precision agriculture AI (patent filed)"] },
  { when: "Jul to Oct 2025", role: "AI and product engineer intern", org: "LASU Edutech",
    icon: "brain",
    story: "Built an AI outreach and lead engine that scored 1.4M+ records and cut manual CRM work by 70%.",
    projects: ["AI outreach and lead engine", "CRM campaigns"] },
  { when: "Aug 2025 to Sep 2026", role: "CTO and founding member", org: "TrackMyStartup",
    icon: "chart",
    story: "Took the platform from zero to production in under 3 months, and it reached 500+ startups and 100+ investors in 30+ countries.",
    projects: ["TrackMyStartup platform (web)", "Investor and advisor dashboards", "Payments and scheduling"],
    link: { label: "Track My Startup on LinkedIn", url: "https://www.linkedin.com/company/track-my-startup/posts/" } },
  { when: "From May 2026", role: "IT Engineering Head", org: "TLB Enterprises (USA)",
    icon: "office",
    story: "Ran the entire tech for this 37-year-old US company: 4 websites, an investor platform, AI agents and a work-order system.",
    projects: ["tlbisbig.world", "WSGCI investor platform", "Arkansas Youth Aviation", "TLBPS Infratech", "Internal AI agents", "Work-order system"] },
  { when: "From May 2026", role: "Tech partner and trainer", org: "Turne, Desun Technology and Desun Academy",
    icon: "bulb",
    story: "Building with partners, and teaching system design to developers.",
    projects: ["Matsya Sathi", "Hearing 360 Degree", "Trustnet Consultancy", "Maya Enterprise", "ANSPL", "V.S. Arora", "Turne app", "Academy OS", "AI voice call agent", "System design workshop"] },
  { when: "From Jul 2026", role: "CTO", org: "Growwmatics",
    icon: "sparkles",
    story: "AI that keeps local businesses active on Google and answers their leads on WhatsApp, 24/7.", now: true,
    projects: ["Growwmatics web platform", "iOS and Android apps", "Google Business Profile AI", "WhatsApp lead agent"] },
];

export const honours = [
  "Outstanding Award, IEEE Pune Section",
  "Student of the Year, IT Department, PCCOE",
  "President, ITSA, PCCOE",
  "Secretary, IEEE PCCOE ITSOC",
];

// UPDATES: your journey in photos, newest first on the site. One entry per moment:
// events, talks, the startup journey, mentoring sessions, launches. Put photos in public/updates/.
// The section stays hidden while this is empty. Example:
//   { date: "2026-12-05", tag: "Events and talks", title: "Guest at IEEE Pune Section",
//     text: "Invited as a guest to talk to students about building startups with AI.",
//     photos: ["/updates/ieee-1.jpg", "/updates/ieee-2.jpg"], link: { label: "LinkedIn post", url: "https://..." } },
// video: a YouTube or Google Drive link, shown as "Watch video".
// instagram: an Instagram post or reel link (or a list of them); each is embedded as a slide at the end, with a button.
export const updateTags = ["Startup journey", "Events and talks", "Awards", "Mentoring", "Products", "Team"] as const;
export type Update = {
  date?: string; // "2026-12-05" (or "2026-12" if you don't know the day); leave out to show no date (listed last)
  tag: (typeof updateTags)[number];
  title: string;
  text: string;
  photos?: string[];
  video?: string;
  link?: { label: string; url: string };
  instagram?: string | string[];
};
export const updates: Update[] = [
  {
    date: "2026-11-17",
    tag: "Startup journey",
    title: "Growwmatics AI at Bengaluru Tech Summit 2026",
    text: "Our own stall at Bengaluru Tech Summit 2026, 17 to 19 November at BIEC, Bengaluru. Three days of live demos of Growwmatics AI, your own AI marketing team that runs a business's Google Business Profile 24x7 for more calls, reviews and walk-ins. Visitors scanned a QR code and got a free live Google Business Profile check on the spot, and we met founders, business owners and investors from across India.",
    photos: ["/updates/bts-2026-3.jpg", "/updates/bts-2026-1.jpg", "/updates/bts-2026-2.jpg", "/updates/bts-2026-4.jpg", "/updates/bts-2026-5.jpg", "/updates/bts-2026-6.jpg", "/updates/bts-2026-7.jpg"],
    instagram: ["https://www.instagram.com/reel/DfrrQBixEJs/", "https://www.instagram.com/reel/Df0EFcUT-WR/"],
  },
  {
    date: "2026-10-15",
    tag: "Startup journey",
    title: "Presenting Growwmatics at Global Maratha Business Expo 2026",
    text: "I presented Growwmatics at Global Maratha Business Expo 2026 in Pune (15 to 18 October), showing business owners how AI can bring them more calls, reviews and walk-ins from Google.",
    photos: ["/updates/gmbe-2026-1.jpg", "/updates/gmbe-2026-2.jpg", "/updates/gmbe-2026-3.jpg", "/updates/gmbe-2026-4.jpg", "/updates/gmbe-2026-5.jpg", "/updates/gmbe-2026-6.jpg"],
  },
  {
    date: "2026-08-25",
    tag: "Events and talks",
    title: "Guest speaker at PCCOE Pune, IT Department",
    text: "Thank you to the Department of Information Technology at Pimpri Chinchwad College of Engineering (PCCOE), Pune, for inviting me as a guest speaker for their students. In an interactive session on Incubation Opportunities for Students and Faculties: Early Stage Entrepreneurs, I walked students through the startup life cycle: spotting an idea, defining the real problem, validating it with users, building an MVP, learning from early users, and then incubation and traction. A startup is not a straight line; it is a journey of learning and adapting.",
    photos: ["/updates/pccoe-2026-1.jpg", "/updates/pccoe-2026-2.jpg", "/updates/pccoe-2026-3.jpg", "/updates/pccoe-2026-4.jpg", "/updates/pccoe-2026-5.jpg"],
  },
  {
    date: "2026-07-25",
    tag: "Events and talks",
    title: "High Level Design workshop with Desun Academy",
    text: "Led a free online workshop for Desun Academy: High Level Design, Mastering Scalable and Reliable System Design. Two hours, live, on the fundamentals of system design, how to build architecture that scales and stays reliable, and the design principles and best practices I use on real products. The full session is on YouTube.",
    photos: ["/updates/desun-hld-2026-1.jpg", "/updates/desun-hld-2026-2.jpg"],
    video: "https://www.youtube.com/live/sAk8cX_bNIY",
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/desun-academy_systemdesign-softwareengineering-techworkshop-activity-7485641472231329792-pYkJ" },
  },
  {
    date: "2026-06",
    tag: "Startup journey",
    title: "International Partner at Gold Ventures Investment (GVI)",
    text: "Honored to be named an International Partner at Gold Ventures Investment (GVI), founded and led by Kobi (Jacob) Kalderon. Thank you to Kobi Kalderon and Aleksandra Gomola for the trust and support. GVI's mission is to connect startups, investors and innovators across the globe, and I'll be helping build those bridges for the startup ecosystem: Innovate, Invest, Impact. Stronger together: global vision, local partnership.",
    photos: ["/updates/gvi-partnership-1.jpg", "/updates/gvi-partnership-2.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/sarvesh-gadkari-071483259_goldventuresinvestment-gvi-internationalpartnership-share-7477370493566775296-uZsU" },
  },
  {
    date: "2026-03-06",
    tag: "Startup journey",
    title: "Pitch your startup with one link on TrackMyStartup",
    text: "Most startup conversations start with three words: funding, fundraising, investors. Founders spend countless hours pitching the same deck again and again, so I showed a simpler way: create your startup portfolio on TrackMyStartup, activate fundraising in a few steps, and share one link with investors, mentors or anyone you want to meet. No repeated pitch decks, no long explanations. The post has a video walkthrough of the whole flow.",
    photos: ["/updates/tms-onelink-1.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/sarvesh-gadkari-071483259_startups-fundraising-entrepreneurs-ugcPost-7435578061636575233-wzau" },
  },
  {
    date: "2025-12-08",
    tag: "Startup journey",
    title: "Unified Mentor Network: every founder needs the right mentor",
    text: "When we started Mulsetu Agrotech, our biggest struggle was finding the right mentor, so we went to countless startup events and meets looking for someone who truly understood the journey. That is why I believe in the Unified Mentor Network (UMN) that Track My Startup is building: one common pool of verified founder-mentors who have lived the journey and guide startups in every domain, to be shared with incubation centers across India and globally. One right mentor can change a startup's whole direction.",
    photos: ["/updates/tms-umn-1.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/sarvesh-gadkari-071483259_startup-startups-founder-share-7403757516779687936-LDbR" },
  },
  {
    date: "2025-11-16",
    tag: "Startup journey",
    title: "TMS Virtual Conference 2025: the schedule and the speakers",
    text: "Track My Startup shared the official schedule of the TMS Virtual Conference 2025, for incubation centers and investors, co-hosted with RTIH Visakhapatnam, Antrapreneur and AIC-JKLU Foundation. Panels on the financial self-reliance of incubation centers, what CSR seeks from startups, how investors see incubated startups, and deal sourcing for angel investing, plus startup pitching sessions. Speakers included Kobi Kalderon, Founder and CEO of Gold Venture Investments, on optimizing capital raising in 2025.",
    photos: ["/updates/tms-schedule-1.jpg", "/updates/tms-schedule-2.jpg", "/updates/tms-schedule-3.jpg", "/updates/tms-schedule-4.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/tms-trackmystartup-schedule-ugcPost-7395703079322460160-Iqt9" },
  },
  {
    date: "2025-11-11",
    tag: "Startup journey",
    title: "1,000+ registrations for the TMS Virtual Conference",
    text: "We crossed 1,000 registrations for the TMS Virtual Conference, a free online event for incubation centers and investors, held 20 to 24 November 2025 and hosted by Track My Startup with RTIH Visakhapatnam, Antrapreneur and AIC-JKLU Foundation. Thank you to the whole community of incubation centers and investors for the incredible response.",
    photos: ["/updates/tms-1k-1.jpg", "/updates/tms-1k-2.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/sarvesh-gadkari-071483259_tmsvirtualconference-trackmystartup-milestone-share-7394075819498946560-YlQJ" },
  },
  {
    date: "2025-10-12",
    tag: "Team",
    title: "The Track My Startup team",
    text: "When you are growing, it's not only about you; it's about how many people you take with you. Thank you, Dr. Saeel Momin, for always giving us responsibility and taking us along on the Track My Startup journey, and to the whole team for making it fun, with continuous learning and experience sharing every day. The team we built is truly unbeatable.",
    photos: ["/updates/tms-team-2025-1.jpg", "/updates/tms-team-2025-2.jpg", "/updates/tms-team-2025-3.jpg"],
    link: { label: "LinkedIn post", url: "https://www.linkedin.com/posts/sarvesh-gadkari-071483259_startup-founders-activity-7383140698994417664-hOhg" },
  },
  {
    tag: "Awards",
    title: "Student of the Year, IT Department",
    text: "Named Student of the Year (Best Outgoing Student) by the Department of Information Technology at Pimpri Chinchwad College of Engineering (PCCOE), Pune.",
    photos: ["/updates/award-student-of-year.jpg"],
  },
  {
    tag: "Awards",
    title: "Innovation Excellence Award",
    text: "Received the Innovation Excellence Award from the Department of Information Technology at PCCOE, Pune, shared with Pooja.",
    photos: ["/updates/award-innovation-excellence.jpg"],
  },
  {
    date: "2026-10-31",
    tag: "Events and talks",
    title: "Speaker at IEEE Pune Section Congress 2026",
    text: "Invited by IEEE Pune Section as a speaker at Congress 2026, held at Vishwakarma Institute of Technology, Pune. I ran Workshop 3, the Design Thinking Challenge: the founder's journey and the five stages of design thinking, from understanding a real problem to testing a solution. The Congress theme: young entrepreneurs creating jobs, not just seeking them.",
    photos: ["/updates/ieee-congress-2026-1.jpg", "/updates/ieee-congress-2026-2.jpg", "/updates/ieee-congress-2026-3.jpg", "/updates/ieee-congress-2026-4.jpg"],
    instagram: "https://www.instagram.com/p/DfIPAcCoM-Q/",
  },
];

export const workshop = { title: "High Level Design workshop at Desun Academy", url: "https://www.youtube.com/live/sAk8cX_bNIY" };

// "What I can build for you": each one starts from the business problem, then what you get.
export const offers = [
  { icon: "🌐", name: "Website development", problem: "Your website looks old or brings no enquiries.", fix: "A fast, modern site with enquiry forms, WhatsApp and booking built in." },
  { icon: "🤖", name: "AI agents", problem: "Your team repeats the same tasks every day.", fix: "AI agents that research, follow up, write and report for you, 24/7." },
  { icon: "📞", name: "Voice agents", problem: "You miss calls, or nobody answers after hours.", fix: "An AI voice agent that answers calls, books appointments and qualifies leads." },
  { icon: "💬", name: "WhatsApp automation", problem: "Leads wait hours for a reply and go cold.", fix: "Instant replies, lead qualification, reminders and handoff to your CRM." },
  { icon: "⚡", name: "AI workflows", problem: "Data gets copied between tools by hand.", fix: "Automations that connect your tools and move work along by themselves." },
  { icon: "🧩", name: "Custom software and ERP", problem: "Spreadsheets can't run your business anymore.", fix: "Software built around your process: dashboards, portals and ERP." },
  { icon: "📱", name: "Mobile apps", problem: "Your customers or team need an app.", fix: "iOS and Android apps, with the admin panel and backend behind them." },
  { icon: "🚀", name: "SaaS and MVP development", problem: "You have an idea and need it live, fast.", fix: "From idea to a launched product in weeks, with login, payments and admin." },
];

// SOLUTION ARCHITECTURE AND CONSULTING: how I work out the right solution for a business owner.
// Shown as its own section on the home page and used by AI Sarvesh. (Not used by the resume.)
export const architecture = {
  kicker: "Solution architecture and consulting",
  title: "I map how your business really runs, then design the right solution.",
  lede: "Most owners know something is slow, costly or messy, but not exactly where, or what to do about it. Before any code, I study your whole process from the first customer enquiry to payment and reporting, find where time, money and customers are lost, and design the solution that fits your business. Sometimes that is a custom system. Sometimes it is a tool you already own, used properly. You get an honest answer either way.",
  steps: [
    { n: "01", title: "Understand your business", text: "I sit with you and your team and learn how work flows today: who does what, with which tools, and what a good week looks like." },
    { n: "02", title: "Map the whole process", text: "Every step, person, tool and handoff, from the first enquiry to delivery, billing and reports, drawn on one clear map." },
    { n: "03", title: "Find what to fix", text: "We spot where hours, money and customers leak, then rank the fixes by impact: what to automate, what to build, what to leave alone." },
    { n: "04", title: "Design the solution", text: "The right architecture for you: apps, AI agents, integrations and data, with honest build-versus-buy advice, so you never pay for what you don't need." },
    { n: "05", title: "Roadmap and fixed quote", text: "A phased plan with timeline and a fixed quote. Then I build it with my team, or hand the blueprint to your own developers." },
  ],
  gets: ["Process map of your business", "Gaps and quick wins, ranked", "Solution blueprint and tech stack", "Phased roadmap", "Fixed quote", "You own everything"],
  for: "Owners and founders running on spreadsheets, WhatsApp and memory; teams whose tools don't talk to each other; anyone about to hire developers who first needs to know what to build.",
};

// FAQ on the home page: written around what people actually search for (AI voice agents, chatbots, WhatsApp
// automation, fractional CTO, solution architecture, mentoring). No prices and no promises, same as AI Sarvesh.
// Also published as FAQPage structured data and in /llms.txt.
export const faq: { q: string; a: string }[] = [
  { q: "What is an AI voice agent, and what can it do for my business?",
    a: "An AI voice agent answers phone calls for you, 24/7, in natural speech. It can book appointments, answer common questions, qualify leads and hand the hot ones to your team, so you stop missing calls after hours. I build voice agents for businesses, and AI Sarvesh on this site is one: you can talk to it live, by voice, right now." },
  { q: "Can you build an AI calling agent for my business?",
    a: "Yes. I design the call flow around how your business really works, connect it to your calendar, CRM or WhatsApp, and launch it. A voice or WhatsApp agent typically goes live in about 2 to 3 weeks after the scope is agreed. The first step is a free 20-minute consultation." },
  { q: "Can you build an AI chatbot or WhatsApp automation for my business?",
    a: "Yes. I build AI chatbots and WhatsApp agents that reply to enquiries instantly, qualify leads, send reminders and pass the conversation to your team or CRM. Growwmatics, where I am CTO, is built on exactly this: answering leads on WhatsApp 24/7." },
  { q: "What does a business solution architect do?",
    a: "A solution architect works out the right solution before anything is built. I study how your business really runs, from the first customer enquiry to payment and reports, find where time, money and customers are lost, and design the fix: a custom system, AI agents, automation, or smarter use of tools you already own. You get a process map, a blueprint, a roadmap and a fixed quote." },
  { q: "What is a fractional CTO or CTO as a service, and do I need one?",
    a: "It means having a CTO's judgement and leadership without hiring one full-time. If you are a non-technical founder, or your product and developers lack direction, a fractional CTO chooses the technology, plans the roadmap and leads the build. I work this way as a monthly tech partner plan, and I have been CTO at Growwmatics and TrackMyStartup." },
  { q: "How much does a website, app or AI agent cost?",
    a: "Every project is different, so there is no one price. After a free 20-minute consultation you get a written scope, a timeline and a fixed quote, so you know the full cost before anything starts." },
  { q: "How long does it take to build an MVP, app or website?",
    a: "As a guide: a website goes live in about 1 to 2 weeks, an AI agent in about 2 to 3 weeks, and a launch-ready MVP web or mobile app in about 4 weeks. The exact timeline is confirmed after the scope is agreed." },
  { q: "Do you mentor startup founders and students?",
    a: "Yes. I mentor students and early-stage founders on building real products and startups with AI, and I have spoken at PCCOE Pune and the IEEE Pune Section Congress. Students can register on the Students page. I decide personally who I mentor after reading their details." },
  { q: "Can I hire developers from your team?",
    a: "Yes. You can hire one dedicated developer or a small team from Mulsetu that works as your in-house tech team, managed by me." },
  { q: "Where are you based, and do you work remotely?",
    a: "I work from Nashik and Pune in India, and remotely with clients across India, the US, Europe and the Gulf. Everything runs smoothly over video calls and WhatsApp, with overlap in your time zone." },
  { q: "Do you work with clients outside India?",
    a: "Yes. I work with clients across the US, Europe, the Gulf and India, with overlap in your time zone, weekly demos and updates on WhatsApp, Slack or email." },
  { q: "Who owns the code and the product?",
    a: "You do, 100%. It lives in your own accounts from day one." },
  { q: "How do I get started?",
    a: "Book a free 20-minute consultation, or just ask AI Sarvesh a question by chat or voice. Tell me how your business works today and I will show you what to automate, what to build and what it would change, with no obligation." },
];

// Local pages: /nashik and /pune. Only real facts (his projects, events and services); no invented clients.
export type City = {
  slug: "nashik" | "pune"; name: string; other: { slug: string; name: string };
  title: string; description: string; h1: string; lede: string;
  who: string[]; build: { icon: string; name: string; text: string }[];
  proof: string[]; faq: { q: string; a: string }[];
};
export const cities: City[] = [
  {
    slug: "nashik", name: "Nashik", other: { slug: "pune", name: "Pune" },
    title: "AI, software and business solution architect in Nashik",
    description: "Sarvesh Gadkari works from Nashik: a startup founder and business solution architect who designs and builds websites, apps, AI agents and WhatsApp automation for Nashik businesses. Free first consultation.",
    h1: "AI, software and business solution architecture for Nashik businesses",
    lede: "I work from Nashik. Before building anything, I study how your business really runs, find where time, money and customers are lost, and design the right solution. Then I build it with my team at Mulsetu: a website, an app, an AI agent, WhatsApp automation or custom software. The first consultation is free and takes 20 minutes.",
    who: ["Agri and agri-processing businesses", "Manufacturers and MIDC units", "Clinics and hospitals", "Schools, colleges and coaching classes", "Shops, distributors and traders", "Hotels, travel and tourism", "Local startups and first-time founders"],
    build: [
      { icon: "🌾", name: "Agri and dairy software", text: "Marketplaces, bidding platforms and farm-to-market systems. Mulsetu started as an agritech bidding marketplace for farmers and traders, and I built Dairy OS, which runs a dairy from collection to reporting." },
      { icon: "🏭", name: "Custom software and ERP", text: "Replace spreadsheets and paper registers with software built around how your factory, shop or institute really works." },
      { icon: "💬", name: "WhatsApp automation", text: "Instant replies to enquiries, lead qualification, reminders and follow-ups, so no customer waits hours for an answer." },
      { icon: "📞", name: "AI voice and calling agents", text: "An agent that answers calls after hours, books appointments and qualifies leads for clinics, classes and service businesses." },
      { icon: "🌐", name: "Websites and mobile apps", text: "A fast website with enquiry forms, WhatsApp and booking, and iOS and Android apps with the admin panel behind them." },
      { icon: "🧭", name: "Solution architecture", text: "A process map of your business, ranked quick wins, a blueprint, a roadmap and a fixed quote, before a single line of code." },
    ],
    proof: ["Mulsetu Agrotech: agritech bidding marketplace for farmers and traders", "Dairy OS: digitises a whole dairy operation", "Precision agriculture AI: soil sensors and ML for crops and pests (patent filed)", "Educational ERP: admissions to academics for institutes", "Growwmatics: AI that keeps local businesses active on Google and answers their leads on WhatsApp, 24/7"],
    faq: [
      { q: "Do you work with businesses in Nashik in person?", a: "I live and work in Nashik, and I also work in Pune and remotely with clients worldwide. Most of the work runs smoothly over video calls and WhatsApp. Tell me what you need on the free consultation and we decide how to meet." },
      { q: "I run a small business in Nashik. Is this too big for me?", a: "No. The first step is a free 20-minute consultation where I look at how you work today and say honestly what is worth automating. Sometimes the answer is a small first version, or smarter use of tools you already have." },
      { q: "How much will it cost?", a: "It depends on the scope, so there is no one price. After the free consultation you get a written plan, a timeline and a fixed quote." },
    ],
  },
  {
    slug: "pune", name: "Pune", other: { slug: "nashik", name: "Nashik" },
    title: "Startup founder, AI product builder and solution architect in Pune",
    description: "Sarvesh Gadkari works in Pune: a startup founder, AI product builder and business solution architect. MVPs, AI agents, apps, automation and startup mentoring for Pune businesses and founders. Free first consultation.",
    h1: "Startup founder, AI product builder and solution architect in Pune",
    lede: "I work in Pune and Nashik. I study how your business really runs, design the right solution, and build it: MVPs, AI agents, apps, WhatsApp automation and custom software. I also mentor students and early-stage founders. The first consultation is free and takes 20 minutes.",
    who: ["Early-stage startups and first-time founders", "IT and services companies", "Manufacturers and engineering firms", "Education and training institutes", "Clinics, agencies and professional services", "Students building real products", "Incubators, colleges and communities"],
    build: [
      { icon: "🚀", name: "MVPs and SaaS", text: "From idea to a launch-ready web or mobile product in about 4 weeks, with login, payments and an admin panel." },
      { icon: "🤖", name: "AI agents and chatbots", text: "Agents that research, follow up, write and report for you, around the clock." },
      { icon: "📞", name: "AI voice and calling agents", text: "Answer calls after hours, book appointments and qualify leads in natural speech." },
      { icon: "💬", name: "WhatsApp automation", text: "Instant replies, lead qualification and reminders, handed to your CRM or team." },
      { icon: "🧭", name: "Solution architecture", text: "I map how your business works, find what to fix, and give you a blueprint, roadmap and fixed quote." },
      { icon: "🎓", name: "Startup mentoring", text: "I mentor students and early-stage founders on building real products with AI. Students can register on the Students page." },
    ],
    proof: ["TrackMyStartup: as CTO I took it from zero to production in under 3 months; it reached 500+ startups and 100+ investors in 30+ countries", "Growwmatics: AI for local businesses, where I am CTO now", "Guest speaker at PCCOE Pune, IT Department", "Speaker at IEEE Pune Section Congress 2026", "Presented Growwmatics at Global Maratha Business Expo 2026, Pune", "Student of the Year and Innovation Excellence Award, PCCOE Pune"],
    faq: [
      { q: "Do you mentor startup founders and students in Pune?", a: "Yes. I mentor students and early-stage founders on building real products and startups with AI, and I have spoken at PCCOE Pune and the IEEE Pune Section Congress. Students can register on the Students page. I decide personally who I mentor after reading their details." },
      { q: "Can you build an MVP for my Pune startup?", a: "Yes. A launch-ready MVP web or mobile app typically takes about 4 weeks after the scope is agreed. Start with the free 20-minute consultation and you get a written plan and a fixed quote." },
      { q: "Do you work in Pune in person or remotely?", a: "I work from Pune and Nashik, and remotely with clients worldwide, with overlap in your time zone. Most work runs over video calls and WhatsApp." },
    ],
  },
];

export const skills = [
  "React", "Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Python", "Django", "Flask",
  "OpenAI and Claude APIs", "AI agents", "Voice agents", "Data pipelines", "Razorpay", "PayPal", "Vercel", "CI/CD",
];

// Text the AI assistant uses as its only source of truth.
export function knowledge(): string {
  const ups = [...updates].sort((x, y) => (y.date ?? "").localeCompare(x.date ?? ""))
    .map(u => `- ${u.date ? u.date + " " : ""}[${u.tag}] ${u.title}: ${u.text}${u.link ? ` (${u.link.label}: ${u.link.url})` : ""}${u.video ? ` (Video: ${u.video})` : ""}`).join("\n");
  const cs = caseStudies.map(c =>
    `## ${c.client} (${c.where}) — role: ${c.role}\n${c.title}\nProblem: ${c.problem}\nBuilt: ${c.built.join("; ")}\nResults: ${c.results.map(r => `${r.value} ${r.label}`).join(", ")}\nStack: ${c.stack.join(", ")}\nLinks: ${c.shots.map(s => s.url).join(", ")}`).join("\n\n");
  const w = work.map(x => `- ${x.name}${x.note ? ` (${x.note})` : ""}: ${x.what}${x.url ? ` ${x.url}` : ""}`).join("\n");
  const p = packages.map(x => `- ${x.name}, ${x.price}: ${x.points.join("; ")}`).join("\n");
  return `# ${person.name}
${person.role}. Works from ${person.base}, and remotely with clients worldwide (IST, UTC+5:30). Contracts through ${person.company}.
${person.sub}
Headline: ${person.headline}
Promise: ${person.promise}
By the numbers: ${proof.map(x => `${x.value}${x.suffix} ${x.label}`).join("; ")}.

# Trusted by (companies shown on the site)
${clients.map(c => `- ${c.name} (${c.where}): ${c.what}${c.url ? ` ${c.url}` : ""}`).join("\n")}

# Pages on this website (point visitors to them when useful)
- Home: intro video, journey, case studies, work, services and contact.
- Updates (${person.web}/updates): the journey in photos and videos: events, talks, awards, mentoring and the startup journey, with filters.
- Students (${person.web}/students): students Sarvesh mentors on building real products with AI. A student can register there with name, designation, project and status; only name, designation, project and status are shown publicly, phone and email stay private.
- Mail Sender (${person.web}/mail-sender): free Mac and Windows app download with install guides (see PRODUCTS).
- Nashik (${person.web}/nashik) and Pune (${person.web}/pune): what he builds for businesses and founders in each city. He works from Nashik and Pune, and remotely worldwide.
- Resume (${person.web}/resume): his CV as a PDF.
- The AI chat and live voice call (this assistant), and a free first consultation booking.

# Case studies
${cs}

# Other work
${w}

# Packages (no prices are published; the first consultation is free (20 minutes), and every project gets a fixed quote after it. If asked about cost, say it depends on scope and invite them to book a call or message on WhatsApp)
${p}

# Other ways to work with Sarvesh
- Hire Sarvesh: open to senior roles (CTO, fractional CTO, Head of Engineering, senior AI / full-stack engineer), remote or on-site.
- Hire developers: one dedicated developer or a small team from Mulsetu that works as the client's in-house tech team, managed by Sarvesh.
- Solution architecture and consulting: I study the business owner's whole process end to end, find where time, money and customers are lost, and design the right solution (apps, AI agents, automation, integrations), then give a roadmap and fixed quote. Also tech and AI strategy, architecture and code reviews, choosing a stack, rescuing struggling products, fractional CTO advice.

# Solution architecture and consulting (a major part of what Sarvesh does)
${architecture.lede}
How it works:
${architecture.steps.map(x => `${x.n} ${x.title}: ${x.text}`).join("\n")}
You get: ${architecture.gets.join("; ")}.
Best for: ${architecture.for}
It starts with the free first consultation (20 minutes).

# Frequently asked questions (shown on the home page)
${faq.map(f => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

# How a project runs
${process.map(x => `${x.step}: ${x.text}`).join("\n")}

# Timeline
${timeline.map(t => `${t.when}: ${t.role}, ${t.org}. ${t.story}`).join("\n")}

# Services (what I can build)
${offers.map(o => `- ${o.name}: ${o.problem} ${o.fix}`).join("\n")}

# Skills
${skills.join(", ")}

# Honours
${honours.join("; ")}${updates.length ? `\n\n# Updates (events, talks, awards, mentoring, startup journey; newest first)\n${ups}` : ""}
Teaching: ${workshop.title} (${workshop.url})

# Contact
Email ${person.email}, WhatsApp/phone ${person.phone}, LinkedIn ${person.linkedin}, portfolio website ${person.web}, digital contact card ${person.card}${person.booking ? `, book a call: ${person.booking}` : ""}`;
}
