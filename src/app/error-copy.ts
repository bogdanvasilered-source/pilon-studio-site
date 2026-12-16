import type { Locale } from "@/lib/i18n";

// Copy for error.tsx and global-error.tsx. Kept here (not in src/content) so the error pages
// depend on as little as possible. No error details are ever shown to the visitor.
export const errorCopy: Record<Locale, { label: string; title: string; body: string; retry: string; home: string; homeHref: string }> = {
  ro: {
    label: "Eroare",
    title: "Ceva nu a mers.",
    body: "Pagina nu s-a putut încărca. Încearcă din nou; dacă se repetă, pornește de la pagina principală.",
    retry: "Încearcă din nou",
    home: "Pagina principală",
    homeHref: "/",
  },
  en: {
    label: "Error",
    title: "Something went wrong.",
    body: "The page could not be loaded. Try again; if it keeps happening, start from the home page.",
    retry: "Try again",
    home: "Home page",
    homeHref: "/",
  },
};

// The same filled button as the `primary` ButtonLink (`.btn-primary` in globals.css, DESIGN.md):
// the one filled action on the screen.
export const retryButtonClass = "btn btn-primary";
