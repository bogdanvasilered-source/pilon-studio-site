import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame } from "@/components/browser-frame";
import { ExternalTextLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { TourEmbed } from "@/components/tour-embed";
import { WorkCard } from "@/components/work-card";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary; slug: string };

export function projectMetadata({ locale, content, slug }: Props): Metadata {
  const project = content.projects.getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.kind === "Demo" ? content.ui.pages.project.demoTitle(project.title) : project.title,
    description: project.summary,
    path: localizePath(`/portofoliu/${slug}`, locale),
    locale,
    image: { url: `/og/${slug}.jpg`, alt: project.image.alt },
  });
}

// One project, shared by "/portofoliu/<slug>" and "/en/portfolio/<slug>": what it is, the tour or
// the picture, the story, what was built, then three other projects.
export function ProjectView({ locale, content, slug }: Props) {
  const { projects: work, ui } = content;
  const project = work.getProject(slug);
  if (!project) notFound();

  const t = ui.pages.project;
  const portfolioPath = localizePath("/portofoliu", locale);
  const demo = project.kind === "Demo";
  const others = work.projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <article aria-labelledby="project-title">
        <header className="page-top container-site">
          <nav aria-label={ui.common.breadcrumb} className="text-small text-ink-3">
            <Link href={portfolioPath} className="link-quiet inline-flex min-h-11 min-w-11 items-center hover:text-ink">
              {ui.pages.portfolio.metaTitle}
            </Link>
            <span aria-hidden> / </span>
            <span aria-current="page" className="text-ink-2">
              {project.title}
            </span>
          </nav>
          {/* Says what this is before the title: service, own product or demo, and for tours how it was made. */}
          <p className="mt-4 text-small text-ink-2">{work.projectMeta(project)}</p>
          <h1 id="project-title" className="mt-3 max-w-[18ch] text-hero">
            {project.title}
          </h1>
          <p className="mt-8 max-w-[56ch] text-lead text-ink-2">{project.summary}</p>

          <figure className="hero-rise mt-16 md:mt-24">
            <BrowserFrame featured label={project.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "")}>
              {project.embeddable ? (
                <TourEmbed project={project} priority locale={locale} />
              ) : (
                <div className="relative aspect-[1200/630]">
                  <Image src={project.image.src} alt={project.image.alt} fill priority sizes="(min-width: 1216px) 1152px, 100vw" className="media-grade object-cover" />
                </div>
              )}
            </BrowserFrame>
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-small text-ink-2">
              <span className="max-w-[60ch]">
                {demo ? t.demoCaption : t.ownCaption}
                {project.tour?.source === "fotografii" && t.photoCaption(project.tour.price)}
              </span>
              <ExternalTextLink href={project.url} locale={locale}>
                {demo ? t.openTour : t.openSite}
              </ExternalTextLink>
            </figcaption>
          </figure>
        </header>

        <section aria-labelledby="despre-proiect-title" className="section container-site">
          <div className="grid-12 gap-y-10">
            <h2 id="despre-proiect-title" className="reveal-shutter text-display md:col-span-5">
              {t.aboutTitle}
            </h2>
            <div className="flex max-w-[62ch] flex-col gap-5 text-lead text-ink-2 md:col-span-7">
              {project.body.map((para, i) => (
                <p key={para} className={i === 0 ? "text-ink" : undefined}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="include-title" className="section container-site">
          <div className="grid-12 gap-y-10">
            <h2 id="include-title" className="reveal-shutter text-display md:col-span-5">
              {t.includes}
            </h2>
            {/* Not a sequence, so no numbers: one line per thing built, on a hairline. */}
            <ul className="border-b border-line md:col-span-7">
              {project.built.map((b) => (
                <li key={b} className="border-t border-line py-6 text-lead">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>

      <section aria-labelledby="alte-proiecte-title" className="section container-site">
        <h2 id="alte-proiecte-title" className="reveal-shutter max-w-[20ch] text-display">
          {t.moreTitle}
        </h2>
        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {others.map((p) => (
            <li key={p.slug} className="reveal-rise">
              <WorkCard href={`${portfolioPath}/${p.slug}`} image={p.image} label={work.projectMeta(p)} title={p.title} summary={p.summary} />
            </li>
          ))}
        </ul>
      </section>

      <CtaBand locale={locale} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: ui.common.home, path: localizePath("/", locale) },
          { name: ui.pages.portfolio.metaTitle, path: portfolioPath },
          { name: project.title, path: `${portfolioPath}/${project.slug}` },
        ], locale)}
      />
    </>
  );
}
