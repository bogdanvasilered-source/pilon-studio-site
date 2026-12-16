import { dictionary } from "@/content/en";
import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata({ locale: "en", content: dictionary });

export default function HomePage() {
  return <HomeView locale="en" content={dictionary} />;
}
