import type * as Ro from "../ro/home";

// In headlines, *one word* between asterisks is set in italic. At most one per headline.

export const hero: typeof Ro.hero = {
  headline: "Videos from your listings, posted *for* you.",
  subheadline:
    "We take the photos from your listing, retouch them, edit the video and post it on TikTok, Instagram and Facebook. Besides videos, we build websites, automation and 360° tours.",
  secondaryCta: "See the numbers",
};

// Views over 28 days, as each network's own app showed them on 22 November 2026.
export const results: typeof Ro.results = {
  title: "The last 28 days, in *numbers*.",
  intro:
    "Views over the last 28 days on the accounts we run, read on 22 November 2026 in each network’s own app. We have worked with all three agencies since November 2026.",
  readOn: "read on 22 Nov 2026",
  figures: [
    { client: "gofman", value: "75.3K", label: "views on TikTok", period: "24 Oct–20 Nov 2026", source: "TikTok Studio" },
    { client: "agentie-bacau", value: "60,979", label: "views on the Facebook page", period: "25 Oct–21 Nov 2026", source: "Meta Business Suite" },
    { client: "agentie-bucuresti", value: "21K", label: "views on TikTok", period: "24 Oct–20 Nov 2026", source: "TikTok Studio" },
  ],
  note: "Figures from three accounts. They vary a lot from one account to the next, and we don’t promise them to another client. Agencies that haven’t given their consent yet appear without a name.",
};

export const clips: typeof Ro.clips = {
  intro:
    "Four videos posted between 10 and 13 November 2026, with their views in TikTok Studio on 20 November 2026. Tap a video to hear it.",
  viewsLabel: "views on TikTok",
  link: "How we make the videos",
  items: [
    {
      id: "gofman-ovidius",
      client: "gofman",
      title: "A new four-room flat in central Constanța",
      meta: "posted 12 Nov 2026 · 19 s",
      views: "3,074",
      alt: "Frame from the video: a new brick apartment building, with the Romanian caption “4 camere noi” and the location “Constanța · lângă Liceul Ovidius”.",
    },
    {
      id: "gofman-bratianu",
      client: "gofman",
      title: "An eight-room house in the Brătianu area",
      meta: "posted 10 Nov 2026 · 21 s",
      views: "2,984",
      alt: "Frame from the video: the front of a grey two-storey house, with the Romanian caption “Casă cu 8 camere” and the location “Constanța · Brătianu”.",
    },
    {
      id: "gofman-penthouse",
      client: "gofman",
      title: "A duplex penthouse in Tomis II",
      meta: "posted 11 Nov 2026 · 22 s",
      views: "1,770",
      alt: "Frame from the video: a bright living room with a large sofa and a chandelier, with the Romanian caption “150 m², living generos”.",
    },
    {
      id: "easy2exam-48x5",
      client: "easy2exam",
      title: "48 · 5 = ? The trick with 5",
      meta: "posted 13 Nov 2026 · 47 s",
      views: "45,471",
      alt: "Frame from the video: the question “48 · 5 = ?” with three answer options, on a dark background.",
    },
  ],
};

export const roadmap: typeof Ro.roadmap = {
  title: "From listing to video, step by *step*.",
  intro: "You give us the link to your website. The rest is our job.",
  steps: [
    { kind: "listing", title: "We take the listing from your website", body: "The photos, the price and the description, exactly as you published them. You send us nothing extra." },
    { kind: "retouch", title: "We retouch the photos", body: "Cleaner light and colour, without the logo over the picture. Drag the handle to compare." },
    { kind: "edit", title: "We edit the video", body: "A vertical tour with a title, on-screen text and music or voice. Tap the video to hear it." },
    { kind: "schedule", title: "We schedule and post", body: "On every network you chose, every week. You don’t press anything." },
    {
      kind: "report",
      title: "We answer comments and show you the numbers",
      body: "Whoever asks about the price or a viewing reaches you. Every month you get the report, read from the networks’ own apps.",
    },
  ],
  listing: {
    src: "/work/social/gofman-anunt-living.webp",
    alt: "The living room of a penthouse in Mamaia, from a Gofman Estate listing photo: teal walls, a cream sofa and a chandelier.",
    label: "Gofman Estate · listing",
    chips: ["Photos", "Price", "Description"],
  },
  retouch: {
    before: { src: "/work/social/retus-gofman-living-inainte.webp", alt: "A flat’s living room, the original listing photo: cold colours and the agency’s logo over the picture." },
    after: { src: "/work/social/retus-gofman-living-dupa.webp", alt: "The same living room after retouching: warmer light and no logo over the picture." },
    ratio: "900 / 1148",
    caption: "A photo from a Gofman Estate listing, before and after retouching.",
  },
  clip: "gofman-bratianu",
  schedule: {
    days: ["M", "T", "W", "T", "F", "S", "S"],
    networks: ["TikTok", "Instagram", "Facebook"],
    caption: "A sample week. How many videos go out depends on your package.",
  },
  report: {
    src: "/work/social/tiktok-studio-gofman-28-zile.webp",
    ratio: "1486 / 372",
    alt: "Screenshot from TikTok Studio for the Gofman Estate account: views, likes, comments and shares.",
    caption: "Screenshot from TikTok Studio, the Gofman Estate account, 24 Oct–20 Nov 2026.",
  },
};

