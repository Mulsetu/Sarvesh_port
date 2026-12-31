import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { updates } from "@/content/profile";

// The latest dated update is when the site's content last really changed.
const latest = updates.map(u => u.date).filter(Boolean).sort().pop();
const lastModified = latest ? new Date(latest.length === 7 ? `${latest}-01` : latest) : new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/nashik`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/pune`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/updates`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/students`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE}/mail-sender`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
