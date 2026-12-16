import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Dictionary } from "@/content/ro";
import { localizePath, type Locale } from "@/lib/i18n";
import { legalEntity } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

type Props = { locale: Locale; content: Dictionary };

// Plain-language GDPR notice for the contact form. Have it reviewed before launch,
// and update the controller details once the company is registered.
const LAST_UPDATED = "2026-10-25";

export function privacyMetadata({ locale, content }: Props): Metadata {
  const t = content.ui.pages.privacy;
  return pageMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    path: localizePath("/politica-confidentialitate", locale),
    locale,
  });
}

// The privacy notice, shared by "/politica-confidentialitate" and "/en/privacy".
export function PrivacyView({ content }: Props) {
  const t = content.ui.pages.privacy;
  const entity = legalEntity();
  const controller = entity ? `${entity.name}, CUI ${entity.cui}, ${entity.address}` : site.founder.name;
  const updated = new Intl.DateTimeFormat(t.dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${LAST_UPDATED}T00:00:00Z`),
  );

  return (
    <article aria-labelledby="privacy-title" className="page-top container-prose">
      <h1 id="privacy-title" className="text-display">
        {t.title}
      </h1>
      <p className="mt-4 text-ink-2">
        {t.updatedLabel}: <time dateTime={LAST_UPDATED}>{updated}</time>
      </p>

      <div className="mt-12 flex flex-col gap-10 text-ink-2 [&_h2]:text-title [&_h2]:font-semibold [&_h2]:text-ink">
        <section>
          <h2>{t.whoTitle}</h2>
          <p className="mt-3">
            {t.whoBody(controller)}{" "}
            <a href={`mailto:${site.contact.email}`} className="text-accent underline-offset-4 hover:underline">
              {site.contact.email}
            </a>
            .
          </p>
        </section>

        {t.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {s.list && (
              <ul className="mt-3 list-disc pl-5">
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <p className="mt-3">{s.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
