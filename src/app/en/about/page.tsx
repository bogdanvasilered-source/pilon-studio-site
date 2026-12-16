import { dictionary } from "@/content/en";
import { AboutView, aboutMetadata } from "@/views/about";

export const metadata = aboutMetadata({ locale: "en", content: dictionary });

export default function AboutPage() {
  return <AboutView locale="en" content={dictionary} />;
}
