import { dictionary } from "@/content/en";
import { ContactView, contactMetadata } from "@/views/contact";

export const metadata = contactMetadata({ locale: "en", content: dictionary });

export default function ContactPage() {
  return <ContactView locale="en" content={dictionary} />;
}
