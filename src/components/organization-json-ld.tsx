import { JsonLd } from "@/components/json-ld";
import type { Locale } from "@/lib/i18n";
import { organizationJsonLd } from "@/lib/seo";

// The studio's structured data, once per page, in the language and on the domain of that page.
export function OrganizationJsonLd({ locale }: { locale: Locale }) {
  return <JsonLd data={organizationJsonLd(locale)} />;
}
