import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

// Downloaded at build time and served from our own domain: no request to Google at runtime.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Headlines and large figures. Variable, with the optical-size axis, roman and italic.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Clipuri, site-uri și automatizări pentru afaceri locale`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: site.name, locale: site.locale, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  colorScheme: "dark",
};

// One root layout for both sites. It prints lang="ro"; on the English site this runs before
// anything is painted and switches the document to lang="en", so screen readers and hyphenation
// use the right language. The English pages are served on their own domain (and, in development,
// on en.localhost or under /en). `suppressHydrationWarning` covers only that attribute.
const documentLanguage = `if(/(^|\\.)pilonstudio\\.com$|^en\\.localhost$/.test(location.hostname)||/^\\/en(\\/|$)/.test(location.pathname))document.documentElement.lang="en"`;

// The header, footer and everything else around a page come from the layout of each language:
// src/app/(ro)/layout.tsx and src/app/en/layout.tsx (see components/site-chrome.tsx).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{ __html: documentLanguage }} />
        {children}
      </body>
    </html>
  );
}
