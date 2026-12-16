import { dictionary } from "@/content/ro";
import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata({ locale: "ro", content: dictionary });

export default function AboutPage() {
  return <AboutView locale="ro" content={dictionary} />;
}
