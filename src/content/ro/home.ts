import type { ClientId } from "./clients";
import type { Faq, ServiceSlug } from "./services";

// In headlines, *one word* between asterisks is set in italic (see components/emphasis.tsx).
// At most one per headline.

export const hero = {
  headline: "Clipuri din anunțurile tale, postate în locul *tău*.",
  subheadline:
    "Luăm pozele din anunț, le retușăm, montăm clipul și îl postăm pe TikTok, Instagram și Facebook. Pe lângă clipuri, construim site-uri, automatizări și tururi 360°.",
  secondaryCta: "Vezi cifrele",
};

// Views over 28 days, as each network's own app showed them on 22 November 2026 (screenshots
// from the owner). Each figure carries its own period, because the two apps count "the last
// 28 days" one day apart. Never add a figure read for another period or from another tool.
export const results = {
  title: "Ultimele 28 de zile, în *cifre*.",
  intro:
    "Vizualizările din ultimele 28 de zile ale conturilor pe care le ținem noi, citite pe 22 noiembrie 2026 din aplicația fiecărei rețele. Cu toate cele trei agenții lucrăm din noiembrie 2026.",
  readOn: "citit pe 22 nov. 2026",
  figures: [
    { client: "gofman", value: "75,3 mii", label: "vizualizări pe TikTok", period: "24 oct.–20 nov. 2026", source: "TikTok Studio" },
    { client: "agentie-bacau", value: "60.979", label: "vizualizări pe pagina de Facebook", period: "25 oct.–21 nov. 2026", source: "Meta Business Suite" },
    { client: "agentie-bucuresti", value: "21 mii", label: "vizualizări pe TikTok", period: "24 oct.–20 nov. 2026", source: "TikTok Studio" },
  ] as { client: ClientId; value: string; label: string; period: string; source: string }[],
  note: "Cifre din trei conturi. Diferă mult de la un cont la altul și nu le promitem altui client. Agențiile care nu și-au dat încă acordul apar fără nume.",
};

// Real clips, each with its own figure from TikTok Studio (read on 20 November 2026). A clip is
// shown only if its client has `consent: true` in clients.ts.
export const clips = {
  intro:
    "Patru clipuri postate între 10 și 13 noiembrie 2026, cu vizualizările lor din TikTok Studio la 20 noiembrie 2026. Apasă pe un clip ca să-l auzi.",
  viewsLabel: "vizualizări pe TikTok",
  link: "Cum facem clipurile",
  items: [
    {
      id: "gofman-ovidius",
      client: "gofman",
      title: "4 camere noi în centrul Constanței",
      meta: "postat pe 12 nov. 2026 · 19 s",
      views: "3.074",
      alt: "Cadru din clip: bloc nou din cărămidă, cu textul „4 camere noi” și locul „Constanța · lângă Liceul Ovidius”.",
    },
    {
      id: "gofman-bratianu",
      client: "gofman",
      title: "Casă cu 8 camere, zona Brătianu",
      meta: "postat pe 10 nov. 2026 · 21 s",
      views: "2.984",
      alt: "Cadru din clip: fațada unei case gri cu etaj, cu textul „Casă cu 8 camere” și locul „Constanța · Brătianu”.",
    },
    {
      id: "gofman-penthouse",
      client: "gofman",
      title: "Penthouse duplex în Tomis II",
      meta: "postat pe 11 nov. 2026 · 22 s",
      views: "1.770",
      alt: "Cadru din clip: living luminos cu canapea mare și candelabru, cu textul „150 m², living generos”.",
    },
    {
      id: "easy2exam-48x5",
      client: "easy2exam",
      title: "48 · 5 = ? Trucul cu 5",
      meta: "postat pe 13 nov. 2026 · 47 s",
      views: "45.471",
      alt: "Cadru din clip: întrebarea „48 · 5 = ?” cu trei variante de răspuns, pe fundal închis.",
    },
  ] as { id: string; client: ClientId; title: string; meta: string; views: string; alt: string }[],
};

