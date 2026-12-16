import { dictionary } from "@/content/ro";
import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata({ locale: "ro", content: dictionary });

export default function ContactPage() {
  return <ContactView locale="ro" content={dictionary} />;
}
