import { SiteChrome } from "@/components/site-chrome";

// The Romanian site: every page in this folder, served on pilonstudio.ro.
export default function RomanianLayout({ children }: LayoutProps<"/">) {
  return <SiteChrome locale="ro">{children}</SiteChrome>;
}
