import type { Metadata } from "next";
import { absoluteUrl, site } from "@/config/site";
import { languagePaths, type Locale } from "@/lib/i18n";

const ogLocale: Record<Locale, string> = { ro: site.locale, en: "en_US" };

// The default share image carries the home page headline, one file per language.
const defaultImage: Record<Locale, { url: string; alt: string }> = {
  ro: { url: "/og/default.png", alt: `${site.name}: Clipuri, site-uri și automatizări pentru agenții imobiliare și afaceri locale.` },
  en: { url: "/og/default-en.png", alt: `${site.name}: Videos, websites and automation for real-estate agencies and local businesses.` },
};

/**
 * hreflang for a page that exists in both languages: each version lists both, itself included.
 * Romanian is for Romania; English is for the United States and, as x-default, everyone else. Null for pages in one language only.
 */
export function languageAlternates(path: string, locale: Locale) {
  if (!site.enSite) return null;
  const paths = languagePaths(path, locale);
  if (!paths) return null;
  return { "ro-RO": absoluteUrl(paths.ro, "ro"), "en-US": absoluteUrl(paths.en, "en"), "x-default": absoluteUrl(paths.en, "en") };
}

// A page's own openGraph replaces the root one, image included, so every page names its share
// image here. Without it, links sent on WhatsApp or Facebook show up with no picture.
export function pageMetadata({
  title,
  description,
  path,
  locale = "ro",
  image = defaultImage[locale],
}: {
  title: string;
  description: string;
  path: string;
  /** The page's language; the path decides which other-language version is linked. */
  locale?: Locale;
  /** 1200×630 file in public/og. */
  image?: { url: string; alt: string };
}): Metadata {
  const images = [{ url: image.url, width: 1200, height: 630, alt: image.alt }];
  const languages = languageAlternates(path, locale);
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path, locale), ...(languages && { languages }) },
    openGraph: {
      title: `${title} · ${site.name}`,
      description,
      url: absoluteUrl(path, locale),
      siteName: site.name,
      locale: ogLocale[locale],
      ...(languages && { alternateLocale: ogLocale[locale === "en" ? "ro" : "en"] }),
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images },
  };
}

export function organizationJsonLd(locale: Locale = "ro") {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${absoluteUrl("/", locale)}#studio`,
    name: site.name,
    url: absoluteUrl("/", locale),
    description: locale === "en" ? site.descriptionEn : site.description,
    email: site.contact.email,
    ...(locale === "ro" && { telephone: site.contact.phoneE164 }),
    areaServed: areaServed(locale),
    sameAs: site.profiles,
    founder: {
      "@type": "Person",
      name: site.founder.name,
      email: site.founder.email,
    },
    knowsLanguage: ["ro", "en"],
  };
}

/** Where the studio works: all of Romania (remote), or the United States for the English site. */
export function areaServed(locale: Locale = "ro") {
  return locale === "en"
    ? { "@type": "Country", name: "United States" }
    : { "@type": "Country", name: "România" };
}

/**
 * schema.org offers from the prices shown on a page, in lei. A price written "150–200 lei" becomes a
 * range; "400 lei" a single price. Monthly prices say so through the unit code (MON).
 */
export function offersJsonLd(items: { name: string; price: string; monthly?: boolean }[]) {
  return items.flatMap((item) => {
    const numbers = item.price.replace(/\./g, "").match(/\d+/g)?.map(Number) ?? [];
    if (numbers.length === 0) return [];
    const [min, max] = [numbers[0], numbers[numbers.length - 1]];
    const spec = {
      "@type": item.monthly ? "UnitPriceSpecification" : "PriceSpecification",
      priceCurrency: "RON",
      ...(min === max ? { price: min } : { minPrice: min, maxPrice: max }),
      ...(item.monthly && { unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } }),
    };
    return [{ "@type": "Offer", name: item.name, priceCurrency: "RON", ...(min === max && { price: min }), priceSpecification: spec }];
  });
}

export function breadcrumbJsonLd(items: { name: string; path: string }[], locale: Locale = "ro") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path, locale),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
