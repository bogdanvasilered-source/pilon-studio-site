import { dictionary } from "@/content/ro";
import { PrivacyView, privacyMetadata } from "@/views/privacy";

export const metadata = privacyMetadata({ locale: "ro", content: dictionary });

export default function PrivacyPage() {
  return <PrivacyView locale="ro" content={dictionary} />;
}