// From the listing to the report, one step at a time (components/clip-roadmap.tsx). Every picture
// is from Gofman Estate, who agreed to be shown.
export const roadmap = {
  title: "De la anunț la clip, pas cu *pas*.",
  intro: "Tu ne dai linkul site-ului. Restul e treaba noastră.",
  steps: [
    {
      kind: "listing",
      title: "Luăm anunțul de pe site-ul tău",
      body: "Pozele, prețul și descrierea, exact cum le-ai publicat. Nu ne trimiți nimic în plus.",
    },
    {
      kind: "retouch",
      title: "Retușăm pozele",
      body: "Lumină și culori mai curate, fără sigla de peste imagine. Trage de cursor ca să compari.",
    },
    {
      kind: "edit",
      title: "Montăm clipul",
      body: "Tur vertical, cu titlu, text pe ecran și muzică sau voce. Apasă pe clip ca să-l auzi.",
    },
    {
      kind: "schedule",
      title: "Programăm și postăm",
      body: "Pe fiecare rețea pe care ai ales-o, în fiecare săptămână. Tu nu apeși nimic.",
    },
    {
      kind: "report",
      title: "Răspundem la comentarii și îți arătăm cifrele",
      body: "Cine întreabă de preț sau de o vizionare ajunge la tine. Lunar primești raportul, citit din aplicațiile rețelelor.",
    },
  ] as { kind: "listing" | "retouch" | "edit" | "schedule" | "report"; title: string; body: string }[],
  listing: {
    src: "/work/social/gofman-anunt-living.webp",
    alt: "Livingul unui penthouse din Mamaia, din poza unui anunț Gofman Estate: pereți turcoaz, canapea crem și candelabru.",
    label: "Gofman Estate · anunț",
    chips: ["Poze", "Preț", "Descriere"],
  },
  retouch: {
    before: { src: "/work/social/retus-gofman-living-inainte.webp", alt: "Livingul unui apartament, poza originală din anunț: culori reci și sigla agenției peste imagine." },
    after: { src: "/work/social/retus-gofman-living-dupa.webp", alt: "Același living după retuș: lumină mai caldă și fără sigla peste imagine." },
    ratio: "900 / 1148",
    caption: "Poză dintr-un anunț Gofman Estate, înainte și după retuș.",
  },
  /** The clip in the phone at "Montăm clipul": an id from `clips.items`. */
  clip: "gofman-bratianu",
  schedule: {
    days: ["L", "M", "M", "J", "V", "S", "D"],
    networks: ["TikTok", "Instagram", "Facebook"],
    caption: "Exemplu de săptămână. Câte clipuri intră depinde de pachetul tău.",
  },
  report: {
    src: "/work/social/tiktok-studio-gofman-28-zile.webp",
    ratio: "1486 / 372",
    alt: "Captură din TikTok Studio pentru contul Gofman Estate: vizualizări, aprecieri, comentarii și distribuiri.",
    caption: "Captură din TikTok Studio, contul Gofman Estate, 24 oct.–20 nov. 2026.",
  },
};

// The services index: clips first, because that is what most clients come for.
export const servicesIndex = {
  title: "Patru servicii, un singur *om* de sunat.",
  intro:
    "Le poți cere separat. Împreună, clipurile aduc oameni noi, site-ul aduce cererea, automatizarea răspunde, iar turul o califică.",
  order: ["social-media", "dezvoltare-web", "automatizari-ai", "tururi-virtuale-360"] as ServiceSlug[],
  all: "Toate serviciile",
};

