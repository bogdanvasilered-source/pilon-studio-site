"use client";

import { errorCopy, retryButtonClass } from "@/app/error-copy";
import { ButtonLink } from "@/components/button-link";
import type { Locale } from "@/lib/i18n";

// Shown inside the site's header and footer when a page fails unexpectedly. The error itself is
// not displayed: details stay in the server log.
export function ErrorView({ locale, retry }: { locale: Locale; retry: () => void }) {
  const t = errorCopy[locale];
  return (
    <section aria-labelledby="error-title" className="page-top container-site">
      <p className="text-small text-ink-2">{t.label}</p>
      <h1 id="error-title" className="mt-3 max-w-[16ch] text-hero">
        {t.title}
      </h1>
      <p className="mt-8 max-w-[48ch] text-lead text-ink-2">{t.body}</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
        <button type="button" onClick={() => retry()} className={retryButtonClass}>
          {t.retry}
        </button>
        <ButtonLink href={t.homeHref} variant="text">
          {t.home}
        </ButtonLink>
      </div>
    </section>
  );
}
