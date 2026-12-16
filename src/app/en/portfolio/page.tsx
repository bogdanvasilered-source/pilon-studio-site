import { dictionary } from "@/content/en";
import { PortfolioView, portfolioMetadata } from "@/views/portfolio";

export const metadata = portfolioMetadata({ locale: "en", content: dictionary });

export default function PortfolioPage() {
  return <PortfolioView locale="en" content={dictionary} />;
}
