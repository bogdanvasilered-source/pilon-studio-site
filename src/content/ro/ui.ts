// Interface copy: headings, buttons, labels and form messages used by the components and page
// views. The English file (content/en/ui.ts) has the same shape. Named exports by area, so a
// client component only pulls in what it uses.

import { nav, site } from "@/config/site";
import type { Project } from "./projects";

/** Header, footer, skip link and the floating WhatsApp button. */
export const chrome = {
  skipToContent: "Sari la conținut",
  homeLabel: `${site.name}, pagina principală`,
  nav: nav as readonly { href: string; label: string }[],
  mainNav: "Principal",
  mobileNav: "Principal, mobil",
  openMenu: "Deschide meniul",
  closeMenu: "Închide meniul",
  consultation: "Consultație gratuită",
  language: "Limba site-ului",
  footerTagline: "Studio digital condus de fondator. Clipuri, website-uri, automatizări AI și tururi 360°.",
  footerServices: "Servicii",
  footerStudio: "Studio",
  footerContact: "Contact",
  privacy: "Politica de confidențialitate",
  terms: "Termeni și condiții",
  whatsappLabel: "Scrie-ne pe WhatsApp (se deschide într-o filă nouă)",
};

/** Shared by several pages and components. */
export const common = {
  newTab: " (se deschide într-o filă nouă)",
  booking: "Programează o consultație gratuită",
  consultationPitch:
    "Programăm împreună o consultație gratuită: ne uităm la problemele din afacerea ta și stabilim pașii următori, ca să vedem cum putem lucra împreună.",
  ctaTitle: "Hai să vedem ce putem construi împreună.",
  ctaMeta: "Gratuită · online sau la telefon · fără nicio obligație",
  ctaWhatsapp: "Scrie-ne pe WhatsApp",
  breadcrumb: "Firimituri",
  home: "Acasă",
  /** How a project's kind reads in frame labels: "easy2exam · proiect propriu". */
  kind: { "Proiect propriu": "proiect propriu", Demo: "demo" } satisfies Record<Project["kind"], string>,
  step: "Pasul",
  processTitle: "Cum lucrăm.",
  faqTitle: "Întrebări frecvente.",
};

export const tourEmbed = {
  start: "Pornește turul 360°",
  iframeTitle: "Demonstrație interactivă",
};

/** The pause control on the looping clips (components/phone-frame.tsx). */
export const clipPlayer = {
  pause: "Oprește clipul",
  play: "Pornește clipul",
  unmute: "Pornește sunetul clipului",
  mute: "Oprește sunetul clipului",
  listen: "Ascultă",
  soundOn: "Cu sunet",
};

export const compareSlider = {
  before: "Înainte",
  after: "După",
  label: "Compară poza înainte și după retuș",
};

/** The service illustrations: labelled examples, never presented as real client work. */
export const serviceVisual = {
  webLabel: "easy2exam.ro · proiect propriu",
  tourLabel: "Penthouse Herăstrău · prezentare din fotografii · demo",
  demoBadge: "Demo",
  chat: {
    label: "Exemplu de conversație · asistent pe WhatsApp",
    client: "Client: ",
    bot: "Asistent: ",
    note: "Exemplu ilustrativ, nu o conversație reală.",
    messages: [
      { from: "client", text: "Bună seara, mai este disponibil apartamentul de pe Aviatorilor?" },
      { from: "bot", text: "Da, este disponibil. Vreți să vă programez o vizionare? Am liber joi la 17:00 sau vineri la 11:00." },
      { from: "client", text: "Joi la 17:00, vă rog." },
      { from: "bot", text: "Gata, v-am programat joi la 17:00. Primiți confirmarea și adresa pe WhatsApp." },
    ] as { from: "client" | "bot"; text: string }[],
  },
};

