import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/features/contact/contact-form";
import { BookingButton } from "@/components/booking-button";
import { site } from "@/config/site";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

export function contactMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.contact;
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription, path: localizePath("/contact", locale), locale });
}

// The contact page, shared by "/contact" and "/en/contact". Both post to the same server action;
// the form tells it the language so its messages come back in the page's language.
export function ContactView({ locale, content }: Props) {
  const { services, ui } = content;
  const t = ui.pages.contact;
  // WhatsApp and the phone are Romanian numbers: the English site offers email and the form.
  const direct = [
    ...(locale === "ro"
      ? [
          { href: site.contact.whatsapp, label: t.whatsapp, value: site.contact.phoneDisplay, icon: MessageCircle, external: true },
          { href: `tel:${site.contact.phoneE164}`, label: t.phone, value: site.contact.phoneDisplay, icon: Phone, external: false },
        ]
      : []),
    { href: `mailto:${site.contact.email}`, label: t.email, value: site.contact.email, icon: Mail, external: false },
    { href: `mailto:${site.founder.email}`, label: t.emailFounder, value: site.founder.email, icon: Mail, external: false },
  ];
  // Same values as the server's list (lib/contact-options.ts); only the labels are translated.
  const serviceOptions = [
    ...services.services.map((s) => ({ value: s.slug, label: s.name })),
    { value: "altceva", label: ui.contactForm.otherService },
  ];

  return (
    <section aria-labelledby="contact-title" className="page-top container-site">
      <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <h1 id="contact-title" className="max-w-[18ch] text-display">
            {t.title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lead text-ink-2">{t.lead}</p>

          <div className="mt-10 rounded-[var(--radius-frame)] bg-surface p-7 ring-1 ring-line">
            <h2 className="text-heading">{t.consultationTitle}</h2>
            <p className="mt-3 text-ink-2">{ui.common.consultationPitch}</p>
            {site.bookingUrl && <BookingButton className="mt-6" locale={locale} />}
          </div>

          <h2 className="mt-14 text-heading">{t.directTitle}</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {direct.map(({ href, label, value, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-4 py-3 transition-colors duration-150 hover:text-white active:opacity-75"
                >
                  <Icon aria-hidden className="size-5 shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-accent" />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-small text-ink-2">{label}</span>
                    <span className="link-quiet-group break-all tabular-nums">{value}</span>
                  </span>
                  {external && <span className="sr-only">{ui.common.newTab}</span>}
                </a>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 text-heading">{t.nextTitle}</h2>
          <ol className="mt-4 flex max-w-[46ch] flex-col gap-3 text-ink-2">
            {t.next.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm
            locale={locale}
            copy={ui.contactForm}
            serviceOptions={serviceOptions}
            privacyHref={localizePath("/politica-confidentialitate", locale)}
          />
        </div>
      </div>
    </section>
  );
}
