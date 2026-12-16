import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { Emphasis } from "@/components/emphasis";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

export function portfolioMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.portfolio;
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: localizePath("/portofoliu", locale), locale });
}

// The portfolio list, shared by "/portofoliu" and "/en/portfolio": one project per row, picture
// beside the text, a hairline between rows. The line above each title says what it is (own
// product or demo).
export function PortfolioView({ locale, content }: Props) {
  const { projects: work, ui } = content;
  const t = ui.pages.portfolio;
  const base = localizePath("/portofoliu", locale);

  return (
    <>
      <section aria-labelledby="portofoliu-title" className="page-top container-site">
        <h1 id="portofoliu-title" className="max-w-[16ch] text-hero">
          <Emphasis text={t.title} />
        </h1>
        <p className="mt-8 max-w-[58ch] text-lead text-ink-2">{t.intro}</p>

        <ul className="mt-16 border-b border-line md:mt-24">
          {work.projects.map((p, i) => (
            <li key={p.slug} className="border-t border-line">
              <Link
                href={`${base}/${p.slug}`}
                className="group grid-12 gap-y-7 rounded-[var(--radius-frame)] py-10 transition-opacity duration-150 active:opacity-80 md:items-center md:py-14"
              >
                <div className="media-frame aspect-[16/10] md:col-span-6">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="media-grade object-cover object-left-top transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
                  />
                </div>
                <div className="min-w-0 md:col-span-5 md:col-start-8">
                  <p className="text-small text-ink-3">{work.projectMeta(p)}</p>
                  <h2 className="mt-3 text-subhead">{p.title}</h2>
                  <p className="mt-4 max-w-[46ch] text-ink-2">{p.summary}</p>
                  <p className="link-quiet-group mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-accent transition-colors duration-150 group-hover:text-[#5cb8ff]">
                    {t.open}
                    <ChevronRight aria-hidden className="size-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
