# Pilon Studio — Style Reference

Direction: **Precision** (real work shown as product screens and phone frames, real figures with
their source) + **Editorial** (a serif display face for headlines, generous whitespace, hairlines,
very little motion). Dark by design (brief: dark navy). Sources of truth: `src/app/globals.css`
(`@theme`) and the components in `src/components/`.

## Tokens — Colors

| Role | Token | Value | Use |
|---|---|---|---|
| Canvas | `--color-canvas` | `#07090F` | Page background, everywhere |
| Surface | `--color-surface` | `#0E121C` | Frames, form fields, callouts |
| Surface 2 | `--color-surface-2` | `#151A27` | Assistant bubbles, nested surfaces |
| Hairline | `--color-line` | `rgb(255 255 255 / .08)` | Dividers, frame rings |
| Hairline strong | `--color-line-strong` | `rgb(255 255 255 / .14)` | Field hover |
| Text | `--color-ink` | `#F2F4F8` | Body emphasis, Inter titles, the filled button |
| Paper | `--color-paper` | `#F6F2EA` | The serif only: headlines, figures, the wordmark. A warmer white next to the cool body text |
| Text secondary | `--color-ink-2` | `#A3A9B6` | Body copy, labels (8.3:1 on canvas) |
| Text tertiary | `--color-ink-3` | `#8A91A0` | Captions, meta (≥ 4.5:1 on canvas) |
| Accent | `--color-accent` | `#2997FF` | Links, focus ring, checks. Never a fill for big areas |
| Violet | `--color-violet` | `#8B7CFF` | Only inside the featured-frame gradient edge |
| Status ok / attention | — | `#30D158` / `#FF9230` | Icon colour only, always with a word next to it |

## Tokens — Typography

Two faces, both variable, `latin` + `latin-ext` (ș ț ă î â), self-hosted by `next/font`:
**Newsreader** (`--font-display`, with the optical-size axis, roman and italic) for headlines and
large figures; **Inter** (`--font-sans`) for everything else.

| Utility | Face | Size | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `text-hero` | Newsreader 400 | 44 → 92px (clamp) | 1.02 | −0.024em | One per page, the `h1` |
| `text-display` | Newsreader 400 | 34 → 66px | 1.06 | −0.02em | Section headlines (`h2`) |
| `text-figure` | Newsreader 400, lining tabular figures | 40 → 68px | 1 | −0.025em | Large numbers: results, prices |
| `text-figure-sm` | Newsreader 400, lining tabular figures | 32 → 48px | 1 | −0.025em | Five figures in a row, price rows |
| `text-subhead` | Newsreader 400 | 28 → 40px | 1.1 | −0.018em | Row titles in an index (services, portfolio), price groups, the founder's name, the phone menu |
| `text-wordmark` | Newsreader 400 | 36 → 52px | 1 | −0.02em | The studio's name in the footer |
| `text-title` | Inter 600 | 24 → 34px | 1.15 | −0.022em | Card and item titles |
| `text-heading` | Inter 600 | 20 → 22px | 1.25 | −0.02em | Item titles in lists: steps, deliverables, cards |
| `text-lead` | Inter 400 | 18 → 21px | 1.5 | — | Intro paragraphs |
| body (`text-body`) | Inter 400 | 17px | 1.6 | −0.011em | Everything else |
| `text-small` | Inter 400 | 15px | 1.5 | — | Labels, captions under figures, breadcrumbs, notes |
| `text-caption` | Inter 400 | 13px | 1.4 | — | Meta lines, chips over photos |

Headlines are serif at weight 400, never bold: the serif utilities (`text-hero`, `text-display`,
`text-subhead`, `text-figure`, `text-figure-sm`) set the face and the weight themselves, so a
headline needs no `font-*` class. Use these utilities instead of typed sizes (`text-[0.9375rem]`);
the only typed sizes left are the serif step numbers (`font-display`, 20 and 28px) and the 22px
serif wordmark in the header. The serif utilities colour themselves `--color-paper`, follow the
optical-size axis and balance their lines; paragraphs use `text-wrap: pretty`. At most **one italic word** per
headline, written in the copy as `*word*` and rendered by `Emphasis` (`emphasis.tsx`). Inter
weights: 600 for card titles, 500 for buttons and labels, 400 for text. No uppercase labels.
The heading reveal leaves room above the line box, so Î, Ș and Ă are not clipped.

## Tokens — Spacing & Shapes

- Container `container-site`: max 76rem, side padding 20px (32px from `md`).
- One grid: `.grid-12` = 12 columns with 32px gutters from `md`, one column below. Every multi-column
  block sits on it (headline 5 + list 7, index 6 + visual 5 from column 8, cards 4+4+4 or 3+3+3+3,
  contact 5 + form 6 from column 7) and every grid gap is 32px, so hairlines line up down the page.
- The closing call (`CtaBand`) uses `.section-close`: 144px on phones, 240px on desktop above it.
- Section rhythm: the `.section` utility = `mt-32` (128px) on phones, `md:mt-48` (192px) on desktop, on every
  page and in `CtaBand`; inside a section 56px (`mt-14`). No typed `md:mt-40` / `md:mt-32` between sections.
- Page top: the `.page-top` utility (56px on phones, 96px on desktop) under the header, on every page.
- Radius: frames and callouts `--radius-frame` 20px; fields 16px; buttons fully round.
- Shadows: only the deep, soft frame shadow `--shadow-frame` (`shadow-frame`), `0 40px 80px -40px rgb(0 0 0 / .8)`.
- Pictures in a frame use `.media-frame` (a 1px inner ring and a flat 6% veil of the canvas colour) and
  listing photos `.media-grade` (slightly less saturation), so photos with different casts sit together.

## Components

