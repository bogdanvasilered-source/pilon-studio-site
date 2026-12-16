import type { Metadata } from "next";
import { BrowserFrame } from "@/components/browser-frame";
import { BookingButton } from "@/components/booking-button";
import { ButtonLink, ExternalTextLink } from "@/components/button-link";
import { ClipRoadmap } from "@/components/clip-roadmap";
import { CtaBand } from "@/components/cta-band";
import { Emphasis } from "@/components/emphasis";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PhoneFrame } from "@/components/phone-frame";
import { ProcessSteps } from "@/components/process-steps";
import { ServiceIndex } from "@/components/service-index";
import { ServiceVisual } from "@/components/service-visual";
import { StatBand } from "@/components/stat-band";
import { TourEmbed } from "@/components/tour-embed";
import { WorkCard } from "@/components/work-card";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

export function homeMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.home;
  return {
    ...pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: localizePath("/", locale), locale }),
    title: { absolute: t.absoluteTitle },
  };
}

// The home page, shared by "/" and "/en".
export function HomeView({ locale, content }: Props) {
  const { clients, home, projects: work, services, ui } = content;
  const t = ui.pages.home;
  const href = (roPath: string) => localizePath(roPath, locale);
  // The one demo built from real 360° panoramas leads; the others are photo walkthroughs.
  const featured = work.getProject("tur-interactiv")!;
  // Frames and video only from clients who agreed to be shown (content/ro/clients.ts).
  const clips = home.clips.items.filter((c) => clients.mayShowMedia(c.client));
  const roadmapClip = clips.find((c) => c.id === home.roadmap.clip);
  const serviceRows = home.servicesIndex.order.map((slug) => services.services.find((s) => s.slug === slug)!);

  return (
    <>
      <section aria-labelledby="hero-title" data-whatsapp-clear className="pt-8 md:pt-10">
        {/* Short on purpose: the clips have to be on screen without scrolling. */}
        <div className="container-site flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h1 id="hero-title" className="max-w-[24ch] text-display">
            <Emphasis text={home.hero.headline} />
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <BookingButton locale={locale} />
            <ButtonLink href="#rezultate" variant="text">
              {home.hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        {/* The product first: real clips, playing, each with its own figure. */}
        <div className="hero-rise mx-auto mt-7 w-full max-w-[76rem] md:mt-8 md:px-8">
          <ul aria-label={t.clipsRegion} className="snap-row">
            {clips.map((c) => (
              <li key={c.id}>
                <figure>
                  <PhoneFrame clip={c.id} alt={c.alt} sound priority locale={locale} />
                  <figcaption className="mt-5 wrap-anywhere">
                    <p className="text-caption text-ink-3">{clients.clientLabel(c.client)}</p>
                    {/* Room for two lines, so the figures of the four clips stay on one line. */}
                    <p className="mt-1 font-medium md:min-h-[3.4rem]">{c.title}</p>
                    <p className="mt-3 text-figure-sm">{c.views}</p>
                    <p className="mt-2 text-small text-ink-2">{home.clips.viewsLabel}</p>
                    <p className="mt-1 text-caption text-ink-3">{c.meta}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        <div className="container-site mt-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <div className="max-w-[64ch]">
            <p className="text-ink-2">{home.hero.subheadline}</p>
            <p className="mt-3 text-small text-ink-3">{home.clips.intro}</p>
          </div>
          <ButtonLink href={href("/servicii/social-media")} variant="text">
            {home.clips.link}
          </ButtonLink>
        </div>
      </section>

      <StatBand
        id="rezultate"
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

      {roadmapClip && <ClipRoadmap content={home.roadmap} clipAlt={roadmapClip.alt} locale={locale} />}

      <section aria-labelledby="proiecte-title" className="section container-site">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <h2 id="proiecte-title" className="reveal-shutter max-w-[18ch] text-display">
            <Emphasis text={home.cases.title} />
          </h2>
          <ButtonLink href={href("/portofoliu")} variant="text">
            {home.cases.all}
          </ButtonLink>
        </div>
        {/* The one thing on the page a visitor can walk through: the 360° demo, in its own frame. */}
        <figure className="reveal-rise mt-14">
          <BrowserFrame featured label={`${featured.title} · ${ui.common.kind.Demo}`}>
            <TourEmbed project={featured} locale={locale} />
          </BrowserFrame>
          <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 text-small text-ink-2">
            <span className="max-w-[60ch]">{home.cases.tourCaption}</span>
            <ExternalTextLink href={featured.url} locale={locale}>
              {t.openTour}
            </ExternalTextLink>
          </figcaption>
        </figure>
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {home.cases.items.map((c) => (
            <li key={c.href} className="reveal-rise">
              <WorkCard href={href(c.href)} image={c.image} label={c.label} title={c.title} summary={c.summary} />
            </li>
          ))}
        </ul>
      </section>

      <ProcessSteps title={ui.common.processTitle} stepLabel={ui.common.step} steps={home.steps} />

      <section aria-labelledby="de-ce-title" className="section container-site">
        <h2 id="de-ce-title" className="reveal-shutter max-w-[18ch] text-display">
          <Emphasis text={home.reasons.title} />
        </h2>
        <dl className="mt-14 grid gap-x-8 md:grid-cols-2">
          {home.reasons.items.map((r) => (
            <div key={r.title} className="border-t border-line py-8">
              <dt className="text-heading">{r.title}</dt>
              <dd className="mt-3 max-w-[46ch] text-ink-2">{r.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="faq-title" className="section container-site">
        <div className="grid-12 gap-y-10">
          <h2 id="faq-title" className="reveal-shutter text-display md:col-span-5">
            {ui.common.faqTitle}
          </h2>
          <div className="min-w-0 md:col-span-7">
            <FaqList items={home.homeFaq} />
          </div>
        </div>
      </section>

      <section id="servicii" aria-labelledby="servicii-title" className="section container-site scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <div>
            <h2 id="servicii-title" className="reveal-shutter max-w-[18ch] text-display">
              <Emphasis text={home.servicesIndex.title} />
            </h2>
            <p className="mt-5 max-w-[56ch] text-ink-2">{home.servicesIndex.intro}</p>
          </div>
          <ButtonLink href={href("/servicii")} variant="text" className="md:-mb-[0.6875rem]">
            {home.servicesIndex.all}
          </ButtonLink>
        </div>
        <ServiceIndex
          rows={serviceRows.map((s) => ({
            slug: s.slug,
            name: s.name,
            summary: s.summary,
            href: href(`/servicii/${s.slug}`),
            linkLabel: t.learnMore(s.nameInSentence),
            extra: s.slug === "social-media" ? { href: `${href("/servicii/social-media")}#calculator`, label: t.priceLink } : undefined,
          }))}
          visuals={Object.fromEntries(serviceRows.map((s) => [s.slug, <ServiceVisual key={s.slug} slug={s.slug} locale={locale} />]))}
        />
      </section>

      <CtaBand locale={locale} />
      <JsonLd data={faqJsonLd(home.homeFaq)} />
    </>
  );
}
