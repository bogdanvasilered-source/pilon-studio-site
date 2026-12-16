import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { TOUR_ORIGINS } from "./src/config/tours";

const isDev = process.env.NODE_ENV === "development";

// Third parties the site is allowed to talk to. Keep this list short and explicit. The tour hosts
// live in src/config/tours.ts, next to the portfolio entries that use them.
const TURNSTILE_ORIGIN = "https://challenges.cloudflare.com";

// The host of the English site, as a pattern for `has: host`. In development, en.localhost
// (any port) stands in for it, so both sites can be tried from one dev server.
// The English site is paused until after New Year (see `enSite` in src/config/site.ts).
const enSite = isDev || process.env.NEXT_PUBLIC_ENABLE_EN_SITE === "true";
// While it is paused, each English address goes to the same page in Romanian (temporary, 307).
const EN_TO_RO = [
  ["/services", "/servicii"],
  ["/portfolio", "/portofoliu"],
  ["/about", "/despre"],
  ["/contact", "/contact"],
  ["/privacy", "/politica-confidentialitate"],
];
const pausedEnRedirects = ["pilonstudio\\.com", "www\\.pilonstudio\\.com"].flatMap((host) => [
  ...EN_TO_RO.flatMap(([en, ro]) => [
    { source: en, has: [{ type: "host" as const, value: host }], destination: `https://pilonstudio.ro${ro}`, permanent: false },
    { source: `${en}/:path*`, has: [{ type: "host" as const, value: host }], destination: `https://pilonstudio.ro${ro}/:path*`, permanent: false },
  ]),
  { source: "/:path*", has: [{ type: "host" as const, value: host }], destination: "https://pilonstudio.ro/", permanent: false },
]);
const EN_HOST = isDev ? "en\\.localhost(?::\\d+)?" : "pilonstudio\\.com";

// Static-first CSP (no nonces): a nonce would force every page to render on request, which
// defeats static generation. Scripts are limited to our own origin plus Turnstile, and the
// experimental SRI option below adds integrity hashes to our script files.
// 'unsafe-inline' for scripts is only for `next dev` and `next start`. The App Router streams its
// page data in small inline scripts that a static page cannot nonce, so in production
// the build script generates a per-page hash list for custom-worker.js. Styles retain
// 'unsafe-inline' for next/image and Motion.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${TURNSTILE_ORIGIN}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${TURNSTILE_ORIGIN}`,
  `frame-src ${TURNSTILE_ORIGIN} ${TOUR_ORIGINS.join(" ")}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const tourAllowlist = TOUR_ORIGINS.map((o) => `"${o}"`).join(" ");
const permissionsPolicy = [
  "camera=()",
  "microphone=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "browsing-topics=()",
  // The 360° tours use motion sensors and fullscreen on phones.
  `accelerometer=(${tourAllowlist})`,
  `gyroscope=(${tourAllowlist})`,
  `fullscreen=(self ${tourAllowlist})`,
].join(", ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HSTS only once HTTPS on the final domain is verified: set ENABLE_HSTS=true in production.
  ...(process.env.ENABLE_HSTS === "true"
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }]
    : []),
];

// Cache Components is deliberately off: the Cloudflare Workers runtime does not run it
// reliably yet (Next.js warns about its setTimeout implementation and pages hang), and this
// site is fully static anyway, which plain static generation covers.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fixed at build time so every page stays fully static; each deploy refreshes it.
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    // Hosting is Cloudflare without the paid Images binding, so images are served as the
    // already-optimized WebP files in public/work (all under 250 KB, sized for the layout).
    unoptimized: true,
  },
  experimental: {
    sri: { algorithm: "sha256" },
  },
  turbopack: {
    // This folder is the project root, even when a parent folder has its own lockfile
    // or the command is started from another directory.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // One canonical address per site: www -> apex. English lives on pilonstudio.com only, so the
  // old pilonstudio.ro/en addresses move there for good, and /en never shows on the .com.
  async redirects() {
    // Web security is no longer offered (14 Dec 2026): its old page sends people to the services list.
    const retired = [
      { source: "/servicii/cybersecurity", destination: "/servicii", permanent: true },
      // Old bookmarks should reach the video service until a customization page exists.
      { source: "/personalizeaza", destination: "/servicii/social-media", permanent: false },
    ];
    if (!enSite) {
      return [
        ...retired,
        { source: "/:path*", has: [{ type: "host", value: "www.pilonstudio.ro" }], destination: "https://pilonstudio.ro/:path*", permanent: true },
        // Old pilonstudio.ro/en addresses: the Romanian home page while English is paused.
        { source: "/en", has: [{ type: "host", value: "pilonstudio.ro" }], destination: "https://pilonstudio.ro/", permanent: false },
        { source: "/en/:path*", has: [{ type: "host", value: "pilonstudio.ro" }], destination: "https://pilonstudio.ro/", permanent: false },
        ...pausedEnRedirects,
      ];
    }
    return [
      ...retired,
      { source: "/services/cybersecurity", has: [{ type: "host", value: EN_HOST }], destination: "/services", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "www.pilonstudio.ro" }], destination: "https://pilonstudio.ro/:path*", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "www.pilonstudio.com" }], destination: "https://pilonstudio.com/:path*", permanent: true },
      { source: "/en", has: [{ type: "host", value: "pilonstudio.ro" }], destination: "https://pilonstudio.com", permanent: true },
      { source: "/en/:path*", has: [{ type: "host", value: "pilonstudio.ro" }], destination: "https://pilonstudio.com/:path*", permanent: true },
      { source: "/en", has: [{ type: "host", value: EN_HOST }], destination: "/", permanent: true },
      { source: "/en/:path*", has: [{ type: "host", value: EN_HOST }], destination: "/:path*", permanent: true },
    ];
  },
  // On the English domain every page request is answered by the matching page under src/app/en
  // (including its own sitemap.xml and robots.txt). Files are left alone: Next's own, the public
  // folders and the icon.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", has: [{ type: "host", value: EN_HOST }], destination: "/en" },
        {
          source: "/:path((?!en/|en$|_next/|work/|og/|stiluri/|\\.well-known/|icon\\.svg|opengraph-image).*)",
          has: [{ type: "host", value: EN_HOST }],
          destination: "/en/:path",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (none are used yet; harmless otherwise).
initOpenNextCloudflareForDev();