- **ButtonLink** (`button-link.tsx`): `primary` = white pill, the only filled action on a screen;
  `quiet` = translucent pill; `text` = blue link with chevron. Min height 48px. The pills are the
  CSS classes `.btn .btn-primary` / `.btn-quiet` (globals.css), shared by the form submit, the
  calculator and the retry button. Text links carry `.link-quiet`: the underline comes into view
  on hover and the chevron moves 4px, both in 150ms; pressed states dim or scale to 0.98.
- **WhatsAppButton**: a quiet dark floating control (glass, only the glyph is green), a 52px circle
  on phones.
- **BrowserFrame**: window chrome around real work; `featured` adds the single gradient edge.
- **PhoneFrame** (`phone-frame.tsx`): a real clip in a phone-shaped frame. The poster (WebP) is
  always there; a 6-second muted loop (WebM + MP4 in `public/work/clips/`) is fetched and played
  only while the phone is on screen, with a pause button. Reduced motion keeps the poster. At
  most four loops on a page. Frames and video only from clients with `consent: true` in
  `content/ro/clients.ts`; the others appear with their neutral label and figures only.
- **Numbers on lists**: only where the content is a sequence (`ProcessSteps`, the clips journey) and
  on the services index. Deliverables, principles and "what was built" are plain hairline rows.
- **StatBand** (`stat-band.tsx`): three to five large figures on a hairline, each with whose it
  is, what it counts, and period · source · read date. One period and one metric per band.
- **ServiceIndex** (`service-index.tsx`): the services as one numbered list; on desktop a visual
  stays in place beside it and follows the row under the pointer or the keyboard focus.
- **ProcessSteps** (`process-steps.tsx`): a static numbered list of steps ("Cum lucrăm" on the home
  page and on every service page). `lead` puts the section's one picture between headline and steps.
- **WorkCard** (`work-card.tsx`): picture, what it is (client, own product or demo), title, one
  sentence; the whole card is the link. Home case studies, a service's examples, "Alte proiecte".
- **TourEmbed**: still image + "Pornește turul 360°"; the iframe loads only on click.
- **ServiceVisual**: real work (easy2exam, Herăstrău) or a labelled illustrative example
  (chat, security report). Examples always say they are examples.
- **PriceCalculator** (`price-calculator.tsx`): clips a month (radio group) and platforms
  (checkboxes, TikTok locked) in, live price in an `aria-live` region and the "Ce primești" list
  out, one filled WhatsApp button. The formula is `socialPrice` in `content/ro/social.ts`.
- **SocialJourney** (`social-journey.tsx`): the clips page. `SocialJourney` = `ProcessSteps` with the
  six steps from listing to report under one picture (the listing photo with a frame of the clip
  made from it); `BeforeAfter` = retouched listing photos with a slider, each pair tagged with the
  agency it comes from and shown only with that agency's consent (the "before" photo carries their
  watermark); with no pair allowed the whole block is not rendered; `RealResults` = a
  `StatBand` with one account's first week. The week after, in four accounts, is a second
  `StatBand` on the page: two periods, two bands, never added together.
- **FaqList**: native `<details>`, no JavaScript.
- **CtaBand**: closing section, headline at `text-hero`, one filled button + WhatsApp link.
- **Footer**: two rows on the page's hairlines: the name in the serif (`text-wordmark`) with three
  lists (services in the order of the index), then the legal line.
- **Contact form**: labels above fields, errors under the field with an icon, status announced.

## Layout

One left edge for everything (no centred sections). Single column for text; two columns for
lists (reasons, projects), for a section headline with its list beside it ("Ce rezolvăm", "Ce
primești", prices, questions: `md:grid-cols-[1fr_1.6fr]`) and for the contact page. Long lists are
hairline rows with a serif number, not cards. The header switches between its full and compact
menu with container queries on its own width in rem, so it also holds at 200% text size. Breakpoints: Tailwind defaults
(`sm` 640, `md` 768, `lg` 1024). Works from 320px.

## Do's and Don'ts

- Do keep one filled button per screen; everything else is a text link or the quiet pill.
- Do show real work or label the example as an example. Never invent clients, numbers or quotes.
- Do put period, source and read date next to every figure, and never mix two periods in one figure.
- Don't show a client's name, frames or video without `consent: true` in `content/ro/clients.ts`.
- Do keep motion to the moments that exist: the hero visual rising on load (`hero-rise`),
  section headlines sliding up from behind a mask (`.reveal-shutter`) and cards rising
  (`.reveal-rise`), both CSS scroll timelines with no JavaScript, and the clip loops inside
  `PhoneFrame`. Transform, opacity and clip-path only; reduced motion shows everything static.
  No page has a pinned scroll scene.
- A 2px accent progress line at the top of the screen (`ScrollProgress`) and a barely visible
  film grain over the page (`body::after`, static tile, 5% opacity) are part of the look.
- Don't add gradients, glows or glass on content. The one gradient is the featured frame edge;
  glass only on the sticky header and on controls over photos.
- Don't put colour on status without a word next to it.
- Don't type colours from memory; use the tokens above.
- Romanian copy: sentence case on buttons and titles, correct ș ț (comma below).

## Agent Prompt Guide

Read this file before touching UI. Use the tokens in `globals.css` and the components listed
above; don't create a second button, card or frame style. Check every change at 375px and
1440px in the browser before calling it done.

## Open questions

- The share images (`src/app/opengraph-image.png`, `public/og/default.png`, `public/og/default-en.png`)
  carry the home headline. If the headline changes, redraw them: 1200×630, canvas colour, the
  headline in Newsreader with its italic word, "Pilon Studio" top left.
- `public/work/` has one picture per project, so project pages have no gallery yet.
- Founder photo for the About page, when available.
