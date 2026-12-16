import Image from "next/image";
import { CompareSlider } from "@/components/compare-slider";
import { Emphasis } from "@/components/emphasis";
import { ProcessSteps } from "@/components/process-steps";
import { StatBand } from "@/components/stat-band";
import * as en from "@/content/en/social";
import { common as enCommon, compareSlider as enSlider } from "@/content/en/ui";
import { mayShowMedia } from "@/content/ro/clients";
import * as ro from "@/content/ro/social";
import { common as roCommon, compareSlider as roSlider } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

/** The copy of the clips page in the page's language. */
export const socialCopy = (locale: Locale) => (locale === "en" ? en : ro);

const chip = "rounded-full bg-black/55 px-3 py-1.5 text-caption text-white ring-1 ring-white/20 backdrop-blur-md";

// From the listing to the monthly report, as six plain steps under one picture: the listing photo
// with a frame of the clip made from it. Both belong to the same real Gofman Estate listing.
export function SocialJourney({ locale = "ro" }: { locale?: Locale }) {
  const { journey, socialImages } = socialCopy(locale);
  const { listing, clip } = socialImages;
  return (
    <ProcessSteps
      id="calatorie"
      title={journey.title}
      stepLabel={(locale === "en" ? enCommon : roCommon).step}
      steps={journey.chapters}
      lead={
        <figure className="mt-12 md:mt-16">
          {/* The phone hangs over the lower right corner of the photo, as on the home page;
              the caption sits beside the part of the phone that hangs below. */}
          <div className="relative">
            <div className="media-frame aspect-[16/9]">
              <Image src={listing.src} alt={listing.alt} fill sizes="(min-width: 1216px) 1152px, 100vw" className="media-grade object-cover" />
              <span className={`absolute top-3 left-3 z-[2] md:top-5 md:left-5 ${chip}`}>{listing.label}</span>
            </div>
            <div className="absolute right-3 -bottom-10 aspect-[9/16] w-[27%] max-w-[15rem] overflow-hidden rounded-[1.75rem] bg-surface p-1.5 shadow-frame ring-1 ring-line-strong md:right-8 md:-bottom-20">
              <div className="relative size-full overflow-hidden rounded-[1.375rem] bg-canvas after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-white/10 after:ring-inset">
                <Image src={clip.src} alt={clip.alt} fill sizes="(min-width: 768px) 240px, 27vw" className="object-cover" />
              </div>
            </div>
          </div>
          <figcaption className="mt-5 max-w-[60ch] pr-[31%] text-small text-ink-2 md:min-h-20 md:pr-0">{journey.caption}</figcaption>
        </figure>
      }
    />
  );
}

// Real listing photos, before and after our retouch, compared with a slider.
// A "before" photo still carries the agency's watermark, so a pair is shown only when that
// agency has `consent: true` in content/ro/clients.ts. With no pair left, the whole block
// (headline included) stays off the page; it comes back by itself when consent is given.
export function BeforeAfter({ locale = "ro" }: { locale?: Locale }) {
  const { beforeAfter } = socialCopy(locale);
  const pairs = beforeAfter.pairs.filter((pair) => mayShowMedia(pair.client));
  if (pairs.length === 0) return null;
  return (
    <section aria-labelledby="inainte-dupa-title" className="section container-site">
      <h2 id="inainte-dupa-title" className="reveal-shutter max-w-[20ch] text-display">
        <Emphasis text={beforeAfter.title} />
      </h2>
      <p className="mt-5 max-w-[56ch] text-ink-2">{beforeAfter.intro}</p>
      <div className="grid-12 mt-12 items-start gap-y-10 md:mt-16">
        {pairs.map((pair, i) => (
          <div key={pair.caption} className={i % 2 === 0 ? "md:col-span-7" : "md:col-span-5"}>
            <CompareSlider
              before={pair.before}
              after={pair.after}
              ratio={pair.ratio}
              caption={pair.caption}
              labels={locale === "en" ? enSlider : roSlider}
            />
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-[70ch] text-small text-ink-3">{beforeAfter.note}</p>
    </section>
  );
}

// One account's first week (3–9 November 2026), with period and source next to the figures.
// It is its own band: the figures of any other week are shown separately, never added to these.
export function RealResults({ locale = "ro" }: { locale?: Locale }) {
  const { results } = socialCopy(locale);
  return <StatBand id="prima-saptamana" title={results.title} intro={results.source} figures={results.figures} note={results.note} />;
}
