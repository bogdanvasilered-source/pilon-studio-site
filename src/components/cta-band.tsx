import { BookingButton } from "@/components/booking-button";
import { ButtonLink } from "@/components/button-link";
import { site } from "@/config/site";
import { common as en } from "@/content/en/ui";
import { common as ro } from "@/content/ro/ui";
import { localizePath, type Locale } from "@/lib/i18n";

// The closing call: a longer silence above it than between other sections, the headline one
// size up, one filled button and a quiet second way to write: WhatsApp on the Romanian site, the form on the English one.
export function CtaBand({ title, body, locale = "ro" }: { title?: string; body?: string; locale?: Locale }) {
  const t = locale === "en" ? en : ro;
  return (
    <section aria-labelledby="cta-title" className="section-close container-site">
      <div className="border-t border-line pt-16 md:pt-24">
        <h2 id="cta-title" className="reveal-shutter max-w-[17ch] text-hero">
          {title ?? t.ctaTitle}
        </h2>
        <p className="mt-7 max-w-[52ch] text-lead text-ink-2">{body ?? t.consultationPitch}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <BookingButton locale={locale} />
          {locale === "ro" ? (
            <a
              href={site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet inline-flex min-h-12 items-center text-base font-medium text-accent hover:text-[#5cb8ff]"
            >
              {t.ctaWhatsapp}
              <span className="sr-only">{t.newTab}</span>
            </a>
          ) : (
            <ButtonLink href={localizePath("/contact", locale)} variant="text">
              {t.ctaWhatsapp}
            </ButtonLink>
          )}
        </div>
        <p className="mt-6 text-small text-ink-3">{t.ctaMeta}</p>
      </div>
    </section>
  );
}
