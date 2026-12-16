import { Emphasis } from "@/components/emphasis";

export type StatFigure = {
  value: string;
  label: string;
  /** Whose number it is: a client's public name or its neutral label. */
  who?: string;
  /** Period, source and read date, one per line, when they are stated per figure. */
  meta?: string[];
};

// Real figures, large, each one with where it comes from. No averages and no promises.
// `id` keeps the heading id unique; `intro` carries what all the figures share.
export function StatBand({
  id,
  title,
  intro,
  figures,
  note,
  className = "section",
}: {
  id: string;
  title: string;
  intro?: string;
  figures: StatFigure[];
  note?: string;
  className?: string;
}) {
  // Five figures in a row need a smaller size than four.
  const size = figures.length > 4 ? "text-figure-sm" : "text-figure";
  // Column counts follow the band's own width in rem (container queries), so enlarged text gets
  // fewer columns instead of figures running into each other.
  const columns = figures.length > 4 ? "@2xl:grid-cols-3 @4xl:grid-cols-5" : figures.length === 4 ? "@4xl:grid-cols-4" : "@2xl:grid-cols-3";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`@container container-site scroll-mt-24 ${className}`}>
      <h2 id={`${id}-title`} className="reveal-shutter max-w-[18ch] text-display">
        <Emphasis text={title} />
      </h2>
      {intro && <p className="mt-5 max-w-[60ch] text-ink-2">{intro}</p>}
      <dl className={`mt-12 grid grid-cols-1 gap-x-6 border-t border-line @[26rem]:grid-cols-2 @2xl:gap-x-8 md:mt-16 ${columns}`}>
        {figures.map((f) => (
          <div key={`${f.who ?? ""}${f.label}`} className="flex min-w-0 flex-col border-b border-line py-7 @4xl:border-b-0 @4xl:pt-8 @4xl:pb-0">
            {/* The number is read first on screen; the term it belongs to follows it. */}
            <dt className="order-2 mt-3 text-small text-ink-2">
              {f.who && <span className="block font-medium text-ink">{f.who}</span>}
              {f.label}
            </dt>
            <dd className={`order-1 ${size}`}>{f.value}</dd>
            {f.meta && (
              <dd className="order-3 mt-2 text-caption leading-snug text-ink-3">
                {f.meta.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            )}
          </div>
        ))}
      </dl>
      {note && <p className="mt-8 max-w-[70ch] text-small text-ink-3">{note}</p>}
    </section>
  );
}
