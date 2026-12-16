"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Check, Mail, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import {
  calculatorCopy as enCalculatorCopy,
  contractOptions as enContractOptions,
  formatUsd,
  launchOffer,
  rhythm as enRhythm,
  socialPriceUsd,
} from "@/content/en/social";
import { priceCalculator as enUi } from "@/content/en/ui";
import {
  calculatorCopy,
  clipOptions,
  contractOptions,
  formatLei,
  fourthPlatforms,
  hasGuarantee,
  platforms,
  rhythm,
  socialPrice,
  type ClipCount,
  type ContractId,
  type FourthPlatformId,
} from "@/content/ro/social";
import { priceCalculator as roUi } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

type PriceOf = (clips: ClipCount, contract: ContractId) => string;

// The options are shared. Romania pays in lei and writes on WhatsApp; the US site (pilonstudio.com)
// pays in dollars, has the launch offer (half price for the first 5 clients) and writes by email,
// because the studio's phone number is Romanian.
const copy: Record<
  Locale,
  {
    calculatorCopy: typeof calculatorCopy;
    contractOptions: readonly { id: ContractId; name: string; detail: string }[];
    rhythm: typeof rhythm;
    t: typeof roUi;
    price: PriceOf;
    launch: PriceOf | null;
    href: (message: string) => string;
  }
> = {
  ro: {
    calculatorCopy,
    contractOptions,
    rhythm,
    t: roUi,
    price: (clips, contract) => `${formatLei(socialPrice(clips, contract))} lei`,
    launch: null,
    href: (message) => `https://wa.me/${site.contact.phoneE164.replace("+", "")}?text=${encodeURIComponent(message)}`,
  },
  en: {
    calculatorCopy: enCalculatorCopy,
    contractOptions: enContractOptions,
    rhythm: enRhythm,
    t: enUi,
    price: (clips, contract) => formatUsd(socialPriceUsd(clips, contract)),
    launch: (clips, contract) => formatUsd(socialPriceUsd(clips, contract) / 2),
    href: (message) =>
      `mailto:${site.contact.email}?subject=${encodeURIComponent("Video package")}&body=${encodeURIComponent(message)}`,
  },
};

