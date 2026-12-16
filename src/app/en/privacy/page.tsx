import { dictionary } from "@/content/en";
import { PrivacyView, privacyMetadata } from "@/views/privacy";

export const metadata = privacyMetadata({ locale: "en", content: dictionary });

export default function PrivacyPage() {
  return <PrivacyView locale="en" content={dictionary} />;
}
