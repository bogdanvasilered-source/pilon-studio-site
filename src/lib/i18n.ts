// Two languages on two domains: Romanian on pilonstudio.ro, English on pilonstudio.com.
// Each domain serves its pages from the root: "/servicii" there, "/services" here. Inside the
// app the English pages live under src/app/en; next.config.ts rewrites the .com requests onto
// them, so "/en" never shows in an address. Used by client and server code: no content here.

export const locales = ["ro", "en"] as const;
export type Locale = (typeof locales)[number];

// Every page that exists in both languages, as [Romanian, English]. Nested pages
// (/servicii/<slug>, /portofoliu/<slug>) keep the same slug in both languages.
const pairs = [
  ["/servicii", "/services"],
  ["/portofoliu", "/portfolio"],
  ["/despre", "/about"],
  ["/contact", "/contact"],
  ["/politica-confidentialitate", "/privacy"],
] as const;

const within = (pathname: string, base: string) => pathname === base || pathname.startsWith(`${base}/`);

/** The same page in the other language, or null when it has no counterpart (e.g. /personalizeaza). */
export function translatePath(pathname: string, from: Locale): string | null {
  if (pathname === "/") return "/";
  const [a, b] = from === "ro" ? [0, 1] : [1, 0];
  for (const pair of pairs) {
    if (within(pathname, pair[a])) return pair[b] + pathname.slice(pair[a].length);
  }
  return null;
}

/** Romanian and English paths of one page, for hreflang; null when only one language exists. */
export function languagePaths(pathname: string, locale: Locale): Record<Locale, string> | null {
  const other = translatePath(pathname, locale);
  if (other === null) return null;
  return locale === "en" ? { ro: other, en: pathname } : { ro: pathname, en: other };
}

/** A Romanian path in the given language: "/servicii/x" -> "/services/x" for English. */
export function localizePath(roPath: string, locale: Locale): string {
  return locale === "ro" ? roPath : (translatePath(roPath, "ro") ?? "/");
}

/**
 * The address a visitor sees, from what `usePathname` returns. While an English page is
 * prerendered the router reports its internal path ("/en/services"); in the browser it reports
 * the real one ("/services"). Stripping the prefix gives the same value in both places.
 */
export function publicPath(pathname: string | null): string {
  if (!pathname) return "/";
  if (pathname === "/en") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}
