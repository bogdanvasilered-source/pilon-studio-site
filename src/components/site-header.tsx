"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { absoluteUrl, site } from "@/config/site";
import { chrome as en } from "@/content/en/ui";
import { chrome as ro } from "@/content/ro/ui";
import { localizePath, publicPath, translatePath, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  // The address the visitor sees (see publicPath): the same on the server and in the browser.
  const pathname = publicPath(usePathname());
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const t = locale === "en" ? en : ro;

  // The menu closes when a link in it is followed, and on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The most specific menu item wins: on /servicii/social-media only "Clipuri" is current.
  const matches = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current = t.nav.filter((item) => matches(item.href)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  const isActive = (href: string) => href === current;

  // Breakpoints here are container queries on the header (48rem, 64rem, 80rem of its own width):
  // unlike media queries they follow the text size, so at 200% text the bar switches to the
  // compact menu instead of overflowing.
  return (
    <header className="@container sticky top-0 z-50 border-b border-line bg-canvas/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-site flex h-16 items-center justify-between gap-6 @3xl:@max-5xl:gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-[1.375rem] leading-none tracking-[-0.01em] whitespace-nowrap text-paper"
          aria-label={t.homeLabel}
          translate="no"
        >
          {site.name}
        </Link>

        <nav aria-label={t.mainNav} className="hidden @3xl:block">
          <ul className="flex items-center gap-1">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="link-quiet inline-flex min-h-11 items-center rounded-full px-4 text-small text-ink-2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:decoration-line-strong aria-[current=page]:underline-offset-[0.5em] @3xl:@max-5xl:px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {locale === "ro" && site.enSite && <EnglishSiteLink pathname={pathname} label={t.language} className="hidden @3xl:inline-flex" />}
          {/* Separate from the main call to action: agencies that already work with us set up their clips here.
              The form exists in Romanian only, so the English pages leave it out. Between 48 and 80rem,
              next to the menu and the language switch, it shows as an icon (its name stays for screen readers). */}
          {locale === "ro" && site.customizeEnabled && (
            <Link
              href="/personalizeaza"
              aria-current={pathname === "/personalizeaza" ? "page" : undefined}
              title={t.customize}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3.5 text-small font-medium text-ink ring-1 ring-line transition-[background-color,box-shadow,transform] duration-150 hover:bg-white/[0.05] hover:ring-line-strong active:scale-[0.98] aria-[current=page]:ring-accent/70 @3xl:@max-7xl:w-11 @3xl:@max-7xl:px-0"
            >
              <SlidersHorizontal aria-hidden className="size-4 shrink-0 text-accent" />
              <span className="@3xl:@max-7xl:sr-only @7xl:hidden">{t.customizeShort}</span>
              <span className="hidden @7xl:inline">{t.customize}</span>
            </Link>
          )}
          {/* Hidden between 48 and 64rem, where the full menu and the language switch fill the bar;
              every page there has the booking button in its content. */}
          <Link
            href={site.bookingUrl ?? localizePath("/contact", locale)}
            {...(site.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="hidden min-h-11 items-center rounded-full bg-white/[0.07] px-4 text-small font-medium ring-1 ring-line transition-[background-color,transform] duration-150 hover:bg-white/[0.11] active:scale-[0.98] @2xl:inline-flex @3xl:@max-5xl:hidden"
          >
            {t.consultation}
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-150 hover:bg-white/[0.06] active:scale-[0.94] @3xl:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      <div id={panelId} hidden={!open} className="border-t border-line @3xl:hidden">
        <nav aria-label={t.mobileNav} className="container-site pt-2 pb-5">
          <ul className="flex flex-col divide-y divide-line">
            {t.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex min-h-16 items-center text-subhead text-ink-2 transition-colors duration-150 active:text-paper aria-[current=page]:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
            {locale === "ro" && site.enSite ? <EnglishSiteLink pathname={pathname} label={t.language} className="-ml-2 inline-flex" /> : <span />}
            {/* The consultation link of the desktop bar, within reach on a phone too. */}
            <Link
              href={site.bookingUrl ?? localizePath("/contact", locale)}
              {...(site.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className="btn btn-quiet min-h-11 px-5 text-small"
            >
              {t.consultation}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

// The English site lives on its own domain, with its own prices, so this is an ordinary link to
// the same page there. The English site has no link back: it is written for another market.
function EnglishSiteLink({ pathname, label, className = "" }: { pathname: string; label: string; className?: string }) {
  return (
    <a
      href={absoluteUrl(translatePath(pathname, "ro") ?? "/", "en")}
      hrefLang="en"
      lang="en"
      translate="no"
      aria-label={`${label}: English`}
      className={`min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-[0.9375rem] font-medium text-ink-3 transition-colors hover:text-ink ${className}`}
    >
      EN
    </a>
  );
}
