// Portfolio entries. Demos are labelled as demos; the founder's own product is labelled as such.
// No client names, results or testimonials unless they are real and approved.

import { tourHosts } from "@/config/tours";

export type Project = {
  slug: string;
  title: string;
  kind: "Proiect propriu" | "Demo";
  service: string;
  summary: string;
  image: { src: string; width: number; height: number; alt: string };
  url: string;
  embeddable: boolean;
  /** Tours only: real 360° panoramas, or the cheaper presentation built from ordinary photos. */
  tour?: { source: "panorame" | "fotografii"; price: string };
  body: string[];
  built: string[];
};

const photoTourPrice = "150–200 lei";

/** "Tururi virtuale 360° · Demo · din fotografii, 150–200 lei": the line above a project's title. */
export function projectMeta(p: Project) {
  const parts = [p.service, p.kind];
  if (p.tour) parts.push(`${p.tour.source === "fotografii" ? "din fotografii" : "panorame 360° reale"}, ${p.tour.price}`);
  return parts.join(" · ");
}

export const projects: Project[] = [
  {
    slug: "easy2exam",
    title: "easy2exam",
    kind: "Proiect propriu",
    service: "Dezvoltare web",
    summary:
      "Platformă educațională interactivă pentru matematica de Evaluare Națională și Bacalaureat.",
    image: {
      src: "/work/easy2exam.webp",
      width: 1200,
      height: 630,
      alt: "Pagina easy2exam: „Matematica, pe înțelesul tău”, cu un exercițiu interactiv de adunare a fracțiilor.",
    },
    url: "https://www.easy2exam.ro",
    embeddable: false,
    body: [
      "easy2exam este platforma construită de fondatorul studioului pentru elevii care se pregătesc la matematică pentru Evaluarea Națională și Bacalaureat.",
      "Lecțiile sunt explicate pas cu pas, urmate de exerciții interactive în care elevul rezolvă singur și primește imediat răspunsul.",
    ],
    built: ["Lecții structurate pe capitole", "Exerciții interactive cu verificare imediată", "Design adaptat pentru telefon"],
  },
  {
    slug: "tur-interactiv",
    title: "Tur interactiv cu panorame reale",
    kind: "Demo",
    service: "Tururi virtuale 360°",
    summary: "Tur 360° adevărat, construit din panorame reale: te rotești liber în fiecare cameră.",
    image: {
      src: "/work/tur-interactiv-living.webp",
      width: 960,
      height: 600,
      alt: "Living cu perete de piatră și canapele, din turul interactiv demonstrativ.",
    },
    url: `${tourHosts.turInteractiv}/#living/288`,
    embeddable: true,
    tour: { source: "panorame", price: "de la 400 lei" },
    body: [
      "O demonstrație a tehnologiei de tur interactiv, construită din panorame reale: vizitatorul se rotește liber în fiecare cameră și trece în următoarea.",
    ],
    built: ["Panorame 360° reale", "Rotire liberă în fiecare cameră", "Trecere între camere"],
  },
  {
    slug: "restaurant-rezervari",
    title: "Restaurant: tur 360° cu rezervare la masă",
    kind: "Demo",
    service: "Tururi virtuale 360°",
    summary:
      "Tur din panorame 360° reale: clientul intră în restaurant din telefon, își alege masa și o rezervă pe loc. După vizită, poate lăsa o recenzie.",
    image: {
      src: "/work/restaurant-sala.webp",
      width: 1600,
      height: 1000,
      alt: "Sala restaurantului din turul demo: masă lungă de lemn cu bancă, scaune împletite și ferestre mari spre grădină.",
    },
    url: `${tourHosts.restaurant}/?v=grupuri#day/222`,
    embeddable: true,
    tour: { source: "panorame", price: "preț personalizat" },
    body: [
      "Clientul vede restaurantul înainte să vină: sala, lumina, priveliștea și unde e așezată fiecare masă, ziua și seara.",
      "Alege data, ora și câte persoane sunt. Turul arată doar mesele potrivite (pentru un grup de 6, doar mesele de 6) și marchează direct ce e liber și ce e ocupat.",
      "Rezervarea se face din tur, pe masa aleasă, fără telefoane și fără „vă sunăm noi”. După vizită, clientul primește invitația să lase o recenzie.",
      "Turul e construit din panorame 360° reale. Prețul e personalizat: îl stabilim după prima discuție, în funcție de spațiu și de ce vrei să includă (rezervări, recenzii).",
    ],
    built: [
      "Tur 360° din panorame reale, ziua și seara",
      "Mesele filtrate după numărul de persoane",
      "Disponibilitate vizibilă pe fiecare masă",
      "Rezervare direct din tur",
      "Recenzii după vizită",
    ],
  },
  {
    slug: "penthouse-herastrau",
    title: "Penthouse Herăstrău",
    kind: "Demo",
    service: "Tururi virtuale 360°",
    summary: "Prezentare interactivă pe două niveluri, cu terasă, construită din fotografii, ca demonstrație.",
    image: {
      src: "/work/herastrau-terasa.webp",
      width: 1448,
      height: 1086,
      alt: "Terasa penthouse-ului din turul demo Herăstrău, cu mobilier de exterior și vedere spre oraș.",
    },
    url: `${tourHosts.herastrau}/#intrare`,
    embeddable: true,
    tour: { source: "fotografii", price: photoTourPrice },
    body: [
      "O prezentare demonstrativă, construită din fotografii, pentru o proprietate pe două niveluri: vizitatorul pornește de la intrare și trece pe rând prin camere și pe terasă.",
      "Demonstrația arată cum poate fi prezentată o proprietate premium înainte de prima vizionare.",
    ],
    built: ["Navigare cameră cu cameră", "Două niveluri legate în același tur", "Funcționează pe telefon și desktop"],
  },
  {
    slug: "aviatorilor-parter",
    title: "Aviatorilor, parter cu grădină",
    kind: "Demo",
    service: "Tururi virtuale 360°",
    summary: "Prezentare interactivă pentru un apartament la parter, cu grădină, construită din fotografii, ca demonstrație.",
    image: {
      src: "/work/aviatorilor-living.webp",
      width: 1600,
      height: 1200,
      alt: "Living modern din turul demo Aviatorilor: canapea bej, masă de dining și perdele lungi.",
    },
    url: `${tourHosts.aviatorilor}/`,
    embeddable: true,
    tour: { source: "fotografii", price: photoTourPrice },
    body: [
      "Un tur demonstrativ pentru un apartament la parter cu grădină, construit din fotografii, gândit pentru cumpărătorii care vor să vadă legătura dintre interior și exterior.",
    ],
    built: ["Prezentare cameră cu cameră", "Legătura cu grădina vizibilă", "Link gata de pus în anunț"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