// Package calculator: clips a month and platforms in, price and what is included out. The prices
// live in content/ro/social.ts (lei) and content/en/social.ts (US dollars); this component only
// draws them, in the page's language.
export function PriceCalculator({ locale = "ro" }: { locale?: Locale }) {
  const { calculatorCopy, contractOptions, rhythm, t, ...pricing } = copy[locale];
  const uid = useId();
  const [clips, setClips] = useState<ClipCount>(25);
  const [fourth, setFourth] = useState<FourthPlatformId>("youtube");
  const [contract, setContract] = useState<ContractId>("long");

  const names = [...platforms.map((p) => p.name), fourthPlatforms.find((p) => p.id === fourth)!.name];
  const price = pricing.price(clips, contract);
  const launch = pricing.launch?.(clips, contract);
  const guarantee = hasGuarantee(clips);

  const message = t.message({ clips, names, long: contract === "long", price, launch });
  const href = pricing.href(message);
  const CtaIcon = locale === "ro" ? MessageCircle : Mail;

  const legend = "text-body font-semibold tracking-[-0.02em]";
  // The real input is visually hidden (sr-only) but still focusable; its sibling label draws the state.
  const option =
    "flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-4 text-base ring-1 ring-line transition-[background-color,box-shadow] duration-150 hover:ring-line-strong peer-checked:bg-surface-2 peer-checked:ring-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent";

  return (
    <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
      <div className="flex flex-col gap-10 lg:col-span-5">
        <fieldset className="min-w-0">
          <legend className={legend}>{t.clipsLegend}</legend>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {clipOptions.map((n) => (
              <div key={n} className="relative">
                <input
                  type="radio"
                  name={`${uid}-clips`}
                  id={`${uid}-clips-${n}`}
                  value={n}
                  checked={clips === n}
                  onChange={() => setClips(n)}
                  className="peer sr-only"
                />
                <label htmlFor={`${uid}-clips-${n}`} className={`${option} justify-center tabular-nums`}>
                  {n}
                  <span className="sr-only">{t.clipsUnit}</span>
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legend}>{t.platformsLegend}</legend>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {platforms.map((p) => (
              <li key={p.id} className="flex min-h-12 items-center gap-3 rounded-2xl bg-surface-2 px-4 text-base ring-1 ring-line">
                <Check aria-hidden className="size-4 shrink-0 text-accent" strokeWidth={3} />
                <span>
                  {p.name}
                  <span className="sr-only"> ({t.alwaysIncluded})</span>
                </span>
              </li>
            ))}
          </ul>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legend}>{t.fourthLegend}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {fourthPlatforms.map((p) => (
              <div key={p.id} className="relative">
                <input
                  type="radio"
                  name={`${uid}-fourth`}
                  id={`${uid}-fourth-${p.id}`}
                  value={p.id}
                  checked={fourth === p.id}
                  onChange={() => setFourth(p.id)}
                  className="peer sr-only"
                />
                <label htmlFor={`${uid}-fourth-${p.id}`} className={option}>
                  {p.name}
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className={legend}>{t.contractLegend}</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {contractOptions.map((c) => (
              <div key={c.id} className="relative">
                <input
                  type="radio"
                  name={`${uid}-contract`}
                  id={`${uid}-contract-${c.id}`}
                  value={c.id}
                  checked={contract === c.id}
                  onChange={() => setContract(c.id)}
                  className="peer sr-only"
                />
                <label htmlFor={`${uid}-contract-${c.id}`} className={`${option} h-full py-2.5`}>
                  <span>
                    {c.name}
                    <span className="block text-caption text-ink-3">{c.detail}</span>
                  </span>
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="rounded-[var(--radius-frame)] bg-surface p-7 ring-1 ring-line md:p-9 lg:col-span-6 lg:col-start-7">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-small text-ink-2">{t.yourPrice}</p>
          <p className="mt-1 text-figure">{price}</p>
          <p className="mt-1 text-small text-ink-3">{t.perMonth}</p>
          {launch && (
            <p className="mt-5 rounded-2xl bg-surface-2 px-4 py-3 text-ink-2 ring-1 ring-accent/60">
              <span className="font-semibold text-ink">{launchOffer.title}.</span> {launchOffer.line(launch)}
            </p>
          )}
        </div>

        <h3 className="mt-8 text-body font-semibold tracking-[-0.02em]">{t.includedTitle}</h3>
        <ul className="mt-3 flex flex-col gap-3 text-ink-2">
          {[
            t.clipsLine(clips, rhythm[clips]),
            t.platformsLine(names),
            guarantee ? calculatorCopy.commentsDaily : calculatorCopy.commentsRegular,
            calculatorCopy.scheduling,
            calculatorCopy.report,
            contract === "long" ? calculatorCopy.contractLong : calculatorCopy.contractMonth,
          ].map((line) => (
            <li key={line} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
              {line}
            </li>
          ))}
        </ul>

        {/* The guarantee line and its hint take the same room, so the button barely moves. */}
        <div className="mt-6 min-h-[4.5rem]">
          {guarantee ? (
            <p className="rounded-2xl bg-surface-2 px-4 py-3 font-medium text-ink ring-1 ring-accent/60">{calculatorCopy.guarantee}</p>
          ) : (
            <p className="text-small text-ink-3">{calculatorCopy.guaranteeHint}</p>
          )}
          {/* The full conditions are in the terms, which exist in Romanian only. */}
          {locale === "ro" && (
            <Link href="/termeni#garantie" className="link-quiet mt-2 inline-flex min-h-11 items-center text-small text-ink-2 hover:text-ink">
              {calculatorCopy.guaranteeTerms}
            </Link>
          )}
        </div>

        <a
          href={href}
          {...(locale === "ro" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="btn btn-primary mt-6 w-full sm:w-auto"
        >
          <CtaIcon aria-hidden className="size-5 shrink-0" />
          {t.cta}
          <span className="sr-only">{t.ctaNewTab}</span>
        </a>
        <p className="mt-4 text-small text-ink-3">{calculatorCopy.note}</p>
      </div>
    </div>
  );
}
