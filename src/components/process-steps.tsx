import type { ReactNode } from "react";
import { Emphasis } from "@/components/emphasis";

// A calm, static list of steps: hairline on top, number, title, one sentence. The numbers are
// here because the content is a sequence; lists that are not a sequence carry none.
export function ProcessSteps({
  title,
  steps,
  id = "proces",
  stepLabel = "Pasul",
  lead,
  className = "section",
}: {
  title: string;
  steps: readonly { title: string; body: string }[];
  id?: string;
  /** "Pasul" / "Step", read out before the number. */
  stepLabel?: string;
  /** The one picture of the section, between the headline and the steps. */
  lead?: ReactNode;
  className?: string;
}) {
  const count = steps.length;
  const columns = count > 5 ? "md:grid-cols-3" : count > 4 ? "md:grid-cols-5" : "md:grid-cols-4";
  return (
    <section aria-labelledby={`${id}-title`} className={`container-site ${className}`}>
      <h2 id={`${id}-title`} className="reveal-shutter max-w-[20ch] text-display">
        <Emphasis text={title} />
      </h2>
      {lead}
      <ol className={`mt-14 grid gap-x-8 wrap-anywhere ${columns}`}>
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-line py-8">
            <p className="font-display text-[1.75rem] leading-none tabular-nums lining-nums text-ink-3">
              <span className="sr-only">{stepLabel} </span>
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-5 text-heading">{s.title}</h3>
            <p className="mt-3 max-w-[44ch] text-ink-2">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
