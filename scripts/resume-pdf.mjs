// Saves the /resume page as public/Sarvesh-Gadkari-Resume.pdf (A4, links clickable).
// Run `npm run dev` first, then: npm run resume   (or: node scripts/resume-pdf.mjs http://localhost:3000)
import { chromium } from "playwright";
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const out = new URL("../public/Sarvesh-Gadkari-Resume.pdf", import.meta.url).pathname;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${base}/resume`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
await browser.close();
console.log("Saved", out);
