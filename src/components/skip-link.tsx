import { chrome as en } from "@/content/en/ui";
import { chrome as ro } from "@/content/ro/ui";
import type { Locale } from "@/lib/i18n";

// First focusable element on every page, in the page's language.
export function SkipLink({ locale }: { locale: Locale }) {
  const t = locale === "en" ? en : ro;
  return (
    <a
      href="#continut"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-canvas"
    >
      {t.skipToContent}
    </a>
  );
}
