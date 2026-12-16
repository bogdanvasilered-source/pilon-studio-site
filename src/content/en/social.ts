// English copy for the "Short videos & social media" page, for the US site (pilonstudio.com).
// Options are shared with content/ro/social.ts; the prices are the US ones, in dollars, approved
// on 25 November 2026.
// The only client shown is Gofman Estate, by name and with their approval; every figure comes from
// their TikTok Studio, period stated.

import type * as Ro from "../ro/social";

export { clipOptions, fourthPlatforms, hasGuarantee, platforms } from "../ro/social";
export type { ClipCount, ContractId, FourthPlatformId } from "../ro/social";

export const contractOptions = [
  { id: "long", name: "2 months or more", detail: "ends when both sides agree" },
  { id: "month", name: "Fixed term, one month", detail: "+$200" },
] as const satisfies readonly { id: Ro.ContractId; name: string; detail: string }[];

// Monthly price in US dollars on a contract of 2 months or more.
const PACKAGE_PRICE_USD: Record<Ro.ClipCount, number> = { 25: 1250, 40: 1800, 60: 2400 };
const SINGLE_MONTH_EXTRA_USD = 200;

/** Monthly price in US dollars. The single source of truth for the English calculator. */
export function socialPriceUsd(clips: Ro.ClipCount, contract: Ro.ContractId = "long") {
  return PACKAGE_PRICE_USD[clips] + (contract === "month" ? SINGLE_MONTH_EXTRA_USD : 0);
}

/** Dollars, US style: 1250 -> "$1,250". */
export function formatUsd(value: number) {
  return `$${new Intl.NumberFormat("en-US").format(value)}`;
}

/** Launch offer: the first 5 US clients pay half, on every service, for as long as they stay. */
export const launchOffer = {
  title: "Launch offer",
  line: (price: string) => `The first 5 clients in the US pay half: ${price} a month, for as long as they stay with us.`,
};

export const rhythm: typeof Ro.rhythm = {
  25: "5 videos every 6 days",
  40: "4 videos every 3 days",
  60: "2 videos a day",
};

export const calculatorCopy: typeof Ro.calculatorCopy = {
  commentsDaily: "Daily comment replies (in special cases, at most once a month, within 48 hours)",
  commentsRegular: "Comment replies every 3 days",
  guarantee: "Guarantee: 10,000 combined views in the first month, or your money back.",
  guaranteeHint: "The 10,000-view guarantee comes with the 60-video package.",
  guaranteeTerms: "Guarantee terms",
  scheduling: "Posting at the right times",
  report: "Monthly report with the numbers",
  contractLong: "Contract from 2 months up, ended when both sides agree",
  contractMonth: "Fixed-term contract, one month (+$200)",
  note: "Prices don’t include paid ad budgets.",
};

export const hero: typeof Ro.hero = {
  clip: "gofman-ovidius",
  caption: "A video made for Gofman Estate from the photos of one listing, posted on TikTok on 12 November 2026.",
};

export const journey: typeof Ro.journey = {
  title: "From listing to *clients*.",
  caption: "The same Gofman Estate listing: the photo from their site and, in the phone, a frame from the video made from it.",
  chapters: [
    {
      title: "Your listing, as it is today",
      body: "We start from the photos you already have, from your website or a property portal.",
    },
    {
      title: "The video",
      body: "The same listing as a vertical tour, with on-screen text and music or a voiceover.",
    },
    {
      title: "Scheduling",
      body: "We post when your audience is online, on every platform you’ve chosen.",
    },
    {
      title: "The comments",
      body: "We reply to every comment on your behalf: every 3 days, or daily on the large package. Anyone asking about the price or a viewing comes straight to you.",
    },
    {
      title: "Algorithm analysis",
      body: "Every 2–3 days we look at what works in your field: which length, which topics, which opening line. We make the next videos based on what the numbers show, not on gut feeling.",
    },
    {
      title: "The report",
      body: "Every month you get the numbers: views, shares and messages.",
    },
  ],
};

// The same pictures as the Romanian page; only the descriptions are translated. On-screen text
// that is part of a picture is quoted in Romanian, with its meaning in brackets.
export const socialImages = {
  listing: {
    src: "/work/social/gofman-anunt-living.webp",
    width: 1600,
    height: 900,
    alt: "The living room of the JT Tower penthouse in Mamaia, as it appears in the listing photo: turquoise walls, a cream sofa and a chandelier.",
    label: "Gofman Estate · listing",
  },
  clip: {
    src: "/work/social/gofman-clip-living.webp",
    width: 720,
    height: 1280,
    alt: "A frame from the finished vertical video: the penthouse living room, with the on-screen text “163 m² utili, living deschis” (163 m² of usable space, open-plan living).",
    label: "Gofman Estate · video frame",
  },
} as const satisfies Record<keyof typeof Ro.socialImages, { src: string; width: number; height: number; alt: string; label: string }>;

export const beforeAfter: typeof Ro.beforeAfter = {
  title: "Before and *after*.",
  intro:
    "Before making the video, we prepare the photos: we straighten them, brighten them and remove what shouldn’t be seen. Drag the line to see the difference.",
  pairs: [
    // Before/after pairs from client listings are shown only with the agency's written consent.
  ],
  note: "Real listing photos, retouched by us. We never add or remove furniture: the room stays as it is.",
};

export const results: typeof Ro.results = {
  title: "The first week of a *new* account.",
  source: "Gofman Estate · @gofman_estate · first week after the account launched (TikTok Studio, November 3–9, 2026)",
  figures: [
    { value: "19.2K", label: "video views" },
    { value: "76", label: "profile views" },
    { value: "97", label: "likes" },
    { value: "25", label: "comments" },
    { value: "56", label: "shares" },
  ],
  note: "Figures from a single account, in its first week. We don’t promise them to any other client.",
};
