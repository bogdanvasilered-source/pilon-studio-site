import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { BookingButton } from "@/components/booking-button";
import { CtaBand } from "@/components/cta-band";
import { Emphasis } from "@/components/emphasis";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PhoneFrame } from "@/components/phone-frame";
import { PriceCalculator } from "@/components/price-calculator";
import { ProcessSteps } from "@/components/process-steps";
import { ServiceVisual } from "@/components/service-visual";
import { BeforeAfter, RealResults, SocialJourney, socialCopy } from "@/components/social-journey";
import { StatBand } from "@/components/stat-band";
import { WorkCard } from "@/components/work-card";
import { absoluteUrl, site } from "@/config/site";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { clipOptions, formatLei, socialPrice } from "@/content/ro/social";
import { areaServed, breadcrumbJsonLd, faqJsonLd, offersJsonLd, pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary; slug: string };

export function serviceMetadata({ locale, content, slug }: Props): Metadata {
  const service = content.services.getService(slug);
  if (!service) return {};
  const t = content.ui.pages.service;
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: localizePath(`/servicii/${slug}`, locale),
    locale,
    // Clips are sold on the picture too: the share image is a real Gofman Estate listing.
    ...(slug === "social-media" && {
      ...(locale === "ro" && { image: { url: "/og/social-media.jpg", alt: t.socialImageAlt } }),
    }),
    // Tours are sold on the picture, so their page shares the real 360° demo.
    ...(slug === "tururi-virtuale-360" && {
      image: { url: "/og/tur-interactiv.jpg", alt: t.toursImageAlt },
    }),
  });
}

