// The single source for the studio's identity and contact details.
// If the name ever changes, also regenerate src/app/opengraph-image.png (the name is drawn in it).

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
// The English site has its own domain. Locally and on previews it can be overridden; the default
// is the real address, because English pages are only ever served there.
const siteUrlEn = (process.env.NEXT_PUBLIC_SITE_URL_EN ?? "https://pilonstudio.com").replace(/\/$/, "");

// Opens WhatsApp with a ready-made first message the visitor only has to send.
const whatsappLink = (text: string) => `https://wa.me/40732163942?text=${encodeURIComponent(text)}`;

export const site = {
  name: "Pilon Studio",
  url: siteUrl,
  urlEn: siteUrlEn,
  // The English site (pilonstudio.com) is paused until after New Year (decided 14 Dec 2026): in
  // production pilonstudio.com sends every visitor to the same page on pilonstudio.ro, and the
  // Romanian pages neither link to it nor name it to search engines. `next dev` keeps it working
  // (en.localhost:3000). To bring it back, set NEXT_PUBLIC_ENABLE_EN_SITE=true in Cloudflare.
  enSite: process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_ENABLE_EN_SITE === "true",
  // Search engines index the site only when this is explicitly enabled for production.
  indexable: process.env.SITE_INDEXABLE === "true",
  locale: "ro_RO",
  description:
    "Studio digital condus de fondator: clipuri verticale din anunțuri pentru agenții imobiliare și afaceri locale, website-uri moderne, automatizări AI și tururi virtuale 360°. Lucrăm de la distanță cu clienți din toată România.",
  descriptionEn:
    "A founder-led digital studio: short vertical videos made from listings for real-estate agencies and local businesses, modern websites, AI automation and 360° virtual tours.",
  founder: {
    name: "Vasile Bogdan Mihai",
    shortName: "Bogdan",
    email: "bogdan@pilonstudio.ro",
  },
  contact: {
    email: "contact@pilonstudio.ro",
    // Security reports (/.well-known/security.txt, SECURITY.md).
    securityEmail: "admin@pilonstudio.ro",
    phoneDisplay: "0732 163 942",
    phoneE164: "+40732163942",
    whatsapp: whatsappLink("Bună ziua! Am văzut site-ul Pilon Studio și aș vrea să aflu mai multe despre serviciile voastre."),
  },
  // The studio's own public profiles, named to search engines as the same entity (schema.org sameAs).
  // Only accounts that belong to Pilon Studio; client accounts and the founder's products stay out.
  profiles: [
    "https://www.instagram.com/pilonstudio.ro/",
    "https://www.tiktok.com/@pilonstudio.ro",
    "https://www.linkedin.com/company/pilonstudio/",
  ],
  // When the content of the site last changed in a way worth telling search engines (sitemap
  // lastmod). Update it with any edit to the copy, prices or results.
  contentUpdated: "2026-12-15",
  // Public Calendly link for the free consultation (calendly.com/<user>/<event>).
  // While null, every "Programează" button goes to the contact page instead.
  bookingUrl: "https://calendly.com/bogdanvasilered-udxz/consultanta-ai" as string | null,
  // The "Personalizează-ți clipurile" page is still being built. Its links and its sitemap entry show
  // only where NEXT_PUBLIC_ENABLE_CUSTOMIZE=true (locally, in .env.local). Remove the flag when the
  // page is published.
  customizeEnabled: process.env.NEXT_PUBLIC_ENABLE_CUSTOMIZE === "true",
} as const;

export const nav = [
  { href: "/servicii", label: "Servicii" },
  { href: "/servicii/social-media", label: "Clipuri" },
  { href: "/portofoliu", label: "Portofoliu" },
  { href: "/despre", label: "Despre" },
  { href: "/contact", label: "Contact" },
] as const;

/** Full address of a page on the domain of its language. `path` is the public path there. */
export function absoluteUrl(path = "/", locale: "ro" | "en" = "ro") {
  return `${locale === "en" ? site.urlEn : site.url}${path === "/" ? "" : path}`;
}