export const servicesIndex: typeof Ro.servicesIndex = {
  title: "Four services, one *person* to call.",
  intro:
    "Order them separately. Together, videos bring new people in, the website turns them into enquiries, automation replies, and the tour qualifies them.",
  order: ["social-media", "dezvoltare-web", "automatizari-ai", "tururi-virtuale-360"],
  all: "All services",
};

export const cases: typeof Ro.cases = {
  title: "Work you can *open*.",
  tourCaption: "A 360° tour we built as a demo, from real panoramas. Start it and walk around.",
  all: "Full portfolio",
  items: [
    {
      label: "Gofman Estate · client",
      title: "Daily videos for an agency in Constanța",
      summary: "Vertical walkthroughs made from listing photos, posted and tracked by us on TikTok, since November 2026.",
      href: "/servicii/social-media",
      image: {
        src: "/work/social/gofman-anunt-living.webp",
        alt: "The living room of a penthouse in Mamaia, from a Gofman Estate listing photo: turquoise walls, a cream sofa and a chandelier.",
      },
    },
    {
      label: "easy2exam · our own product",
      title: "A maths platform for Romania’s national exams",
      summary: "The founder’s product: step-by-step lessons and interactive exercises. We make its videos too.",
      href: "/portofoliu/easy2exam",
      image: {
        src: "/work/easy2exam.webp",
        alt: "The easy2exam page, in Romanian: “Matematica, pe înțelesul tău”, with an interactive exercise on adding fractions.",
      },
    },
    {
      label: "360° tour · demo",
      title: "A restaurant with table booking, right inside the tour",
      summary: "A demo we built from real panoramas, not a client project. You can open it and try it.",
      href: "/portofoliu/restaurant-rezervari",
      image: {
        src: "/work/restaurant-sala.webp",
        alt: "The restaurant’s dining room in the demo tour: a long wooden table with a bench, woven chairs and large windows onto the garden.",
      },
    },
  ],
};

export const reasons: typeof Ro.reasons = {
  title: "Why work with *us*.",
  items: [
    {
      title: "You talk to the person who builds it",
      body: "No middlemen, no account manager. Your question goes straight to the person writing the code.",
    },
    {
      title: "Everything stays yours",
      body: "The code, the domain and the accounts are in your company’s name. When the collaboration ends, you leave with everything we built.",
    },
    {
      title: "Security is built in from the start",
      body: "Every project starts with secure settings, automated checks and no sensitive data left exposed.",
    },
    {
      title: "We also tell you what we don’t do",
      body: "If your project needs something we don’t offer, we’ll tell you plainly, before we start.",
    },
  ],
};

export const steps: typeof Ro.steps = [
  {
    title: "Conversation",
    body: "You tell us what you want to solve. We ask questions until we understand the problem, not just the request.",
  },
  { title: "Written proposal", body: "You get what we’ll build, in which stages, how long it takes and what it costs." },
  { title: "Build", body: "We work in short stages, and you see progress along the way, not just at the end." },
  { title: "Launch and handover", body: "We publish, test and hand over access to everything, with documentation." },
];

export const homeFaq: typeof Ro.homeFaq = [
  {
    q: "Do you only work with companies in Romania?",
    a: "We’re starting with companies in Romania, and the websites and automations we build can also run in English for customers in other countries.",
  },
  {
    q: "Can I order just one service, say only a website?",
    a: "Yes. Each service can be ordered on its own. We combine them only if it helps you.",
  },
  {
    q: "How do you set the price?",
    a: "After the first conversation you get a written estimate, broken down by stage. Nothing starts until you’ve agreed to it.",
  },
  {
    q: "What happens after launch?",
    a: "You get access to everything, plus the documentation. If you like, we can also take care of updates and regular security checks.",
  },
];
