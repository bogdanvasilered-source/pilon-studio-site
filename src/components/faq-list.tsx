import { Plus } from "lucide-react";
import type { Faq } from "@/content/ro/services";

// Native disclosure: works without JavaScript and is keyboard accessible by default.
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lead font-medium transition-colors duration-150 marker:hidden hover:text-white [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              aria-hidden
              className="size-5 shrink-0 text-ink-3 transition-[transform,color] duration-150 ease-out group-open:rotate-45 group-open:text-ink group-hover:text-ink"
            />
          </summary>
          <p className="max-w-[62ch] pr-10 pb-7 text-ink-2">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
