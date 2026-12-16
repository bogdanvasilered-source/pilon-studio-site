// English portfolio entries: the same projects, slugs and pictures as content/ro/projects.ts.
// `kind` and `tour.source` are internal values shared with the Romanian file; what visitors read
// comes from `projectMeta` below and from the interface copy.

import { tourHosts } from "@/config/tours";
import type { Project } from "../ro/projects";

export type { Project } from "../ro/projects";

const photoTourPrice = "$150–250";

/** "360° virtual tours · Demo · from photos, priced per project": the line above a project’s title. */
export function projectMeta(p: Project) {
  const parts = [p.service, p.kind === "Demo" ? "Demo" : "Own product"];
  if (p.tour) parts.push(`${p.tour.source === "fotografii" ? "from photos" : "real 360° panoramas"}, ${p.tour.price}`);
  return parts.join(" · ");
}

export const projects: Project[] = [
  {
    slug: "easy2exam",
    title: "easy2exam",
    kind: "Proiect propriu",
    service: "Web development",
    summary: "An interactive learning platform for math, built for Romania’s National Evaluation and Baccalaureate exams.",
    image: {
      src: "/work/easy2exam.webp",
      width: 1200,
      height: 630,
      alt: "The easy2exam home page, headed “Matematica, pe înțelesul tău” (math, made easy to understand), with an interactive exercise on adding fractions.",
    },
    url: "https://www.easy2exam.ro",
    embeddable: false,
    body: [
      "easy2exam is the platform the studio’s founder built for students preparing for the math part of Romania’s National Evaluation and Baccalaureate exams.",
      "Lessons are explained step by step, followed by interactive exercises where students solve problems on their own and get the answer right away.",
    ],
    built: ["Lessons organized by chapter", "Interactive exercises with instant checking", "Designed for phones"],
  },
  {
    slug: "tur-interactiv",
    title: "Interactive tour with real panoramas",
    kind: "Demo",
    service: "360° virtual tours",
    summary: "A true 360° tour built from real panoramas: you can look around freely in every room.",
    image: {
      src: "/work/tur-interactiv-living.webp",
      width: 960,
      height: 600,
      alt: "Living room with a stone wall and sofas, from the interactive demo tour.",
    },
    url: `${tourHosts.turInteractiv}/#living/288`,
    embeddable: true,
    tour: { source: "panorame", price: "priced per project" },
    body: [
      "A demo of the interactive tour technology, built from real panoramas: visitors look around freely in each room and move on to the next.",
    ],
    built: ["Real 360° panoramas", "Free rotation in every room", "Moving between rooms"],
  },
  {
    slug: "restaurant-rezervari",
    title: "Restaurant: 360° tour with table booking",
    kind: "Demo",
    service: "360° virtual tours",
    summary:
      "A tour built from real 360° panoramas: guests walk into the restaurant from their phone, pick a table and book it on the spot. After the visit, they can leave a review.",
    image: {
      src: "/work/restaurant-sala.webp",
      width: 1600,
      height: 1000,
      alt: "The dining room in the demo tour: a long wooden table with a bench, wicker chairs and large windows onto the garden.",
    },
    url: `${tourHosts.restaurant}/?v=grupuri#day/222`,
    embeddable: true,
    tour: { source: "panorame", price: "custom pricing" },
    body: [
      "Guests see the restaurant before they come: the room, the light, the view and where each table sits, by day and by night.",
      "They choose the date, the time and how many people are coming. The tour shows only the tables that fit (for a group of 6, only the tables for 6) and marks which are free and which are taken.",
      "The booking happens inside the tour, on the chosen table, with no phone calls and no “we’ll call you back”. After the visit, the guest gets an invitation to leave a review.",
      "The tour is built from real 360° panoramas. Pricing is custom: we set it after the first conversation, based on the space and what you want included (bookings, reviews).",
    ],
    built: [
      "360° tour from real panoramas, by day and by night",
      "Tables filtered by party size",
      "Availability shown on every table",
      "Booking straight from the tour",
      "Reviews after the visit",
    ],
  },
  {
    slug: "penthouse-herastrau",
    title: "Herăstrău Penthouse",
    kind: "Demo",
    service: "360° virtual tours",
    summary: "An interactive presentation over two levels, with a terrace, built from photos as a demo.",
    image: {
      src: "/work/herastrau-terasa.webp",
      width: 1448,
      height: 1086,
      alt: "The penthouse terrace in the Herăstrău demo tour, with outdoor furniture and a view over the city.",
    },
    url: `${tourHosts.herastrau}/#intrare`,
    embeddable: true,
    tour: { source: "fotografii", price: photoTourPrice },
    body: [
      "A demo presentation, built from photos, of a property on two levels: visitors start at the entrance and move through the rooms one by one, then out onto the terrace.",
      "The demo shows how a premium property can be presented before the first viewing.",
    ],
    built: ["Room-by-room navigation", "Two levels joined in one tour", "Works on phone and desktop"],
  },
  {
    slug: "aviatorilor-parter",
    title: "Aviatorilor, ground floor with garden",
    kind: "Demo",
    service: "360° virtual tours",
    summary: "An interactive presentation of a ground-floor apartment with a garden, built from photos as a demo.",
    image: {
      src: "/work/aviatorilor-living.webp",
      width: 1600,
      height: 1200,
      alt: "Modern living room in the Aviatorilor demo tour: a beige sofa, a dining table and long curtains.",
    },
    url: `${tourHosts.aviatorilor}/`,
    embeddable: true,
    tour: { source: "fotografii", price: photoTourPrice },
    body: [
      "A demo tour of a ground-floor apartment with a garden, built from photos, made for buyers who want to see how the inside connects to the outside.",
    ],
    built: ["Room-by-room presentation", "The connection to the garden in view", "A link ready to add to your listing"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
