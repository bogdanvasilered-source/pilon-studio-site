import type { ClientId } from "./clients";

// Copy and numbers for the "Clipuri și social media" page. The only client shown is Gofman Estate,
// by name and with their approval; every figure comes from their TikTok Studio, period stated.

export const clipOptions = [25, 40, 60] as const;
export type ClipCount = (typeof clipOptions)[number];

// Every package covers four platforms: these three, plus one the client picks.
export const platforms = [
  { id: "facebook", name: "Facebook" },
  { id: "instagram", name: "Instagram" },
  { id: "tiktok", name: "TikTok" },
] as const;

export const fourthPlatforms = [
  { id: "youtube", name: "YouTube Shorts" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "pinterest", name: "Pinterest" },
] as const;
export type FourthPlatformId = (typeof fourthPlatforms)[number]["id"];

// Monthly price in lei on a contract of 2 months or more.
const PACKAGE_PRICE: Record<ClipCount, number> = { 25: 1000, 40: 1300, 60: 1500 };
const SINGLE_MONTH_EXTRA = 100;

export const contractOptions = [
  { id: "long", name: "De la 2 luni în sus", detail: "se oprește când ambele părți sunt de acord" },
  { id: "month", name: "Perioadă limitată, o lună", detail: "+100 lei" },
] as const;
export type ContractId = (typeof contractOptions)[number]["id"];

/** Monthly price in lei. The single source of truth for the calculator. */
export function socialPrice(clips: ClipCount, contract: ContractId = "long") {
  return PACKAGE_PRICE[clips] + (contract === "month" ? SINGLE_MONTH_EXTRA : 0);
}

/** Romanian thousands dot: 1500 -> "1.500". */
export function formatLei(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export const rhythm: Record<ClipCount, string> = {
  25: "5 clipuri la 6 zile",
  40: "4 clipuri la 3 zile",
  60: "2 clipuri pe zi",
};

/** The guarantee comes with the biggest package only. */
export function hasGuarantee(clips: ClipCount) {
  return clips === 60;
}

export const calculatorCopy = {
  commentsDaily: "Răspuns la comentarii zilnic (în cazuri speciale, cel mult o dată pe lună, în maximum 48 de ore)",
  commentsRegular: "Răspuns la comentarii la 3 zile",
  guarantee: "Garanție: 10.000 de vizualizări cumulate în prima lună sau primești banii înapoi.",
  guaranteeHint: "Garanția de 10.000 de vizualizări vine cu pachetul de 60 de clipuri.",
  guaranteeTerms: "Condițiile garanției",
  scheduling: "Programare la ore bune",
  report: "Raport lunar cu cifrele",
  contractLong: "Contract de la 2 luni în sus, oprit când ambele părți sunt de acord",
  contractMonth: "Contract pe perioadă limitată, o lună (+100 lei)",
  note: "Prețurile nu includ bugete de reclame plătite.",
};

// The phone in the page's hero: a clip id from `home.clips.items` (a client with consent).
export const hero = {
  clip: "gofman-ovidius",
  caption: "Clip făcut pentru Gofman Estate din pozele unui anunț, postat pe TikTok pe 12 noiembrie 2026.",
};

// The journey from a listing to a report, as plain steps.
export const journey = {
  title: "De la anunț la *clienți*.",
  /** Under the one picture of the section: the listing photo with the clip frame over it. */
  caption: "Același anunț Gofman Estate: poza de pe site și, în telefon, un cadru din clipul făcut din ea.",
  chapters: [
    {
      title: "Anunțul tău, așa cum e acum",
      body: "Pornim de la pozele pe care le ai deja, de pe site-ul tău sau dintr-un portal.",
    },
    {
      title: "Clipul",
      body: "Același anunț, ca un tur vertical, cu text pe ecran și muzică sau voce.",
    },
    {
      title: "Programarea",
      body: "Postăm când publicul tău este online, pe fiecare platformă pe care ai ales-o.",
    },
    {
      title: "Comentariile",
      body: "Răspundem în numele tău la fiecare comentariu: la 3 zile, sau zilnic la pachetul mare. Cine întreabă de preț sau de o vizionare ajunge direct la tine.",
    },
    {
      title: "Analiza algoritmului",
      body: "La 2–3 zile ne uităm ce prinde în domeniul tău: ce durată, ce subiecte, ce primă frază. Următoarele clipuri le facem după ce arată cifrele, nu după ureche.",
    },
    {
      title: "Raportul",
      body: "În fiecare lună primești cifrele: vizualizări, distribuiri și mesaje.",
    },
  ],
};

// All pictures belong to one real Gofman Estate listing (penthouse, JT Tower, Mamaia) and to
// their TikTok account. `label` says what each picture truly is.
export const socialImages = {
  listing: {
    src: "/work/social/gofman-anunt-living.webp",
    width: 1600,
    height: 900,
    alt: "Livingul penthouse-ului din JT Tower, Mamaia, așa cum apare în poza din anunț: pereți turcoaz, canapea crem și candelabru.",
    label: "Gofman Estate · anunț",
  },
  clip: {
    src: "/work/social/gofman-clip-living.webp",
    width: 720,
    height: 1280,
    alt: "Cadru din clipul vertical finalizat: livingul penthouse-ului, cu textul „163 m² utili, living deschis” pe ecran.",
    label: "Gofman Estate · cadru din clip",
  },
} as const;

// Each pair names the agency whose listing the photos come from: the "before" photo still has
// that agency's watermark over it, so the pair may be shown only with the agency's consent
// (`consent: true` in clients.ts). The page hides the whole block while no pair may be shown.
export const beforeAfter = {
  title: "Înainte și *după*.",
  intro: "Înainte de clip, pregătim pozele: le îndreptăm, le luminăm și scoatem ce nu trebuie să se vadă. Trage de linie ca să vezi diferența.",
  pairs: [
    // Before/after pairs from client listings are shown only with the agency's written consent.
  ] as { client: ClientId; ratio: string; caption: string; before: { src: string; alt: string }; after: { src: string; alt: string } }[],
  note: "Poze reale din anunțuri, retușate de noi. Nu adăugăm și nu scoatem mobilă: camera rămâne cum e.",
};

export const results = {
  title: "Prima săptămână a unui cont *nou*.",
  source: "Gofman Estate · @gofman_estate · prima săptămână de la lansarea contului (TikTok Studio, 3–9 noiembrie 2026)",
  figures: [
    { value: "19,2 mii", label: "vizualizări video" },
    { value: "76", label: "vizite la profil" },
    { value: "97", label: "aprecieri" },
    { value: "25", label: "comentarii" },
    { value: "56", label: "distribuiri" },
  ],
  note: "Cifre dintr-un singur cont, din prima lui săptămână. Nu le promitem altui client.",
};
