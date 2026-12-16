import Link from "next/link";

// Fallback only: unknown addresses are caught by each language's own catch-all page.
// Next.js ships this boundary inside every page's data, on both domains, so it stays neutral:
// no header, footer, phone or prices from either site.
export default function NotFound() {
  return (
    <main id="continut" className="section container-site">
      <h1 className="text-display">404</h1>
      <p className="mt-6 text-lead text-ink-2">
        <Link href="/" className="underline">
          Pilon Studio
        </Link>
      </p>
    </main>
  );
}
