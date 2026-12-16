"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { chrome as ro } from "@/content/ro/ui";

// Marks what the floating control must not cover: the home hero and every clip player (with its
// sound and stop buttons and its caption). While any of them is on screen the control is hidden;
// it comes back once the visitor scrolls past.
const WHATSAPP_CLEAR = "data-whatsapp-clear";

// Floating shortcut to WhatsApp, within reach of the thumb. It is a quiet dark control, so it
// never competes with the page's one filled button; only the glyph keeps WhatsApp's green, which
// is how people recognise the channel.
// Romanian site only: the number is a Romanian one, so the English site offers email and the form.
export function WhatsAppButton() {
  const pathname = usePathname();
  // A fresh instance per page, so what was on screen on the last page does not carry over.
  // The home page opens on its hero, so there the control starts hidden and never flashes in.
  return <FloatingWhatsApp key={pathname} startHidden={pathname === "/"} />;
}

function FloatingWhatsApp({ startHidden }: { startHidden: boolean }) {
  const [covered, setCovered] = useState(startHidden);
  const shown = !covered;

  useEffect(() => {
    const inView = new Set<Element>();
    const watched = new WeakSet<Element>();
    const update = () => {
      // An element removed while on screen may never get a last "not intersecting" entry.
      for (const el of inView) if (!el.isConnected) inView.delete(el);
      setCovered(inView.size > 0);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      update();
    });
    const watchAll = () => {
      document.querySelectorAll(`[${WHATSAPP_CLEAR}]`).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        observer.observe(el);
      });
    };
    watchAll();
    // Some players mount later, e.g. the sticky step visuals of the clip roadmap on wide screens.
    const mutations = new MutationObserver(() => {
      watchAll();
      update();
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <a
      href={site.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ro.whatsappLabel}
      // Hidden means invisible to the keyboard and screen readers too (visibility, not opacity alone).
      className={`fixed right-4 bottom-4 z-40 inline-flex size-13 items-center justify-center gap-2 rounded-full bg-surface-2/85 text-small font-medium text-ink shadow-frame ring-1 ring-line-strong backdrop-blur-xl transition-[background-color,transform,opacity,visibility] duration-200 ease-out hover:bg-[#1d2434] active:scale-[0.96] sm:right-6 sm:bottom-6 sm:h-12 sm:w-auto sm:px-4 print:hidden ${shown ? "visible opacity-100" : "invisible translate-y-2 opacity-0"}`}
    >
      <MessageCircle aria-hidden className="size-6 text-[#25d366] sm:size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
