// Captures fresh screenshots of your live products for the case studies.
// Run once on your laptop:   npx playwright install chromium   then   npm run shots
// Re-run whenever a product's design changes.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const SHOTS = [
  { file: "trackmystartup", url: "https://trackmystartup.com/" },
  { file: "wsgci", url: "https://investor-tlb.vercel.app/" },
  { file: "tlbisbig", url: "https://www.tlbisbig.world/" },
  { file: "aviation", url: "https://aviation-site-gray.vercel.app/" },
  { file: "growwmatics", url: "https://growwmatics.com/" },
  // "Everything else I've shipped" cards
  { file: "projects/tagx", url: "https://tagx.mulsetu.com/" },
  { file: "projects/judgemylawyer", url: "https://www.judgemylawyer.com/" },
  { file: "projects/matsyasathi", url: "https://matsyasathi.ai/" },
  { file: "projects/turne", url: "https://www.turne.in/" },
  { file: "projects/vsarora", url: "https://www.vsarora.com/" },
  { file: "projects/hearing360", url: "https://hearingaidskolkata.com/" },
  { file: "projects/trustnet", url: "https://trustnetconsultancy.com/" },
  { file: "projects/maya", url: "https://maya-enterprise-jqqd.vercel.app/" },
  { file: "projects/anspl", url: "https://anspl-beryl.vercel.app/" },
  { file: "projects/tlbps", url: "https://www.tlbps.com/" },
];

mkdirSync("public/work/projects", { recursive: true });
const browser = await chromium.launch();
const only = process.argv.slice(2); // optional: npm run shots -- projects/anspl
for (const s of SHOTS) {
  if (only.length && !only.includes(s.file)) continue;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  try {
    await page.goto(s.url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => page.goto(s.url, { waitUntil: "load", timeout: 60000 }));
    await page.waitForTimeout(2500); // let animations and fonts settle
    await page.screenshot({ path: `public/work/${s.file}.jpg`, type: "jpeg", quality: 82 });
    console.log("✓", s.file);
  } catch (e) {
    console.log("✗", s.file, e.message.split("\n")[0]);
  }
  await page.close();
}
await browser.close();
console.log("\nDone. Check public/work/ — log in to a product first and screenshot its dashboard by hand if that shows your work better.");
