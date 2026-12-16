import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="page-top container-site">
      <p className="text-small text-ink-2">Eroare 404</p>
      <h1 id="nf-title" className="mt-3 max-w-[16ch] text-hero">
        Pagina asta nu există.
      </h1>
      <p className="mt-8 max-w-[48ch] text-lead text-ink-2">
        Poate a fost mutată sau adresa are o greșeală. Pornește de la pagina principală sau scrie-ne direct.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
        <ButtonLink href="/">Mergi la pagina principală</ButtonLink>
        <ButtonLink href="/contact" variant="text">
          Contact
        </ButtonLink>
      </div>
    </section>
  );
}