// One service, shared by "/servicii/<slug>" and "/en/services/<slug>". The clips page
// ("social-media") adds a phone in the hero, the journey, before/after, results and the calculator.
export function ServiceView({ locale, content, slug }: Props) {
  const { clients, home, projects: work, services, ui } = content;
  const service = services.getService(slug);
  if (!service) notFound();

  const t = ui.pages.service;
  const servicesPath = localizePath("/servicii", locale);
  const path = `${servicesPath}/${service.slug}`;
  const related = work.projects.filter((p) => p.service === service.name || (slug === "dezvoltare-web" && p.slug === "easy2exam"));
  const social = slug === "social-media";
  // The phone in the hero: a real clip, only from a client who agreed to be shown.
  const { hero } = socialCopy(locale);
  const heroClip = social ? home.clips.items.find((c) => c.id === hero.clip && clients.mayShowMedia(c.client)) : undefined;

  const intro = (
    <>
      <nav aria-label={ui.common.breadcrumb} className="text-small text-ink-3">
        <Link href={servicesPath} className="link-quiet inline-flex min-h-11 min-w-11 items-center hover:text-ink">
          {ui.chrome.footerServices}
        </Link>
        <span aria-hidden> / </span>
        <span aria-current="page" className="text-ink-2">
          {service.name}
        </span>
      </nav>
      <h1 id="service-title" className="mt-4 max-w-[16ch] text-hero">
        <Emphasis text={service.headline} />
      </h1>
      <p className="mt-8 max-w-[56ch] text-lead text-ink-2">{service.valueProposition}</p>
      <div className="mt-10">
        <BookingButton locale={locale} />
      </div>
    </>
  );

  // The prices shown on the page, in lei, also as structured data. Romanian site only: the English
  // pages quote other prices in another currency.
  const offers =
    locale !== "ro"
      ? []
      : offersJsonLd([
          ...(service.pricing?.groups.flatMap((g) =>
            g.tiers.map((t) => ({ name: g.tiers.length > 1 ? `${g.title}, ${t.label}` : g.title, price: t.price })),
          ) ?? []),
          ...(service.slug === "social-media"
            ? clipOptions.map((n) => ({ name: `${n} de clipuri pe lună`, price: `${formatLei(socialPrice(n))} lei`, monthly: true }))
            : []),
        ]);

  return (
    <>
      {heroClip ? (
        <section aria-labelledby="service-title" className="page-top container-site grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="min-w-0 lg:col-span-8">{intro}</div>
          <figure className="hero-rise w-[64%] max-w-[272px] lg:col-span-3 lg:col-start-10 lg:w-auto lg:max-w-none">
            <PhoneFrame clip={heroClip.id} alt={heroClip.alt} priority locale={locale} />
            <figcaption className="mt-5 text-caption text-ink-3">{hero.caption}</figcaption>
          </figure>
        </section>
      ) : (
        <section aria-labelledby="service-title" className="page-top container-site">
          {intro}
          <div className="hero-rise mt-16 md:mt-24">
            <ServiceVisual slug={service.slug} locale={locale} />
          </div>
        </section>
      )}

      <section aria-labelledby="probleme-title" className="section container-site">
        <div className="grid-12 gap-y-10">
          <h2 id="probleme-title" className="reveal-shutter text-display md:col-span-5">
            {t.problemsTitle}
          </h2>
          <ul className="divide-y divide-line border-y border-line md:col-span-7">
            {service.problems.map((p) => (
              <li key={p} className="py-6 text-lead text-ink-2">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {social && (
        <>
          <SocialJourney locale={locale} />
          <BeforeAfter locale={locale} />
          {/* Two bands, two periods: the first week of one account, then the last 28 days of the
              accounts on the home page. They are never added together. */}
          <RealResults locale={locale} />
          <StatBand
            id="saptamana"
            title={home.results.title}
            intro={home.results.intro}
            note={home.results.note}
            figures={home.results.figures.map((f) => ({
              value: f.value,
              label: f.label,
              who: clients.clientLabel(f.client),
              meta: [`${f.period} · ${f.source}`, home.results.readOn],
            }))}
          />
        </>
      )}

      <section aria-labelledby="livrabile-title" className="section container-site">
        <div className="grid-12 gap-y-10">
          <h2 id="livrabile-title" className="reveal-shutter text-display md:col-span-5">
            {t.deliverablesTitle}
          </h2>
          <div className="min-w-0 md:col-span-7">
            {/* Not a sequence, so no numbers: title and one sentence on a hairline. */}
            <ul className="border-b border-line">
              {service.deliverables.map((d) => (
                <li key={d.title} className="border-t border-line py-7">
                  <h3 className="text-heading">{d.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-ink-2">{d.detail}</p>
                </li>
              ))}
            </ul>

            {service.limits && (
              <aside aria-labelledby="limite-title" className="mt-10 rounded-[var(--radius-frame)] bg-surface p-7 ring-1 ring-line md:p-9">
                <h3 id="limite-title" className="text-heading">
                  {service.limits.title}
                </h3>
                <p className="mt-3 max-w-[64ch] text-ink-2">{service.limits.body}</p>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Lei on the Romanian site, US dollars (with the launch offer) on the English one. */}
      {social && (
        <section id="calculator" aria-labelledby="calculator-title" className="section container-site scroll-mt-24">
          <h2 id="calculator-title" className="reveal-shutter max-w-[20ch] text-display">
            {t.calculatorTitle}
          </h2>
          <div className="mt-14">
            <PriceCalculator locale={locale} />
          </div>
        </section>
      )}

      {service.pricing && (
        <section aria-labelledby="preturi-title" className="section container-site">
          <h2 id="preturi-title" className="reveal-shutter max-w-[20ch] text-display">
            {service.pricing.title}.
          </h2>
          <div className="mt-14 border-b border-line">
            {service.pricing.groups.map((g) => (
              <div key={g.title} className="grid-12 gap-y-6 border-t border-line py-10">
                <div className="md:col-span-5">
                  <h3 className="text-subhead">{g.title}</h3>
                  <p className="mt-3 max-w-[40ch] text-ink-2">{g.detail}</p>
                </div>
                <dl className="divide-y divide-line md:col-span-7">
                  {g.tiers.map((tier) => (
                    <div key={tier.label} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5 first:pt-0 last:pb-0">
                      <dt className="text-lead text-ink-2">{tier.label}</dt>
                      <dd className="flex flex-wrap items-baseline gap-x-3">
                        <span className="text-figure-sm">{tier.price}</span>
                        <span className="text-small text-ink-3">{t.perTour}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <ul className="mt-8 flex flex-col gap-3 text-ink-2">
            {service.pricing.notes.map((n) => (
              <li key={n} className="flex gap-3">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                <span className="max-w-[70ch]">{n}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ProcessSteps
        title={ui.common.processTitle}
        stepLabel={ui.common.step}
        steps={service.process.map((s) => ({ title: s.title, body: s.detail }))}
      />

      {related.length > 0 && (
        <section aria-labelledby="exemple-title" className="section container-site">
          <h2 id="exemple-title" className="reveal-shutter max-w-[20ch] text-display">
            {related.every((p) => p.kind === "Demo") ? t.demosTitle : t.fromPortfolio}
          </h2>
          <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug} className="reveal-rise">
                <WorkCard
                  href={localizePath(`/portofoliu/${p.slug}`, locale)}
                  image={p.image}
                  label={work.projectMeta(p)}
                  title={p.title}
                  summary={p.summary}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="faq-title" className="section container-site">
        <div className="grid-12 gap-y-10">
          <h2 id="faq-title" className="reveal-shutter text-display md:col-span-5">
            {ui.common.faqTitle}
          </h2>
          <div className="min-w-0 md:col-span-7">
            <FaqList items={service.faq} />
          </div>
        </div>
      </section>

      <CtaBand title={service.cta.title} body={service.cta.body} locale={locale} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.metaDescription,
            serviceType: service.name,
            areaServed: areaServed(locale),
            url: absoluteUrl(path, locale),
            provider: { "@type": "ProfessionalService", name: site.name, "@id": `${absoluteUrl("/", locale)}#studio` },
            ...(offers.length > 0 && { offers }),
          },
          faqJsonLd(service.faq),
          breadcrumbJsonLd([
            { name: ui.common.home, path: localizePath("/", locale) },
            { name: ui.chrome.footerServices, path: servicesPath },
            { name: service.name, path },
          ], locale),
        ]}
      />
    </>
  );
}
