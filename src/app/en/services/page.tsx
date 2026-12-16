import { dictionary } from "@/content/en";
import { ServicesView, servicesMetadata } from "@/views/services";

export const metadata = servicesMetadata({ locale: "en", content: dictionary });

export default function ServicesPage() {
  return <ServicesView locale="en" content={dictionary} />;
}
