import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Emphasis } from "@/components/emphasis";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, site } from "@/config/site";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

export function aboutMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.about;
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: localizePath("/despre", locale), locale });
}

// The about page, shared by "/despre" and "/en/about": the studio's story, who leads it
// and how it thinks. There is no founder photo yet, so none is shown.
export function AboutView({ locale, content }: Props) {
  const t = content.ui.pages.about;
  const [opening, ...rest] = t.body;

  return (
    <>
      <section aria-labelledby="despre-title" className="page-top container-site">
        <h1 id="despre-title" className="max-w-[16ch] text-hero">
          <Emphasis text={t.title} />
        </h1>
        <div className="grid-12 mt-12 gap-y-12 md:mt-20">
          <div className="max-w-[60ch] md:col-span-7">
            {/* The opening paragraph is set in the serif, as the lead of the story. */}
            <p className="font-display text-title leading-[1.3] tracking-[-0.012em] text-paper">{opening}</p>
            <div className="mt-8 flex flex-col gap-5 text-lead text-ink-2">
              {rest.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <aside aria-label={t.founder} className="self-start border-t border-line pt-6 md:col-span-4 md:col-start-9">
            <p className="text-small text-ink-3">{t.founder}</p>
            <p className="mt-2 text-subhead">{site.founder.name}</p>
            <ButtonLink href={localizePath("/contact", locale)} variant="text" className="mt-3">
              {t.writeDirect}
            </ButtonLink>
          </aside>
        </div>
      </section>

      <section aria-labelledby="principii-title" className="section container-site">
        <h2 id="principii-title" className="reveal-shutter max-w-[20ch] text-display">
          {t.principlesTitle}
        </h2>
        {/* Three principles, not three steps: no numbers. */}
        <dl className="mt-14 grid gap-x-8 md:grid-cols-3">
          {t.principles.map((p) => (
            <div key={p.title} className="border-t border-line py-8">
              <dt className="text-heading">{p.title}</dt>
              <dd className="mt-3 max-w-[40ch] text-ink-2">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CtaBand locale={locale} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.founder.name,
          url: absoluteUrl(localizePath("/despre", locale), locale),
          worksFor: { "@type": "ProfessionalService", name: site.name, "@id": `${absoluteUrl("/", locale)}#studio` },
        }}
      />
    </>
  );
}
