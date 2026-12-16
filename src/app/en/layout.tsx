import type { Metadata } from "next";
import { SiteChrome } from "@/components/site-chrome";
import { site } from "@/config/site";

// The English site, served on its own domain (next.config.ts rewrites its requests onto this
// folder). Relative addresses in metadata, such as share images, resolve against that domain.
export const metadata: Metadata = {
  metadataBase: new URL(site.urlEn),
  description: site.descriptionEn,
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
};

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <SiteChrome locale="en">{children}</SiteChrome>;
}
