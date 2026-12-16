// English service copy. Same slugs, structure and facts as content/ro/services.ts; prices stay
// Prices are the US ones, in dollars (approved 25 November 2026), with the launch offer for the first 5 clients. Every claim must stay verifiable.

import type { Service } from "../ro/services";

export type { Faq, Service, ServiceSlug } from "../ro/services";

export const services: Service[] = [
  {
    slug: "automatizari-ai",
    name: "AI automation",
    nameInSentence: "AI automation",
    headline: "Repetitive work that does *itself*.",
    summary: "AI agents and automated workflows that answer customers, qualify leads, book meetings and keep your CRM up to date.",
    metaTitle: "AI automation and conversational agents",
    metaDescription:
      "AI agents, chatbots and process automation for businesses: answering customers, qualifying leads, booking appointments and connecting your CRM.",
    valueProposition:
      "We build AI assistants and automated workflows around the apps you already use, so your team can look after customers instead of copying data from one place to another.",
    problems: [
      "Messages that come in during the evening or at the weekend go unanswered until the next day.",
      "The same questions get the same answer, typed out by hand, dozens of times a week.",
      "Customer data is copied by hand between email, forms, spreadsheets and the CRM.",
      "Enquiries that aren’t a fit take up as much of your time as the good ones.",
    ],
    deliverables: [
      {
        title: "AI assistant on your website or WhatsApp",
        detail: "Answers from your company’s own information and hands the conversation to a person when it doesn’t know.",
      },
      {
        title: "Lead qualification and booking",
        detail: "The right questions before the meeting, then a booking straight into your calendar.",
      },
      {
        title: "Integration with your CRM",
        detail: "Contacts and conversations land on their own where you already work.",
      },
      {
        title: "Workflows between apps",
        detail: "Email, forms, spreadsheets and notifications connected to each other, with no copying by hand.",
      },
      {
        title: "Review requests",
        detail: "After a visit or a job, the customer automatically gets an invitation to leave a review.",
      },
      {
        title: "Reminders and rebooking for service businesses",
        detail: "Customers get a message when their service or maintenance is due and can rebook right away.",
      },
      {
        title: "Documentation and handover",
        detail: "You know what each automation does and how to pause or change it.",
      },
    ],
    process: [
      { title: "We map the process", detail: "We write down today’s steps and pick a single one to automate first." },
      { title: "We build a first version", detail: "You test it on real cases, within limits we agree on together." },
      { title: "Supervised launch", detail: "We follow the first conversations and fine-tune the answers." },
      { title: "We grow it step by step", detail: "We add the next workflow only once the first one runs well." },
    ],
    faq: [
      {
        q: "Do I have to change the apps I use?",
        a: "No. We start from what you already have and connect only what’s needed.",
      },
      {
        q: "What happens when the assistant doesn’t know the answer?",
        a: "It hands the conversation to a person and lets you know. Before launch, we agree together on which questions it answers and which it doesn’t.",
      },
      {
        q: "Does my customers’ data end up with third parties?",
        a: "We tell you exactly which services process the data and choose GDPR-compliant options. Nothing gets connected without your approval.",
      },
      {
        q: "How much does it cost and how long does it take?",
        a: "It depends on how many systems we connect. After the first conversation you get a written estimate, with the stages and the timeline.",
      },
    ],
    cta: {
      title: "Which task would you like to stop doing by hand?",
      body: "Walk us through the process and we’ll show you what can be automated safely.",
    },
  },
  {
    slug: "dezvoltare-web",
    name: "Web development",
    nameInSentence: "web development",
    headline: "Fast, clear websites that are easy to *find*.",
    summary: "Business websites, landing pages and web apps, built to load fast and bring in enquiries.",
    metaTitle: "Web development: websites, landing pages and web apps",
    metaDescription:
      "Modern websites, landing pages and web apps for businesses: fast on mobile, optimized for Google and built with security included.",
    valueProposition:
      "We build websites that say what you offer within seconds, load fast on phones and belong to you: code, domain and accounts in your company’s name.",
    problems: [
      "Your current site loads slowly on phones and visitors leave.",
      "Visitors don’t understand what you offer within the first few seconds.",
      "You can’t change a line of text without calling someone.",
      "Your site doesn’t show up on Google for what you actually do.",
    ],
    deliverables: [
      { title: "Business website", detail: "Clear pages in Romanian and, on request, in English." },
      { title: "Landing pages", detail: "One page, one offer, one next step for the visitor." },
      { title: "Web apps", detail: "Custom tools, from smart forms to internal dashboards." },
      { title: "Refreshing an existing site", detail: "We keep what works and rebuild what gets in your way." },
      { title: "Speed and technical SEO", detail: "Core Web Vitals, a sound structure and structured data for search engines." },
    ],
    process: [
      { title: "We clarify the goal", detail: "Who the site is for and what the visitor should do." },
      { title: "Structure and design", detail: "You see the pages before we write any code." },
      { title: "Build and testing", detail: "We test on phone and desktop, plus speed, accessibility and security." },
      { title: "Launch and handover", detail: "Domain, HTTPS and access to everything, in your name." },
    ],
    faq: [
      {
        q: "What technology do you use?",
        a: "Usually Next.js and TypeScript, for speed and security. We choose the technology to fit the project, not the other way around.",
      },
      {
        q: "Can I edit the text myself?",
        a: "Yes, if you need to. We add a simple way to edit the pages that change often.",
      },
      {
        q: "Who owns the website at the end?",
        a: "You do. The code, the domain and the hosting accounts are in your name.",
      },
      {
        q: "Do you also handle maintenance?",
        a: "Optionally. We can update dependencies and check security regularly, or hand everything over to you, fully documented.",
      },
    ],
    cta: {
      title: "Is your website not pulling its weight?",
      body: "Send us the link and we’ll tell you what we’d change first.",
    },
  },
  {
    slug: "tururi-virtuale-360",
    name: "360° virtual tours",
    nameInSentence: "360° virtual tours",
    headline: "Step inside. *Before* you step inside.",
    summary:
      "Interactive 360° tours, property presentations and bookings straight from the tour, with WhatsApp and calls one click away. From photos, $150–250.",
    metaTitle: "360° virtual tours for real estate",
    metaDescription:
      "Interactive 360° virtual tours for real estate agencies and owners: digital presentations, interactive floor plans and direct contact via WhatsApp or phone.",
    valueProposition:
      "Buyers see the property room by room on their phone and contact you straight from the tour when they’re ready for a viewing.",
    problems: [
      "Viewings with the wrong buyers eat up whole days.",
      "Listing photos don’t show how the rooms connect.",
      "Buyers from another city or from abroad can’t come over quickly.",
      "Your listing looks just like the dozens of listings next to it.",
    ],
    deliverables: [
      { title: "Interactive 360° tour", detail: "Move from room to room, on phone or desktop." },
      { title: "Dedicated property page", detail: "A page of its own, with the details that matter." },
      { title: "Interactive floor plan", detail: "The floor plan, linked to the rooms in the tour." },
      { title: "WhatsApp and direct calls", detail: "Contact buttons right inside the tour, at the right moment." },
      { title: "One link for everywhere", detail: "Put it in your listing, on your website, on social media, or send it on WhatsApp." },
      {
        title: "Bookings straight from the tour",
        detail: "For restaurants and event venues: guests pick their table or spot in the tour and book it on the spot.",
      },
    ],
    pricing: {
      title: "Prices",
      groups: [
        {
          title: "Tour from photos",
          detail: "We start from ordinary photos of the property and link them into an interactive presentation, room by room.",
          tiers: [{ label: "Presentation from photos", price: "$150–250" }],
        },
      ],
      notes: [
        "Hosting: $10 per property a month, while the tour is online.",
        "Launch offer: the first 5 clients in the US pay half, on every service, for as long as they stay with us.",
        "Tours with real 360° panoramas are shot in Romania only.",
      ],
    },
    process: [
      { title: "Shoot", detail: "We agree which rooms go into the tour and how they connect." },
      { title: "We build the tour", detail: "The order of the rooms, the links between them and the contact points." },
      { title: "Phone check", detail: "We test on small screens, where most buyers look." },
      { title: "Publishing", detail: "You get the link, ready to add to your listings." },
    ],
    faq: [
      {
        q: "Do I need a 360° camera?",
        a: "No. The tour from photos starts from ordinary pictures. Tours with real 360° panoramas, where we bring the camera, are shot in Romania only.",
      },
      {
        q: "Where is the tour hosted?",
        a: "On a link of its own that opens straight in the browser, with no apps to install.",
      },
      {
        q: "Can I see an example?",
        a: "Yes. Our demos are below, including a restaurant where you can book a table straight from the tour.",
      },
      {
        q: "Does it work for a house, not just apartments?",
        a: "Yes. The tour follows the property, however many floors or rooms it has.",
      },
    ],
    cta: {
      title: "Got a property to show?",
      body: "Send us a few details and we’ll tell you what the tour would look like.",
    },
  },
  {
    slug: "social-media",
    name: "Short videos & social media",
    nameInSentence: "short videos and social media",
    headline: "Videos that bring people to your *door*.",
    summary:
      "Short vertical videos for Facebook, Instagram, TikTok and a fourth platform of your choice, made from your listings and photos, then scheduled and tracked by us. From $1,250 a month, on a contract of 2 months or more.",
    metaTitle: "Short videos and social media for real estate and local businesses",
    metaDescription:
      "Vertical videos for Facebook, Instagram, TikTok and a fourth platform of your choice, made from your photos and listings: scheduling, comment replies and a monthly report. From $1,250 a month.",
    valueProposition:
      "Send us your photos or the listing link, and we make the videos, post them at the right times, reply to comments and show you the numbers every month. You don’t film or edit a thing.",
    problems: [
      "Your listings sit on a single portal, buried among hundreds of others.",
      "You don’t have time to film, edit and post consistently.",
      "Your account posts rarely, and comments go unanswered for days.",
      "You don’t know which videos reached people and what’s worth repeating.",
    ],
    deliverables: [
      {
        title: "Videos from your photos and listings",
        detail: "We turn each listing into a short vertical tour, without you filming anything.",
      },
      {
        title: "Text plus music or an AI voice",
        detail: "Every video has on-screen text and music, or an AI voice that says what matters.",
      },
      {
        title: "Posting at the right times",
        detail: "We post when your audience is online, on every platform you choose.",
      },
      {
        title: "Comment replies",
        detail: "We reply on your behalf every 3 days, or daily on the large package. Questions about price and viewings are passed to you.",
      },
      {
        title: "Algorithm analysis",
        detail: "Every 2–3 days we check which length, topics and opening lines work in your field, and adapt the next videos.",
      },
      {
        title: "Monthly report",
        detail: "Views, shares and messages in a short report, with the real numbers from your accounts.",
      },
    ],
    process: [
      { title: "You send us the material", detail: "Photos, the listing link or the products you want to show." },
      { title: "We make the videos", detail: "You see the first ones before posting starts." },
      { title: "We post and reply", detail: "We schedule at good times and reply to comments." },
      { title: "Report and adjustments", detail: "At the end of the month you see the numbers and we change what isn’t working." },
    ],
    faq: [
      {
        q: "Do I have to film anything?",
        a: "No. We work from your photos or links. If you also have filmed footage, we’re happy to use it.",
      },
      {
        q: "Who owns the accounts?",
        a: "You do. The accounts stay in your name, and we only get the access we need to post.",
      },
      {
        q: "What if a video doesn’t perform?",
        a: "We change the opening or the format and test again. We don’t keep repeating what doesn’t work.",
      },
      {
        q: "How does the collaboration end?",
        a: "The base prices are for a contract of 2 months or more, which ends when both sides agree. You can also take a fixed one-month contract, for $200 extra.",
      },
    ],
    cta: {
      title: "Got listings or products to show?",
      body: "Send us the photos or the link and we’ll tell you what the first videos would look like.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
