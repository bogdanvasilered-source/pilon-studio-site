import { dictionary } from "@/content/ro";
import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata({ locale: "ro", content: dictionary });

export default function HomePage() {
  return <HomeView locale="ro" content={dictionary} />;
}