// Real projects only. The client is named with consent; demos say they are demos.
export const cases = {
  title: "Lucruri pe care le poți *deschide*.",
  /** Under the tour that opens the section. */
  tourCaption: "Tur 360° construit de noi ca demonstrație, din panorame reale. Pornește-l și plimbă-te prin el.",
  all: "Tot portofoliul",
  items: [
    {
      label: "Gofman Estate · client",
      title: "Clipuri zilnice pentru o agenție din Constanța",
      summary: "Tururi verticale făcute din pozele anunțurilor, postate și urmărite de noi pe TikTok, din noiembrie 2026.",
      href: "/servicii/social-media",
      image: {
        src: "/work/social/gofman-anunt-living.webp",
        alt: "Livingul unui penthouse din Mamaia, din poza unui anunț Gofman Estate: pereți turcoaz, canapea crem și candelabru.",
      },
    },
    {
      label: "easy2exam · proiect propriu",
      title: "Platformă de matematică pentru Evaluare și Bac",
      summary: "Produsul fondatorului: lecții pas cu pas și exerciții interactive. Tot noi îi facem și clipurile.",
      href: "/portofoliu/easy2exam",
      image: {
        src: "/work/easy2exam.webp",
        alt: "Pagina easy2exam: „Matematica, pe înțelesul tău”, cu un exercițiu interactiv de adunare a fracțiilor.",
      },
    },
    {
      label: "Tur 360° · demo",
      title: "Restaurant cu rezervare la masă, direct din tur",
      summary: "Demonstrație construită de noi din panorame reale, nu un proiect pentru un client. O poți deschide și încerca.",
      href: "/portofoliu/restaurant-rezervari",
      image: {
        src: "/work/restaurant-sala.webp",
        alt: "Sala restaurantului din turul demo: masă lungă de lemn cu bancă, scaune împletite și ferestre mari spre grădină.",
      },
    },
  ],
};

// Statements the studio can stand behind on day one: how it works, not invented results.
export const reasons = {
  title: "De ce să lucrezi cu *noi*.",
  items: [
    {
      title: "Vorbești cu cel care construiește",
      body: "Fără intermediari și fără manager de cont. Întrebarea ta ajunge direct la persoana care scrie codul.",
    },
    {
      title: "Totul rămâne al tău",
      body: "Codul, domeniul și conturile sunt pe numele firmei tale. Când se încheie colaborarea, pleci cu tot ce am construit.",
    },
    {
      title: "Securitatea e inclusă de la început",
      body: "Fiecare proiect pornește cu configurări sigure, verificări automate și fără date sensibile expuse.",
    },
    {
      title: "Îți spunem și ce nu facem",
      body: "Dacă proiectul tău are nevoie de altceva decât oferim, îți spunem direct, înainte să începem.",
    },
  ],
};

export const steps = [
  { title: "Discuție", body: "Ne spui ce vrei să rezolvi. Noi punem întrebări până înțelegem problema, nu doar cerința." },
  { title: "Propunere scrisă", body: "Primești ce construim, în ce etape, cât durează și cât costă." },
  { title: "Construcție", body: "Lucrăm în etape scurte și vezi progresul pe parcurs, nu doar la final." },
  { title: "Lansare și predare", body: "Publicăm, verificăm și îți predăm accesul la tot, cu documentație." },
];

export const homeFaq: Faq[] = [
  {
    q: "Lucrați doar cu firme din România?",
    a: "Pornim cu firme din România, iar site-urile și automatizările pot funcționa și în engleză pentru clienți din alte țări.",
  },
  {
    q: "Pot cere doar un serviciu, de exemplu doar un site?",
    a: "Da. Fiecare serviciu se poate comanda separat. Le combinăm doar dacă îți folosește.",
  },
  {
    q: "Cum stabiliți prețul?",
    a: "După prima discuție primești o estimare scrisă pe etape. Nu începem nimic fără acordul tău pe ea.",
  },
  {
    q: "Ce se întâmplă după lansare?",
    a: "Primești accesul la tot și documentația. Opțional, ne ocupăm de actualizări și de verificări periodice de securitate.",
  },
];
