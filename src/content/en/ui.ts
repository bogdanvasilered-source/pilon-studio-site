// English interface copy. Same shape as content/ro/ui.ts; prices on the English site are in US dollars (content/en/social.ts).

import { site } from "@/config/site";
import type * as Ro from "../ro/ui";

export const chrome: typeof Ro.chrome = {
  skipToContent: "Skip to content",
  homeLabel: `${site.name}, home page`,
  nav: [
    { href: "/services", label: "Services" },
    { href: "/services/social-media", label: "Videos" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  mainNav: "Main",
  mobileNav: "Main, mobile",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  consultation: "Free consultation",
  language: "Site language",
  // The video preferences form exists in Romanian only and is not linked from the English pages.
  footerTagline: "A founder-led digital studio. Videos, websites, AI automation and 360° tours.",
  footerServices: "Services",
  footerStudio: "Studio",
  footerContact: "Contact",
  privacy: "Privacy policy",
  terms: "Terms and conditions",
  whatsappLabel: "Message us on WhatsApp (opens in a new tab)",
};

export const common: typeof Ro.common = {
  newTab: " (opens in a new tab)",
  booking: "Book a free consultation",
  consultationPitch:
    "We’ll set up a free consultation together: we look at the problems in your business and agree on the next steps, to see how we can work together.",
  ctaTitle: "Let’s see what we can build together.",
  ctaMeta: "Free · online or by phone · no obligation",
  ctaWhatsapp: "Write to us",
  breadcrumb: "Breadcrumb",
  home: "Home",
  kind: { "Proiect propriu": "own product", Demo: "demo" },
  step: "Step",
  processTitle: "How we work.",
  faqTitle: "Frequently asked questions.",
};

export const tourEmbed: typeof Ro.tourEmbed = {
  start: "Start the 360° tour",
  iframeTitle: "Interactive demo",
};

export const clipPlayer: typeof Ro.clipPlayer = {
  pause: "Pause the video",
  play: "Play the video",
  unmute: "Turn the video’s sound on",
  mute: "Turn the video’s sound off",
  listen: "Listen",
  soundOn: "Sound on",
};

export const compareSlider: typeof Ro.compareSlider = {
  before: "Before",
  after: "After",
  label: "Compare the photo before and after retouching",
};

export const serviceVisual: typeof Ro.serviceVisual = {
  webLabel: "easy2exam.ro · own product",
  tourLabel: "Herăstrău Penthouse · photo-based presentation · demo",
  demoBadge: "Demo",
  chat: {
    label: "Example conversation · WhatsApp assistant",
    client: "Client: ",
    bot: "Assistant: ",
    note: "Illustrative example, not a real conversation.",
    messages: [
      { from: "client", text: "Good evening, is the apartment on Aviatorilor still available?" },
      { from: "bot", text: "Yes, it is. Shall I book you a viewing? I have Thursday at 5 pm or Friday at 11 am." },
      { from: "client", text: "Thursday at 5 pm, please." },
      { from: "bot", text: "Done, you’re booked for Thursday at 5 pm. You’ll get the confirmation and the address on WhatsApp." },
    ],
  },
};

// "A", "A and B", "A, B, and C".
function joinNames(names: string[]) {
  if (names.length < 3) return names.join(" and ");
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

export const priceCalculator: typeof Ro.priceCalculator = {
  clipsLegend: "How many videos a month",
  clipsUnit: " videos",
  platformsLegend: "4 platforms included: these 3, plus one of your choice",
  alwaysIncluded: "included",
  fourthLegend: "+ a 4th platform of your choice (YouTube Shorts, LinkedIn or Pinterest)",
  contractLegend: "For how long",
  yourPrice: "Your price",
  perMonth: "per month",
  includedTitle: "What you get",
  cta: "I want this package",
  ctaNewTab: " (opens your email app)",
  joinNames,
  clipsLine: (clips, rhythm) => `${clips} videos a month: ${rhythm}`,
  platformsLine: (names) => `On ${joinNames(names)}`,
  message: ({ clips, names, long, price, launch }) =>
    `Hello! I’m interested in the video package: ${clips} videos a month on ${joinNames(names)}, ${
      long ? "with a contract of at least 2 months, until both sides agree to end it" : "on a fixed one-month term"
    } (${price} a month${launch ? `, or ${launch} with the launch offer for the first 5 clients` : ""}).`,
};

export const contactForm: typeof Ro.contactForm = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  optional: "optional",
  service: "What can we help you with?",
  chooseService: "Choose a service",
  otherService: "Something else, or not sure yet",
  message: "Message",
  messageHint: "what you’d like to solve, in a few words",
  consentBefore: "I agree that my details may be used to reply to this request, in line with the",
  consentLink: "privacy policy",
  sending: "Sending…",
  send: "Send message",
  noScript: "This form needs JavaScript to send your message. Turn it on, or write to us by email.",
  successTitle: "Message sent.",
  successBody: "We’ve received your request and will get back to you as soon as we can. If it’s urgent, write to us by email.",
};

export const contactMessages: typeof Ro.contactMessages = {
  tooFast: "Your message wasn’t sent. Please wait 3 seconds and try again.",
  dryRun: "This form is in test mode. Your message wasn’t sent.",
  nameMin: "Please enter your name.",
  nameMax: "That name is too long.",
  emailInvalid: "Please enter a valid email address.",
  emailMax: "That email address is too long.",
  phoneMax: "That phone number is too long.",
  phoneFormat: "The number can only contain digits, spaces and +.",
  service: "Please choose a service.",
  messageMin: "Tell us in a few words what you’d like to solve.",
  messageMax: "That message is too long.",
  consent: "We need your consent to be able to reply.",
  rateLimited: "You’ve sent several messages in a short time. Please try again in a few minutes.",
  invalid: "Please check the highlighted fields.",
  turnstile: "The spam check didn’t go through. Please retry it and send again.",
  generic: "We couldn’t send your message. Please try again in a few minutes or write to us by email.",
};

export const pages: typeof Ro.pages = {
  home: {
    absoluteTitle: `${site.name} · Videos from your listings, websites and automation`,
    metaTitle: "Videos from your listings, websites and automation",
    metaDescription:
      "A founder-led digital studio in Romania: social media videos, websites, AI automation and 360° virtual tours for real-estate agencies and local businesses.",
    openTour: "Open the tour",
    learnMore: (name) => `Learn more about ${name}`,
    priceLink: "Work out the price of videos",
    clipsRegion: "Real videos, in phone format",
  },
  services: {
    metaTitle: "Services",
    metaDescription:
      "Short videos for social media, web development, AI automation and 360° virtual tours: the studio’s four services, explained briefly.",
    title: "Four services. One *technical* partner.",
    intro: "Pick what you need now. You can add the rest anytime, on the same foundation.",
  },
  service: {
    problemsTitle: "What we solve.",
    deliverablesTitle: "What you get.",
    calculatorTitle: "Work out your price.",
    perTour: "per tour",
    demosTitle: "Demos you can open.",
    fromPortfolio: "From the portfolio.",
    socialImageAlt: "Short videos and social media, Pilon Studio.",
    toursImageAlt: "Living room from the demo tour built from real 360° panoramas.",
  },
  portfolio: {
    metaTitle: "Portfolio",
    metaDescription:
      "Work built by the studio: the easy2exam learning platform and demo 360° virtual tours for real estate.",
    title: "What we’ve *built*.",
    open: "View the project",
    intro:
      "One product of our own and tours built as demos: two from real 360° panoramas, two from photos. You can open every one of them and try it yourself.",
  },
  project: {
    demoTitle: (title) => `${title} (demo)`,
    demoCaption: "A demo, not a client project.",
    ownCaption: "Built and run by the studio’s founder.",
    photoCaption: (price) => ` Built from photos. A tour like this costs ${price}.`,
    openTour: "Open the tour",
    openSite: "Open the site",
    aboutTitle: "About the project.",
    includes: "What’s included.",
    moreTitle: "More work.",
  },
  about: {
    metaTitle: "About the studio",
    metaDescription: `${site.name} is a founder-led technical studio run by ${site.founder.name}: videos, websites, AI automation and 360° tours.`,
    title: "A technical studio, led by its *founder*.",
    body: [
      `${site.name} is the studio of ${site.founder.name}. We build websites, AI automation and 360° virtual tours for businesses in Romania, with security built in from the start.`,
      "The founder’s first product is easy2exam, an interactive platform for the math exams Romanian students take at the end of middle school and high school (the National Evaluation and the Baccalaureate). The 360° tours in the portfolio are demos built in the studio, and you can open them right now.",
      "When you work with us, you talk directly to the person who writes the code. No middlemen, no promises we can’t show you.",
    ],
    founder: "Founder",
    writeDirect: "Write to him directly",
    principlesTitle: "How we think.",
    principles: [
      {
        title: "Small, on purpose",
        body: "A founder-led studio takes on only a few projects at a time. Each one gets the attention of the person building it.",
      },
      {
        title: "Facts, not promises",
        body: "On this site you’ll only find things you can check: projects you can open and services described exactly as they are.",
      },
      {
        title: "Security as a habit",
        body: "Automated checks, secure settings and no secret keys in the code, in every project, from day one.",
      },
    ],
  },
  contact: {
    metaTitle: "Contact",
    metaDescription: "Book a consultation: write to us through the form or by email.",
    title: "Book a consultation.",
    lead: "Tell us briefly what you’d like to solve. We’ll reply with a few questions and set up a call.",
    consultationTitle: "Free consultation",
    directTitle: "Or reach us directly",
    whatsapp: "WhatsApp",
    phone: "Phone",
    email: "Email",
    emailFounder: "Straight to the founder",
    nextTitle: "What happens next",
    next: [
      "1. We read your request and reply with a few questions.",
      "2. We set up a short call, by phone or online.",
      "3. You get a written proposal, with stages and cost.",
    ],
  },
  privacy: {
    metaTitle: "Privacy policy",
    metaDescription: `How ${site.name} uses the data sent through the contact form.`,
    title: "Privacy policy",
    updatedLabel: "Last updated",
    dateLocale: "en-US",
    whoTitle: "Who processes the data",
    whoBody: (controller) => `The data controller is ${controller}. You can write to us anytime at`,
    sections: [
      {
        title: "What data we collect",
        body: "Only what you send us through the contact form: your name, email, phone number (optional), the service you’re interested in and your message. This site uses no analytics or advertising cookies.",
      },
      {
        title: "Why, and on what basis",
        body: "We use the data to reply to you and to prepare a possible offer, at your request (Article 6(1)(b) GDPR, steps taken before entering into a contract), based on the consent you give in the form.",
      },
      {
        title: "Who else has access",
        list: [
          "the email provider that delivers your message to us (Resend);",
          "Cloudflare Turnstile, which checks that the form is sent by a person;",
          "the site’s hosting provider.",
        ],
        body: "We don’t sell or rent your data to anyone.",
      },
      {
        title: "How long we keep it",
        body: "For as long as the conversation about your request lasts and, if we don’t end up working together, for at most 12 months after the last message. Then we delete it.",
      },
      {
        title: "Your rights",
        body: "You can ask at any time to access your data, have it corrected or deleted, restrict its processing or receive it in a portable format, and you can object to its processing. Write to us at the address above. You also have the right to lodge a complaint with the Romanian data protection authority (ANSPDCP, Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal).",
      },
    ],
  },
};

/** The 404 page stays in Romanian; this line points English visitors home. */
export const notFound = {
  text: "Looking for the English site?",
  link: "Go to the English home page",
};
