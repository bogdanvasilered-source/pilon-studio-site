import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/config/site";
import { projects } from "@/content/ro/projects";
import { services } from "@/content/ro/services";
import { localizePath, type Locale } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";

// The pages of one site. Each domain lists only its own addresses; every entry names the same
// page on the other domain (hreflang), so the links between the two sitemaps are reciprocal.
export function sitemapFor(locale: Locale): MetadataRoute.Sitemap {
  const roPaths = [
    "/",
    "/servicii",
    ...services.map((s) => `/servicii/${s.slug}`),
    "/portofoliu",
    ...projects.map((p) => `/portofoliu/${p.slug}`),
    "/despre",
    "/contact",
    ...(locale === "ro" && site.customizeEnabled ? ["/personalizeaza"] : []),
    "/politica-confidentialitate",
    // Romanian only: the terms cite Romanian consumer law.
    ...(locale === "ro" ? ["/termeni"] : []),
  ];
  return roPaths.map((roPath) => {
    const path = localizePath(roPath, locale);
    const languages = languageAlternates(path, locale);
    return {
      url: absoluteUrl(path, locale),
      lastModified: site.contentUpdated,
      changeFrequency: "monthly",
      priority: roPath === "/" ? 1 : roPath.startsWith("/servicii") ? 0.8 : 0.6,
      ...(languages && { alternates: { languages } }),
    };
  });
}

// Previews and local builds are never indexed; production opts in with SITE_INDEXABLE=true.
export function robotsFor(locale: Locale): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml", locale),
  };
}
