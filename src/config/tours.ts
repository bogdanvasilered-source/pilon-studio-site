// Where the 360° demo tours are hosted: the one list behind the portfolio links and iframes and
// the security headers (CSP frame-src, Permissions-Policy). A host taken off here disappears from
// both at once, so a deleted or renamed demo project can never stay trusted by the site.
//
// They live on our own subdomains (*.demo.pilonstudio.ro, CNAME in Cloudflare to the Vercel
// projects in the personal scope), so nobody else can claim the names. To retire a demo: remove
// it here, then its DNS record and its domain in Vercel.
export const tourHosts = {
  turInteractiv: "https://tur-interactiv.demo.pilonstudio.ro",
  restaurant: "https://restaurant.demo.pilonstudio.ro",
  herastrau: "https://herastrau.demo.pilonstudio.ro",
  aviatorilor: "https://aviatorilor.demo.pilonstudio.ro",
} as const;

export const TOUR_ORIGINS: string[] = Object.values(tourHosts);
