import type { ReactNode } from "react";

// Real work shown as a product screen: a quiet window chrome around the content.
export function BrowserFrame({
  label,
  featured = false,
  children,
  className = "",
}: {
  label: string;
  featured?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden ${featured ? "frame-featured" : "rounded-[var(--radius-frame)] bg-surface ring-1 ring-line"} shadow-frame ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <p className="truncate text-caption text-ink-3">{label}</p>
      </div>
      {children}
    </div>
  );
}
