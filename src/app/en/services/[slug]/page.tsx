import type { Metadata } from "next";
import { dictionary } from "@/content/en";
import { ServiceView, serviceMetadata } from "@/views/service";

// Same slugs as the Romanian pages; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return dictionary.services.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/en/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return serviceMetadata({ locale: "en", content: dictionary, slug });
}

export default async function ServicePage(props: PageProps<"/en/services/[slug]">) {
  const { slug } = await props.params;
  return <ServiceView locale="en" content={dictionary} slug={slug} />;
}
