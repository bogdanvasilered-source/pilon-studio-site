import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion";
import { OrganizationJsonLd } from "@/components/organization-json-ld";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter, type FooterServices } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { services as enServices } from "@/content/en/services";
import { servicesIndex } from "@/content/ro/home";
import { services as roServices } from "@/content/ro/services";
import type { Locale } from "@/lib/i18n";

// The footer lists the services in the order of the index on the home page (clips first).
const inIndexOrder = (list: readonly { slug: string; name: string }[]) =>
  servicesIndex.order.flatMap((slug) => list.filter((s) => s.slug === slug).map(({ slug, name }) => ({ slug, name })));

const footerServices: FooterServices = {
  ro: inIndexOrder(roServices),
  en: inIndexOrder(enServices),
};

// Everything around a page, in one language: skip link, header, footer and the studio's
// structured data. Each language's layout passes its locale, so nothing here guesses it from
// the address. WhatsApp is offered on the Romanian site only (a Romanian number).
export function SiteChrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <>
      <SkipLink locale={locale} />
      <MotionProvider>
        <ScrollProgress />
        <SiteHeader locale={locale} />
        <main id="continut" lang={locale} className="flex-1">
          {children}
        </main>
        <SiteFooter services={footerServices} locale={locale} />
      </MotionProvider>
      {locale === "ro" && <WhatsAppButton />}
      <OrganizationJsonLd locale={locale} />
    </>
  );
}
