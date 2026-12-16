import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="page-top container-site">
      <p className="text-small text-ink-2">Error 404</p>
      <h1 id="nf-title" className="mt-3 max-w-[16ch] text-hero">
        This page doesn’t exist.
      </h1>
      <p className="mt-8 max-w-[48ch] text-lead text-ink-2">
        It may have moved, or the address has a typo. Start from the home page or write to us directly.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/contact" variant="text">
          Contact
        </ButtonLink>
      </div>
    </section>
  );
}
