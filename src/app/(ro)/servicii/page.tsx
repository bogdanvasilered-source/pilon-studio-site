import { dictionary } from "@/content/ro";
import { ServicesView, servicesMetadata } from "@/views/services";

export const metadata = servicesMetadata({ locale: "ro", content: dictionary });

export default function ServicesPage() {
  return <ServicesView locale="ro" content={dictionary} />;
}
