import { dentalUrl } from "@/lib/dental-office";

export const dynamic = "force-static";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${dentalUrl()}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
