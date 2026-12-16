import { absoluteUrl, site } from "@/config/site";

// robots.txt of the English domain. Next only builds the robots file convention at the root of
// the app, which belongs to the Romanian site, so this one is a plain route that the .com rewrite
// reaches as /robots.txt.
export const dynamic = "force-static";

export function GET() {
  const body = site.indexable
    ? `User-Agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml", "en")}\n`
    : "User-Agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
