# Pilon Studio · codul sursă al site-ului pilonstudio.ro

Site-ul de prezentare al Pilon Studio: clipuri verticale din anunțuri imobiliare, website-uri,
automatizări AI și tururi virtuale 360°. Live la **https://pilonstudio.ro**.

Aceasta este o copie publică a codului, pentru prezentare. Numele clienților care nu și-au dat
acordul în scris și materialele lor nu sunt incluse.

**Tehnologii:** Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Motion,
Lucide, Zod, Resend, Cloudflare Turnstile. Găzduire pe Cloudflare Workers, prin OpenNext.

Toate paginile sunt generate dinainte (statice). Singura parte care rulează pe server este
trimiterea formularului de contact (o Server Action).

## Pornire locală

Ai nevoie de Node.js 20.9 sau mai nou.

```bash
npm ci
cp .env.example .env.local   # pe Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

Cu `CONTACT_DRY_RUN=true`, formularul afișează un mesaj de test și păstrează datele completate.
Nu trimite email. Pentru livrare reală, dezactivează modul de test și configurează Resend și
Turnstile pentru domeniile active.

## Comenzi

| Comandă | Ce face |
|---|---|
| `npm run dev` | server de dezvoltare |
| `npm run typecheck` | verificare TypeScript |
| `npm run lint` | ESLint, cu zero avertismente acceptate |
| `npm run build` | build de producție |
| `npm test` | teste locale pentru formular, protecții și redare video |
| `npm run check` | verificare TypeScript, lint, teste și build |
| `npm run audit:deps` | caută vulnerabilități în dependențe |
| `npm run preview` | construiește pentru Cloudflare și rulează local în simulator (port 8787) |

## Structură

```
src/
  app/(ro)/       rutele în română (route group: nu apare în adresă)
  app/en/         rutele în engleză (servite pe pilonstudio.com prin rewrites după host)
  views/          paginile, comune pentru cele două limbi
  content/ro|en/  tot textul site-ului, ca obiecte TypeScript tipizate
  components/     componente (antet, subsol, telefonul cu clip, turul 360°, calculatorul de preț)
  features/       formularul de contact și Server Action-ul lui
  lib/            validare (Zod), Turnstile, limita de cereri, email, SEO
  config/         datele firmei (site.ts) și adresele tururilor 360° (tours.ts)
public/work/      imaginile proiectelor și clipurile (poster WebP, buclă WebM/MP4, varianta cu sunet)
custom-worker.js  Worker Cloudflare pentru video și antete HTTP
worker/           redare MP4 pe intervale, politica CSP și șablonul antetelor statice
scripts/          calculul hash-urilor CSP și generarea public/_headers la build
.github/          CI, CodeQL, Dependabot
```

## Variabile de mediu

Variabilele de configurare sunt explicate în `.env.example`. În git e doar acest șablon, fără valori reale.
Valorile reale stau doar în setările găzduirii. Secrete: `RESEND_API_KEY` și
`TURNSTILE_SECRET_KEY` (niciodată cu prefixul `NEXT_PUBLIC_`).

## Publicare

Setează `ENABLE_HSTS=true` la build numai când toate subdomeniile acceptă HTTPS.
Pentru testare locală folosește `npm run preview`, care pregătește și cache-ul static OpenNext.
Păstrează fișierele generate și pachetul Worker din același build.

Cloudflare Workers Builds construiește pe Linux la fiecare push pe `main`
(`npx opennextjs-cloudflare build`, apoi `npx opennextjs-cloudflare deploy`). Înainte, GitHub
Actions rulează verificarea de tipuri, ESLint, testele, build-ul, build-ul Cloudflare, `npm audit` și
CodeQL. `wrangler.jsonc` are `keep_vars: true`, ca deploy-urile să păstreze variabilele din
panoul Cloudflare.

Securitatea e descrisă în `SECURITY.md`, regulile de design în `DESIGN.md`.
