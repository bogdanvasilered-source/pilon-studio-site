import { absoluteUrl, site } from "@/config/site";
import { clientLabel } from "@/content/ro/clients";
import { results } from "@/content/ro/home";
import { calculatorCopy, clipOptions, formatLei, hasGuarantee, rhythm, socialPrice } from "@/content/ro/social";
import { services } from "@/content/ro/services";

// /llms.txt: a plain Markdown summary of the studio for AI assistants (llmstxt.org). Built from the
// same content as the pages, so prices, results and contact details never drift from the site.
export const dynamic = "force-static";

function body() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Fondator: ${site.founder.name}. Telefon și WhatsApp: ${site.contact.phoneDisplay}. Email: ${site.contact.email} (direct cu fondatorul: ${site.founder.email}).`,
    "Clipurile, site-urile, automatizările și tururile din fotografii le facem de la distanță, pentru clienți din toată România. Pentru tururile cu panorame 360° reale venim cu camera (orașele și minimul de tururi sunt mai jos, la tururi).",
    "",
    "## Servicii",
    "",
  ];

  for (const s of services) {
    lines.push(`### ${s.name}`, "", s.summary, "", `Pagina: ${absoluteUrl(`/servicii/${s.slug}`)}`, "");
    if (s.slug === "social-media") {
      lines.push("Prețuri pe lună, la contract de la 2 luni în sus (4 platforme: Facebook, Instagram, TikTok și una la alegere):");
      for (const n of clipOptions) {
        const extra = hasGuarantee(n) ? `; ${calculatorCopy.guarantee}` : "";
        lines.push(`- ${n} de clipuri (${rhythm[n]}): ${formatLei(socialPrice(n))} lei${extra}`);
      }
      lines.push(`- ${calculatorCopy.contractMonth}`, `- ${calculatorCopy.note}`, "");
    }
    for (const g of s.pricing?.groups ?? []) {
      lines.push(`${g.title}: ${g.detail}`);
      for (const t of g.tiers) lines.push(`- ${t.label}: ${t.price}`);
      lines.push("");
    }
    for (const note of s.pricing?.notes ?? []) lines.push(`- ${note}`);
    if (s.pricing?.notes.length) lines.push("");
  }

  lines.push("## Rezultate", "", results.intro, "");
  for (const f of results.figures) {
    lines.push(`- ${clientLabel(f.client)}: ${f.value} ${f.label} (${f.period}, sursa: ${f.source})`);
  }
  lines.push("", results.note, "");

  lines.push(
    "## Pagini",
    "",
    `- [Servicii](${absoluteUrl("/servicii")})`,
    `- [Portofoliu](${absoluteUrl("/portofoliu")})`,
    `- [Despre](${absoluteUrl("/despre")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Termeni și condiții](${absoluteUrl("/termeni")})`,
    "",
    "## Profiluri",
    "",
    ...site.profiles.map((p) => `- ${p}`),
    "",
  );
  return lines.join("\n");
}

export function GET() {
  return new Response(body(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
