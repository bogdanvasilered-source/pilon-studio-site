"use client";

import Image from "next/image";
import { AnimatePresence, m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CompareSlider } from "@/components/compare-slider";
import { Emphasis } from "@/components/emphasis";
import { PhoneFrame } from "@/components/phone-frame";
import { common as enCommon, compareSlider as enSlider } from "@/content/en/ui";
import type { roadmap as Roadmap } from "@/content/ro/home";
import { common as roCommon, compareSlider as roSlider } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

type Content = typeof Roadmap;
type Kind = Content["steps"][number]["kind"];

const WIDE = "(min-width: 768px)";
const subscribeWide = (onChange: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

const chip = "rounded-full bg-black/55 px-3 py-1.5 text-caption text-white ring-1 ring-white/20 backdrop-blur-md";
const caption = "mt-4 text-small text-ink-2";
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * How a clip is made, one step at a time. On wide screens the steps scroll on the left while one
 * stage on the right stays in place and changes picture with the step in the middle of the
 * screen; a rail fills as you go. On phones every step carries its own picture. The pictures
 * can be used, not only watched: the slider compares, the phone plays with sound.
 * `clipAlt` is the description of the clip shown at the editing step.
 */
export function ClipRoadmap({ content, clipAlt, locale = "ro" }: { content: Content; clipAlt: string; locale?: Locale }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const stepLabel = (locale === "en" ? enCommon : roCommon).step;

  // The step that crosses the middle of the screen is the current one.
  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>(":scope > li[data-step]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const step = Number((e.target as HTMLElement).dataset.step);
          if (e.isIntersecting && Number.isFinite(step)) setActive(step);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const visual = (kind: Kind) => <StepVisual kind={kind} content={content} clipAlt={clipAlt} locale={locale} animate={!reduce} />;

  return (
    <section id="traseu" aria-labelledby="traseu-title" className="section container-site scroll-mt-24">
      <h2 id="traseu-title" className="reveal-shutter max-w-[18ch] text-display">
        <Emphasis text={content.title} />
      </h2>
      <p className="mt-5 max-w-[56ch] text-ink-2">{content.intro}</p>

      <div className="grid-12 mt-12 md:mt-8">
        <ol ref={list} className="relative md:col-span-5">
          {/* The rail: a hairline behind, the accent line growing over it with the scroll. */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[1.0625rem] hidden w-px bg-line-strong md:block" />
          <m.span aria-hidden style={{ scaleY: fill }} className="absolute top-0 bottom-0 left-[1.0625rem] hidden w-px origin-top bg-accent md:block" />
          {content.steps.map((s, i) => {
            const on = !wide || i === active;
            return (
              <li
                key={s.kind}
                data-step={i}
                className={`relative flex flex-col justify-center border-t border-line py-10 transition-opacity duration-500 first:border-t-0 md:min-h-[66svh] md:border-t-0 md:py-0 md:pl-16 ${on ? "" : "md:opacity-35"}`}
              >
                <p
                  className={`font-display text-[1.75rem] leading-none tabular-nums lining-nums transition-colors duration-500 md:absolute md:top-1/2 md:left-0 md:flex md:size-[2.1875rem] md:-translate-y-1/2 md:items-center md:justify-center md:rounded-full md:bg-canvas md:text-[1rem] md:ring-1 ${
                    wide && i <= active ? "md:text-ink md:ring-accent" : "text-ink-3 md:ring-line-strong"
                  }`}
                >
                  <span className="sr-only">{stepLabel} </span>
                  <span className="md:hidden">{String(i + 1).padStart(2, "0")}</span>
                  <span className="hidden md:inline">{i + 1}</span>
                </p>
                <h3 className="mt-5 max-w-[18ch] text-title md:mt-0">{s.title}</h3>
                <p className="mt-3 max-w-[40ch] text-ink-2">{s.body}</p>
                {!wide && <div className="mt-8">{visual(s.kind)}</div>}
              </li>
            );
          })}
        </ol>

        {wide && (
          <div className="md:col-span-6 md:col-start-7">
            <div className="sticky top-20 flex h-[calc(100svh-6rem)] items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active}
                  className="w-full"
                  initial={reduce ? false : { opacity: 0, y: 28, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ duration: 0.45, ease }}
                >
                  {visual(content.steps[active].kind)}
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function StepVisual({ kind, content, clipAlt, locale, animate }: { kind: Kind; content: Content; clipAlt: string; locale: Locale; animate: boolean }) {
  // Small parts arrive one after another once the picture is in place.
  const pop = (i: number) =>
    animate
      ? { initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.4, ease, delay: 0.25 + i * 0.12 } }
      : {};

  switch (kind) {
    case "listing": {
      const { listing } = content;
      return (
        <figure>
          <div className="media-frame aspect-[16/10]">
            <Image src={listing.src} alt={listing.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="media-grade object-cover" />
            <span className={`absolute top-3 left-3 z-[2] ${chip}`}>{listing.label}</span>
            <ul className="absolute bottom-3 left-3 z-[2] flex flex-wrap gap-2">
              {listing.chips.map((c, i) => (
                <m.li key={c} {...pop(i)} className={chip}>
                  {c}
                </m.li>
              ))}
            </ul>
          </div>
        </figure>
      );
    }
    case "retouch": {
      const { retouch } = content;
      return (
        <div className="mx-auto w-full max-w-[21rem] md:max-w-[min(23rem,calc((100svh-12rem)*0.78))]">
          <CompareSlider before={retouch.before} after={retouch.after} ratio={retouch.ratio} caption={retouch.caption} labels={locale === "en" ? enSlider : roSlider} />
        </div>
      );
    }
    case "edit":
      return <PhoneFrame clip={content.clip} alt={clipAlt} sound locale={locale} className="mx-auto w-[min(68vw,17rem)] md:w-[min(18rem,calc((100svh-9rem)*0.5625))]" />;
    case "schedule": {
      const { schedule } = content;
      // Which days get a second clip in the sample week.
      const second = [0, 2, 4, 5];
      return (
        <figure>
          <div className="rounded-(--radius-frame) bg-surface p-5 ring-1 ring-line-strong md:p-7">
            <ul className="flex flex-wrap gap-2">
              {schedule.networks.map((n) => (
                <li key={n} className="rounded-full px-3 py-1.5 text-caption text-ink-2 ring-1 ring-line-strong">
                  {n}
                </li>
              ))}
            </ul>
            <div aria-hidden className="mt-6 grid grid-cols-7 gap-1.5 md:gap-2.5">
              {schedule.days.map((d, i) => (
                <div key={i} className="flex flex-col gap-1.5 md:gap-2.5">
                  <span className="text-center text-caption text-ink-3">{d}</span>
                  <m.span {...pop(i * 0.5)} className="aspect-[9/12] rounded-md bg-accent/80" />
                  {second.includes(i) ? (
                    <m.span {...pop(4 + i * 0.5)} className="aspect-[9/12] rounded-md bg-white/[0.14] ring-1 ring-line-strong" />
                  ) : (
                    <span className="aspect-[9/12] rounded-md ring-1 ring-line" />
                  )}
                </div>
              ))}
            </div>
          </div>
          <figcaption className={caption}>{schedule.caption}</figcaption>
        </figure>
      );
    }
    case "report": {
      const { report } = content;
      return (
        <figure>
          <div className="media-frame" style={{ aspectRatio: report.ratio }}>
            <Image src={report.src} alt={report.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
          </div>
          <figcaption className={caption}>{report.caption}</figcaption>
        </figure>
      );
    }
  }
}
