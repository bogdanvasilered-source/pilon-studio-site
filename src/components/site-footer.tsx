import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { chrome as en } from "@/content/en/ui";
import { chrome as ro } from "@/content/ro/ui";
import { localizePath, type Locale } from "@/lib/i18n";
import { anpc, legalEntity } from "@/lib/legal";

/** Service names per language; the root layout passes them so the full service copy stays on the server. */
export type FooterServices = Record<Locale, { slug: string; name: string }[]>;

const link = "link-quiet inline-flex min-h-11 min-w-11 items-center text-small text-ink-2 hover:text-ink";

// Two calm rows on the page's own hairlines: the name in the serif with the three lists beside
// it, then the legal line.
export function SiteFooter({ services, locale }: { services: FooterServices; locale: Locale }) {
  const t = locale === "en" ? en : ro;
  const entity = legalEntity();
  const servicesHref = localizePath("/servicii", locale);

  return (
    <footer className="@container mt-32 md:mt-48">
      <div className="container-site">
        {/* Columns follow the footer's own width in rem (container queries), so at 200% text the
            lists stack instead of overflowing: one column, then three lists under the name
            (40rem), then the 12-column grid of the pages (64rem). */}
        <div className="grid gap-x-8 gap-y-12 border-t border-line pt-14 pb-14 @2xl:grid-cols-3 @5xl:grid-cols-12 md:pt-20 md:pb-20">
          <div className="@2xl:col-span-3 @5xl:col-span-4">
            <p translate="no" className="text-wordmark">
              {site.name}
            </p>
            <p className="mt-4 max-w-[34ch] text-small text-ink-2">{t.footerTagline}</p>
          </div>

          <FooterColumn title={t.footerServices} className="@5xl:col-span-3 @5xl:col-start-5">
            {services[locale].map((s) => (
              <FooterLink key={s.slug} href={`${servicesHref}/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={t.footerStudio} className="@5xl:col-span-2">
            {t.nav
              .filter((item) => item.href !== servicesHref)
              .map((item) => (
                <FooterLink key={item.href} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            {/* The clip preferences form exists in Romanian only. */}
            {locale === "ro" && site.customizeEnabled && <FooterLink href="/personalizeaza">{t.customize}</FooterLink>}
          </FooterColumn>

          <FooterColumn title={t.footerContact} className="@5xl:col-span-3">
            {/* Romanian numbers: on the Romanian site only. */}
            {locale === "ro" && (
              <>
              <li>
                <a href={`tel:${site.contact.phoneE164}`} className={`${link} tabular-nums`}>
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                  WhatsApp
                </a>
              </li>
              </>
            )}
            <li>
              <a href={`mailto:${site.contact.email}`} className={`${link} break-all`}>
                {site.contact.email}
              </a>
            </li>
          </FooterColumn>
        </div>

        {/* Romanian consumer law: the operator's details (shown once filled in, src/lib/legal.ts)
            and ANPC's alternative dispute resolution (SAL) pictogram, linked to its portal. */}
        {locale === "ro" && (
          <div className="flex flex-col gap-4 border-t border-line pt-5 pb-5 text-small text-ink-3 @2xl:flex-row @2xl:items-center @2xl:justify-between">
            <p>
              {entity
                ? `${entity.name} · CUI ${entity.cui} · ${entity.regCom} · ${entity.address}`
                : `${site.name} · ${site.founder.name}`}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href={anpc.site} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex min-h-11 items-center hover:text-ink">
                ANPC
              </a>
              <a href={anpc.sal} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-sm">
                {/* ANPC's own file (anpc.ro/sal), at its own size: 201×50, 50 px high as required. Not
                    stretched to 250 px wide, which would distort the official pictogram. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- the official file, served as is */}
                <img src="/anpc/sal.png" alt="Soluționarea Alternativă a Litigiilor" width={201} height={50} loading="lazy" decoding="async" className="h-[50px] w-[201px]" />
              </a>
            </div>
          </div>
        )}

        {/* Room at the bottom for the floating WhatsApp control. */}
        <div className="flex flex-col gap-x-8 gap-y-1 border-t border-line pt-5 pb-24 text-small text-ink-3 @2xl:flex-row @2xl:items-center @2xl:justify-between">
          <p>
            © {process.env.BUILD_YEAR} {entity?.name ?? site.name}
          </p>
          <div className="flex flex-wrap gap-x-6">
            {locale === "ro" && (
              <Link href="/termeni" className="link-quiet inline-flex min-h-11 min-w-11 items-center hover:text-ink">
                {ro.terms}
              </Link>
            )}
            <Link
              href={localizePath("/politica-confidentialitate", locale)}
              className="link-quiet inline-flex min-h-11 min-w-11 items-center hover:text-ink"
            >
              {t.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <p className="text-small font-medium text-ink">{title}</p>
      <ul className="mt-3 flex flex-col">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className={link}>
        {children}
      </Link>
    </li>
  );
}
