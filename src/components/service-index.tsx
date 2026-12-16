"use client";

import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";

export type ServiceIndexRow = {
  slug: string;
  name: string;
  summary: string;
  href: string;
  linkLabel: string;
  /** A second link on the row, e.g. the price calculator for clips. */
  extra?: { href: string; label: string };
};

// The services as one numbered index. On desktop a visual stays in place next to the list and
// follows the row under the pointer or the keyboard focus; on phones the list stands alone.
// `headingLevel` is 3 under a section headline (home) and 2 directly under the page title.
export function ServiceIndex({
  rows,
  visuals,
  headingLevel = 3,
}: {
  rows: ServiceIndexRow[];
  visuals: Record<string, ReactNode>;
  headingLevel?: 2 | 3;
}) {
  const [active, setActive] = useState(rows[0]?.slug);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className="mt-14 grid md:mt-20 lg:grid-cols-12 lg:gap-x-8">
      <ol className="min-w-0 border-b border-line lg:col-span-6">
        {rows.map((row, i) => (
          <li
            key={row.slug}
            onMouseEnter={() => setActive(row.slug)}
            onFocus={() => setActive(row.slug)}
            data-active={row.slug === active}
            className="group/row grid grid-cols-[2.75rem_minmax(0,1fr)] border-t border-line py-8 md:grid-cols-[4rem_minmax(0,1fr)] md:py-10"
          >
            <p
              aria-hidden
              className="pt-1.5 font-display text-[1.25rem] leading-none tabular-nums lining-nums text-ink-3 transition-colors duration-150 lg:group-data-[active=true]/row:text-accent"
            >
              {String(i + 1).padStart(2, "0")}
            </p>
            <div className="min-w-0">
              <Heading className="text-subhead">{row.name}</Heading>
              <p className="mt-3 max-w-[48ch] text-ink-2">{row.summary}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-8">
                <ButtonLink href={row.href} variant="text">
                  {row.linkLabel}
                </ButtonLink>
                {row.extra && (
                  <ButtonLink href={row.extra.href} variant="text">
                    {row.extra.label}
                  </ButtonLink>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden min-w-0 lg:col-span-5 lg:col-start-8 lg:block">
        <div className="sticky top-28 grid grid-cols-1">
          {rows.map((row) => {
            const on = row.slug === active;
            return (
              <div
                key={row.slug}
                aria-hidden={!on}
                className={`[grid-area:1/1] transition-opacity duration-300 ease-[var(--ease-out-soft)] ${on ? "opacity-100" : "invisible opacity-0"}`}
              >
                {visuals[row.slug]}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
