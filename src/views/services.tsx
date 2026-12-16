import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Emphasis } from "@/components/emphasis";
import { ServiceIndex } from "@/components/service-index";
import { ServiceVisual } from "@/components/service-visual";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

export function servicesMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.services;
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: localizePath("/servicii", locale), locale });
}

// The list of services, shared by "/servicii" and "/en/services": the same numbered index as on
// the home page, in the same order, with the visual of the row under the pointer beside it.
export function ServicesView({ locale, content }: Props) {
  const { home, services, ui } = content;
  const t = ui.pages.services;
  const base = localizePath("/servicii", locale);
  const rows = home.servicesIndex.order.map((slug) => services.services.find((s) => s.slug === slug)!);

  return (
    <>
      <section aria-labelledby="servicii-title" className="page-top container-site">
        <h1 id="servicii-title" className="max-w-[16ch] text-hero">
          <Emphasis text={t.title} />
        </h1>
        <p className="mt-8 max-w-[56ch] text-lead text-ink-2">{t.intro}</p>
        <ServiceIndex
          headingLevel={2}
          rows={rows.map((s) => ({
            slug: s.slug,
            name: s.name,
            summary: s.summary,
            href: `${base}/${s.slug}`,
            linkLabel: ui.pages.home.learnMore(s.nameInSentence),
            extra: s.slug === "social-media" ? { href: `${base}/social-media#calculator`, label: ui.pages.home.priceLink } : undefined,
          }))}
          visuals={Object.fromEntries(rows.map((s) => [s.slug, <ServiceVisual key={s.slug} slug={s.slug} locale={locale} />]))}
        />
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
