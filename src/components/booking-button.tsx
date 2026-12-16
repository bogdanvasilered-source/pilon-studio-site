import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { site } from "@/config/site";
import { common as en } from "@/content/en/ui";
import { common as ro } from "@/content/ro/ui";
import { localizePath, type Locale } from "@/lib/i18n";

// The one filled action: books the free consultation (Calendly), or falls back to the contact page.
// On phones it takes the full width, so the label stays on one line and is easy to reach.
export function BookingButton({ className = "", locale = "ro" }: { className?: string; locale?: Locale }) {
  const t = locale === "en" ? en : ro;
  const cls = `btn btn-primary max-sm:w-full max-sm:px-5 ${className}`;
  const content = (
    <>
      <CalendarCheck aria-hidden className="size-5 shrink-0" />
      {t.booking}
    </>
  );
  if (site.bookingUrl) {
    return (
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
        <span className="sr-only">{t.newTab}</span>
      </a>
    );
  }
  return (
    <Link href={localizePath("/contact", locale)} className={cls}>
      {content}
    </Link>
  );
}
