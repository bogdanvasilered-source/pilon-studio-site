"use client"; // Error boundaries must be Client Components.

import { useSyncExternalStore } from "react";
import { errorCopy, retryButtonClass } from "./error-copy";
import "./globals.css";

// Replaces the root layout when the layout itself fails, so it brings its own <html>, <body>
// and styles, and uses a plain link (the router may be the part that broke). Inter and
// Newsreader come from the layout; here the system fonts of the same stacks are used (a system
// serif for the headline, the system sans for the rest).
const subscribe = () => () => {};
const clientLocale = () => (/(^|\.)pilonstudio\.com$|^en\.localhost$/.test(window.location.hostname) ? "en" : "ro");
const serverLocale = () => "ro" as const;

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const locale = useSyncExternalStore(subscribe, clientLocale, serverLocale);
  const t = errorCopy[locale];

  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col">
        <title>{`${t.title} · Pilon Studio`}</title>
        <main className="page-top container-site flex-1">
          <p className="text-small text-ink-2">{t.label}</p>
          <h1 className="mt-3 max-w-[16ch] text-hero">{t.title}</h1>
          <p className="mt-8 max-w-[48ch] text-lead text-ink-2">{t.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
            <button type="button" onClick={() => retry()} className={retryButtonClass}>
              {t.retry}
            </button>
            <a href={t.homeHref} className="link-quiet inline-flex min-h-12 items-center text-base font-medium text-accent hover:text-[#5cb8ff]">
              {t.home}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
