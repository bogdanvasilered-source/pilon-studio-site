# Security

This site is built with security as a default, not a guarantee. No website is "100% secure".
References: OWASP Top 10 (2025) and OWASP ASVS level 1.

## Reporting a problem

Email admin@pilonstudio.ro with a description and steps to reproduce. Please don't test
in ways that could harm visitors or the service, and give us reasonable time to fix before
publishing. The same contact is published at `/.well-known/security.txt` (RFC 9116).

## What is in place

**Application**
- The only server entry point is the contact form's Server Action
  (`src/features/contact/actions.ts`). Every input is validated on the server with Zod
  (`src/lib/contact-schema.ts`): length limits, known option ids only, control characters
  stripped, name / email / phone on one line.
- Spam filters use a hidden field and a client timing hint (`fillMs`, minimum 3 seconds).
  Early rejections retain the visible fields and explain that no email was sent. Only
  acceptance by the mail provider produces the success screen.
- For production delivery, Turnstile requires server-side verification, action `contact`
  and the exact hostname `pilonstudio.ro` or `pilonstudio.com`. Missing credentials, network
  errors and invalid responses reject delivery (`src/lib/turnstile.ts`).
- Per-IP limit (`src/lib/rate-limit.ts`): 5 per 10 minutes in instance memory (never wiped as a
  whole), plus the Cloudflare Workers Rate Limiting binding `CONTACT_RATE_LIMITER` (5 per minute,
  shared across instances in one location, `wrangler.jsonc`). If the binding is missing or
  fails, production logs a warning once per instance and retains the memory limit.
  The counters use truncated hashes of visitor IPs.
- Blocked submissions log one line with a fixed reason (`[contact] blocked: honeypot | too-fast |
  rate-limit | turnstile`); logs never contain names, emails or messages.
- Email is sent as plain text through Resend; the visitor's address is only a validated reply-to.
- Error pages (`error.tsx`, `global-error.tsx`, 404) never show the error itself.
- `dangerouslySetInnerHTML` is used only for our own JSON-LD (with `<` escaped) and one constant
  string. No secrets in `NEXT_PUBLIC_` variables. No cookies, analytics or tracking scripts.
- Server code may fetch only public internet addresses (`global_fetch_strictly_public`).

**HTTP headers** (`next.config.ts`, `worker/asset-headers.txt` and `scripts/build-security.mjs`)
- Content-Security-Policy: scripts only from this origin and Turnstile; frames only Turnstile
  and the 360° demo hosts listed in `src/config/tours.ts`; `object-src 'none'`,
  `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`.
- The production Worker replaces `'unsafe-inline'` in `script-src` with SHA-256 hashes
  generated from the trusted HTML during the build. Dynamic Next.js errors and cache misses
  can use a fresh request nonce and are marked private and non-cacheable.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, a restrictive
  `Permissions-Policy` (motion sensors and fullscreen only for the tour iframes).
- `ENABLE_HSTS=true` at build time sets `Strict-Transport-Security: max-age=63072000; includeSubDomains`
  for both HTML and static files. The generated `public/_headers` uses the compiled Next.js setting.
- Static files get their own header set with a deny-all CSP. `X-Powered-By` is removed.

**Supply chain**
- Exact dependency versions, `npm ci --ignore-scripts` in CI, `npm audit` (fails on moderate or higher).
- Dependabot for npm and GitHub Actions; actions pinned to commit SHAs.
- CodeQL (security-extended) and Gitleaks on every push, PR and weekly.

## Known limits (accepted)

1. **Static-first CSP.** Rebuild the manifest with every release. `style-src` still allows
   inline styles for next/image and Motion.
2. **Rate limiting is approximate.** Memory counters are per instance; the Workers binding is
   per Cloudflare location and supports only 10 s or 60 s periods. Turnstile is the real barrier.
3. **Third-party iframes.** The 360° demos run in sandboxed iframes on the studio's own
   subdomains; Turnstile runs in Cloudflare's iframe.
