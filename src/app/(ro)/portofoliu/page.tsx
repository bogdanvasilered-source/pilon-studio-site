import { dictionary } from "@/content/ro";
import { PortfolioView, portfolioMetadata } from "@/views/portfolio";

export const metadata = portfolioMetadata({ locale: "ro", content: dictionary });

export default function PortfolioPage() {
  return <PortfolioView locale="ro" content={dictionary} />;
}
