import { llmsTxt } from "@/lib/seo";

// A plain-text summary written for AI assistants, so they describe Sarvesh accurately.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
