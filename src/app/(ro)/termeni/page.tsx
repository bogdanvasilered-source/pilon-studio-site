import Link from "next/link";
import { site } from "@/config/site";
import { anpc, legalEntity } from "@/lib/legal";
import { pageMetadata } from "@/lib/seo";

// Terms for the studio's services (B2B and B2C), Romanian site only. Commercial details that are
// agreed per client (scope, price, payment, delivery, the guarantee's calculation) live in each
// contract; this page states only what the site itself promises. Have it reviewed before relying
// on it, and update LAST_UPDATED with every change.
const LAST_UPDATED = "2026-12-14";

export const metadata = pageMetadata({
  title: "Termeni și condiții",
  description: "Condițiile în care Pilon Studio oferă clipuri, site-uri și automatizări: contract, garanția de vizualizări, reclamații și soluționarea litigiilor.",
  path: "/termeni",
  locale: "ro",
});

const link = "text-accent underline-offset-4 hover:underline";

export default function TermsPage() {
  const entity = legalEntity();
  const operator = entity
    ? `${entity.name}, CUI ${entity.cui}, ${entity.regCom}, cu sediul în ${entity.address}`
    : `${site.name}, reprezentat de ${site.founder.name}`;
  const updated = new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${LAST_UPDATED}T00:00:00Z`),
  );

  return (
    <article aria-labelledby="terms-title" className="page-top container-prose">
      <h1 id="terms-title" className="text-display">
        Termeni și condiții
      </h1>
      <p className="mt-4 text-ink-2">
        Ultima actualizare: <time dateTime={LAST_UPDATED}>{updated}</time>
      </p>

      <div className="mt-12 flex flex-col gap-10 text-ink-2 [&_h2]:text-title [&_h2]:font-semibold [&_h2]:text-ink">
        <section>
          <h2>Cine suntem</h2>
          <p className="mt-3">
            Site-ul pilonstudio.ro și serviciile prezentate aici sunt oferite de {operator}. Ne poți scrie la{" "}
            <a href={`mailto:${site.contact.email}`} className={link}>
              {site.contact.email}
            </a>{" "}
            sau ne poți suna la{" "}
            <a href={`tel:${site.contact.phoneE164}`} className={`${link} tabular-nums`}>
              {site.contact.phoneDisplay}
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Ce oferim</h2>
          <p className="mt-3">
            Clipuri și administrare de conturi pe rețele sociale, site-uri, automatizări și tururi virtuale 360°, pentru firme și pentru persoane
            fizice. Paginile de servicii descriu ce include fiecare serviciu. Prețurile din calculator sunt pe lună, în lei, pentru pachetul ales.
          </p>
        </section>

        <section>
          <h2>Comanda și contractul</h2>
          <p className="mt-3">
            Formularul de contact, WhatsApp-ul și programarea unei consultații nu înseamnă o comandă și nu te obligă la nimic. Colaborarea începe
            după ce semnăm un contract, în care sunt trecute serviciile, prețul, modul de plată, termenele și durata. Dacă ceva din contract
            diferă de ce scrie pe site, se aplică contractul.
          </p>
        </section>

        <section id="garantie" className="scroll-mt-24">
          <h2>Garanția de vizualizări</h2>
          <p className="mt-3">
            Pachetul de 60 de clipuri pe lună vine cu garanția de 10.000 de vizualizări cumulate în prima lună sau primești banii înapoi. Cum se
            numără vizualizările, ce conturi și ce perioadă intră în calcul și cum se returnează banii sunt scrise în contract. Garanția nu se aplică
            pachetelor de 25 și de 40 de clipuri.
          </p>
        </section>

        <section>
          <h2>Materialele tale</h2>
          <p className="mt-3">
            Pozele, filmările, textele și siglele pe care ni le trimiți rămân ale tale. Le folosim doar pentru serviciile din contract. Ne confirmi că
            ai dreptul să le folosești și să ni le dai.
          </p>
        </section>

        <section>
          <h2>Datele personale</h2>
          <p className="mt-3">
            Cum folosim datele pe care ni le trimiți prin formular sau pe WhatsApp afli din{" "}
            <Link href="/politica-confidentialitate" className={link}>
              politica de confidențialitate
            </Link>
            .
          </p>
        </section>

        <section>
          <h2>Reclamații și soluționarea litigiilor</h2>
          <p className="mt-3">
            Dacă nu ești mulțumit, scrie-ne la{" "}
            <a href={`mailto:${site.contact.email}`} className={link}>
              {site.contact.email}
            </a>{" "}
            și încercăm să rezolvăm împreună. Dacă ești consumator, poți apela și la soluționarea alternativă a litigiilor (SAL) prin platforma
            ANPC,{" "}
            <a href={anpc.sal} target="_blank" rel="noopener noreferrer" className={link}>
              reclamatiisal.anpc.ro
            </a>
            , sau te poți adresa{" "}
            <a href={anpc.site} target="_blank" rel="noopener noreferrer" className={link}>
              Autorității Naționale pentru Protecția Consumatorilor
            </a>
            . Acești termeni sunt guvernați de legea română.
          </p>
        </section>

        <section>
          <h2>Modificări</h2>
          <p className="mt-3">
            Putem actualiza acești termeni. Data de sus arată ultima modificare. Contractele deja semnate rămân cum au fost semnate.
          </p>
        </section>
      </div>
    </article>
  );
}
