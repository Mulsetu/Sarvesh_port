import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

// Everyone may read the public pages, including search engines and AI assistants (so they can find and cite
// this portfolio). The API is private. Naming the AI crawlers is a clear "yes, you are welcome".
const AI = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
