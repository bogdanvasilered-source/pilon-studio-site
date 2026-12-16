// The operator's identification details, required on a Romanian site that sells to consumers
// (Legea 365/2002, art. 5; OG 21/1992). Taken from the ANAF registry on 14 Dec 2026 (PFA registered 30 Oct 2026).
// While any of them is empty, the footer shows no identification row (a placeholder such as
// "[CUI]" must never reach the live site) and the privacy notice names the founder instead.
export const legal = {
  // Denumirea exactă, ca în certificatul de înregistrare (ex. „VASILE BOGDAN MIHAI PFA” sau „PILON STUDIO SRL”).
  name: "VASILE M. A. BOGDAN-MIHAI PERSOANĂ FIZICĂ AUTORIZATĂ",
  // Codul unic de înregistrare (ex. „RO12345678” sau „12345678”).
  cui: "55777811",
  // Numărul de ordine în Registrul Comerțului (ex. „J40/1234/2026” sau „F40/1234/2026”).
  regCom: "F2026047926008",
  // Sediul: orașul și adresa.
  address: "Slatina, jud. Olt, Bd. Alexandru Ioan Cuza nr. 28, bl. CAM4, sc. C, et. 9, ap. 53",
};

export type LegalEntity = { name: string; cui: string; regCom: string; address: string };

/** The operator's details, or null while any field is still empty. */
export function legalEntity(): LegalEntity | null {
  const { name, cui, regCom, address } = legal;
  return name && cui && regCom && address ? { name, cui, regCom, address } : null;
}

// Alternative dispute resolution for consumers (Ordonanța 38/2015): ANPC's SAL portal. The EU ODR
// platform closed on 20 July 2025, so it is no longer linked.
export const anpc = {
  site: "https://anpc.ro/",
  sal: "https://reclamatiisal.anpc.ro/",
};