// Joins names the Romanian way: "A", "A și B", "A, B și C".
function joinNames(names: string[]) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} și ${names[names.length - 1]}`;
}

export const priceCalculator = {
  clipsLegend: "Câte clipuri pe lună",
  clipsUnit: " de clipuri",
  platformsLegend: "4 platforme incluse: aceste 3, plus una la alegere",
  alwaysIncluded: "inclus",
  fourthLegend: "+ a 4-a platformă, la alegere (YouTube Shorts, LinkedIn sau Pinterest)",
  contractLegend: "Pe cât timp",
  yourPrice: "Prețul tău",
  perMonth: "pe lună",
  includedTitle: "Ce primești",
  cta: "Vreau pachetul ăsta",
  ctaNewTab: " (se deschide pe WhatsApp, într-o filă nouă)",
  joinNames,
  clipsLine: (clips: number, rhythm: string) => `${clips} de clipuri pe lună: ${rhythm}`,
  platformsLine: (names: string[]) => `Pe ${joinNames(names)}`,
  // `price` comes formatted with its currency; `launch` is the English site's launch price, unused here.
  message: ({ clips, names, long, price }: { clips: number; names: string[]; long: boolean; price: string; launch?: string }) =>
    `Bună ziua! Mă interesează pachetul de clipuri: ${clips} de clipuri pe lună, pe ${joinNames(names)}, contract pe ${
      long ? "cel puțin 2 luni, până când ambele părți sunt de acord să-l oprim" : "o perioadă limitată de o lună"
    } (${price} pe lună).`,
};

/** Labels of the contact form (passed to the client form as props). */
export const contactForm = {
  name: "Nume",
  email: "Email",
  phone: "Telefon",
  optional: "opțional",
  service: "Cu ce te putem ajuta?",
  chooseService: "Alege un serviciu",
  otherService: "Altceva sau încă nu știu",
  message: "Mesaj",
  messageHint: "ce vrei să rezolvi, pe scurt",
  consentBefore: "Sunt de acord ca datele mele să fie folosite pentru a primi un răspuns la această cerere, conform",
  consentLink: "politicii de confidențialitate",
  sending: "Se trimite…",
  send: "Trimite mesajul",
  noScript: "Formularul are nevoie de JavaScript ca să trimită mesajul. Activează-l sau scrie-ne pe WhatsApp ori pe email.",
  successTitle: "Mesaj trimis.",
  successBody: "Am primit cererea ta și îți răspundem cât de repede putem. Dacă e urgent, sună-ne sau scrie-ne pe WhatsApp.",
};

/** Messages the server returns for the contact form: validation and delivery. */
export const contactMessages = {
  tooFast: "Mesajul nu a fost trimis. Așteaptă 3 secunde și încearcă din nou.",
  dryRun: "Formularul este în modul de testare. Mesajul nu a fost trimis.",
  nameMin: "Scrie numele tău.",
  nameMax: "Numele e prea lung.",
  emailInvalid: "Scrie o adresă de email validă.",
  emailMax: "Adresa de email e prea lungă.",
  phoneMax: "Numărul de telefon e prea lung.",
  phoneFormat: "Numărul poate conține doar cifre, spații și +.",
  service: "Alege un serviciu.",
  messageMin: "Spune-ne în câteva cuvinte ce vrei să rezolvi.",
  messageMax: "Mesajul e prea lung.",
  consent: "Avem nevoie de acordul tău ca să-ți putem răspunde.",
  rateLimited: "Ai trimis mai multe mesaje într-un timp scurt. Încearcă din nou peste câteva minute.",
  invalid: "Verifică câmpurile marcate.",
  turnstile: "Verificarea anti-spam nu a reușit. Reîncearcă verificarea și trimite din nou.",
  generic: "Nu am putut trimite mesajul. Încearcă din nou peste câteva minute sau scrie-ne pe WhatsApp.",
};

/** Page-level copy: metadata, section titles and the texts that live on one page only. */
export const pages = {
  home: {
    absoluteTitle: `${site.name} · Clipuri din anunțurile tale, site-uri și automatizări`,
    metaTitle: "Clipuri din anunțurile tale, site-uri și automatizări",
    metaDescription:
      "Studio digital condus de fondator: clipuri pentru social media, website-uri, automatizări AI și tururi virtuale 360°, pentru agenții imobiliare și afaceri locale din România.",
    openTour: "Deschide turul",
    learnMore: (name: string) => `Află mai multe despre ${name}`,
    priceLink: "Calculează prețul clipurilor",
    clipsRegion: "Clipuri reale, în format de telefon",
  },
  services: {
    metaTitle: "Servicii",
    metaDescription:
      "Clipuri pentru social media, dezvoltare web, automatizări AI și tururi virtuale 360°: cele patru servicii ale studioului, explicate pe scurt.",
    title: "Patru servicii. Un singur partener *tehnic*.",
    intro: "Alege ce îți trebuie acum. Restul îl poți adăuga oricând, pe aceeași fundație.",
  },
  service: {
    problemsTitle: "Ce rezolvăm.",
    deliverablesTitle: "Ce primești.",
    calculatorTitle: "Calculează-ți prețul.",
    perTour: "per tur",
    demosTitle: "Demo-uri pe care le poți deschide.",
    fromPortfolio: "Din portofoliu.",
    socialImageAlt: "Clipuri și social media: de la 1.000 lei pe lună, Pilon Studio.",
    toursImageAlt: "Living din turul demonstrativ cu panorame 360° reale.",
  },
  portfolio: {
    metaTitle: "Portofoliu",
    metaDescription:
      "Proiecte construite de studio: platforma educațională easy2exam și tururi virtuale 360° demonstrative pentru imobiliare.",
    title: "Ce am *construit*.",
    open: "Vezi proiectul",
    intro:
      "Un produs propriu și tururi construite ca demonstrații: două din panorame 360° reale, două din fotografii. Le poți deschide pe toate și le poți încerca singur.",
  },
  project: {
    demoTitle: (title: string) => `${title} (demo)`,
    demoCaption: "Demonstrație, nu un proiect pentru un client.",
    ownCaption: "Proiect construit și administrat de fondatorul studioului.",
    photoCaption: (price: string) => ` Construit din fotografii. Un tur ca acesta costă ${price}.`,
    openTour: "Deschide turul",
    openSite: "Deschide site-ul",
    aboutTitle: "Despre proiect.",
    includes: "Ce include.",
    moreTitle: "Alte proiecte.",
  },
  about: {
    metaTitle: "Despre studio",
    metaDescription: `${site.name} este un studio tehnic condus de fondator, ${site.founder.name}: clipuri, website-uri, automatizări AI și tururi 360°.`,
    title: "Un studio tehnic, condus de *fondator*.",
    body: [
      `${site.name} este studioul lui ${site.founder.name}. Construim website-uri, automatizări AI și tururi virtuale 360° pentru firme din România, cu securitatea gândită de la început.`,
      "Primul produs construit de fondator este easy2exam, o platformă interactivă pentru matematica de Evaluare Națională și Bacalaureat. Tururile 360° din portofoliu sunt demonstrații construite în studio, pe care le poți deschide chiar acum.",
      "Când lucrezi cu noi, vorbești direct cu cel care scrie codul. Fără intermediari, fără promisiuni pe care nu le putem arăta.",
    ],
    founder: "Fondator",
    writeDirect: "Scrie-i direct",
    principlesTitle: "Cum gândim.",
    principles: [
      {
        title: "Mic, cu intenție",
        body: "Un studio condus de fondator lucrează cu puține proiecte deodată. Fiecare primește atenția persoanei care îl construiește.",
      },
      {
        title: "Fapte, nu promisiuni",
        body: "Pe site găsești doar lucruri verificabile: proiecte pe care le poți deschide și servicii descrise exact cum sunt.",
      },
      {
        title: "Securitatea ca obicei",
        body: "Verificări automate, configurări sigure și nicio cheie secretă în cod, în fiecare proiect, de la prima zi.",
      },
    ],
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Programează o consultație: scrie-ne prin formular, pe WhatsApp, la telefon sau pe email.",
    title: "Programează o consultație.",
    lead: "Spune-ne pe scurt ce vrei să rezolvi. Îți răspundem cu câteva întrebări și stabilim o discuție.",
    consultationTitle: "Consultație gratuită",
    directTitle: "Sau scrie-ne direct",
    whatsapp: "WhatsApp",
    phone: "Telefon",
    email: "Email",
    emailFounder: "Direct cu fondatorul",
    nextTitle: "Ce urmează",
    next: [
      "1. Citim cererea și îți răspundem cu câteva întrebări.",
      "2. Stabilim o discuție scurtă, la telefon sau online.",
      "3. Primești o propunere scrisă, cu etape și cost.",
    ],
  },
  privacy: {
    metaTitle: "Politica de confidențialitate",
    metaDescription: `Cum folosește ${site.name} datele trimise prin formularul de contact.`,
    title: "Politica de confidențialitate",
    updatedLabel: "Ultima actualizare",
    dateLocale: "ro-RO",
    whoTitle: "Cine prelucrează datele",
    whoBody: (controller: string) => `Operatorul datelor este ${controller}. Ne poți scrie oricând la`,
    sections: [
      {
        title: "Ce date colectăm",
        body: "Doar ce ne trimiți prin formularul de contact: nume, email, telefon (opțional), serviciul care te interesează și mesajul. Site-ul nu folosește cookie-uri de analiză sau de publicitate.",
      },
      {
        title: "De ce și pe ce bază",
        body: "Folosim datele ca să-ți răspundem și să pregătim o eventuală ofertă, la cererea ta (art. 6 alin. 1 lit. b din GDPR, demersuri înaintea unui contract), pe baza acordului pe care îl dai în formular.",
      },
      {
        title: "Cine mai are acces",
        list: [
          "furnizorul de email care ne livrează mesajul (Resend);",
          "Cloudflare Turnstile, care verifică dacă formularul e trimis de un om;",
          "furnizorul de găzduire al site-ului.",
        ],
        body: "Nu vindem și nu închiriem datele nimănui.",
      },
      {
        title: "Cât timp le păstrăm",
        body: "Cât durează discuția despre cererea ta și, dacă nu ajungem la o colaborare, cel mult 12 luni după ultimul mesaj. Apoi le ștergem.",
      },
      {
        title: "Drepturile tale",
        body: "Poți cere oricând acces la date, corectarea sau ștergerea lor, restricționarea prelucrării ori portabilitatea lor, și te poți opune prelucrării. Scrie-ne la adresa de mai sus. Ai și dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP).",
      },
    ] as { title: string; body: string; list?: string[] }[],
  },
};
