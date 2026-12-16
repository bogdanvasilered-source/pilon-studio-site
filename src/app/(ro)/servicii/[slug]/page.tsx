import type { Metadata } from "next";
import { dictionary } from "@/content/ro";
import { ServiceView, serviceMetadata } from "@/views/service";

// Only the services listed in content exist; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return dictionary.services.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicii/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return serviceMetadata({ locale: "ro", content: dictionary, slug });
}

export default async function ServicePage(props: PageProps<"/servicii/[slug]">) {
  const { slug } = await props.params;
  return <ServiceView locale="ro" content={dictionary} slug={slug} />;
}
