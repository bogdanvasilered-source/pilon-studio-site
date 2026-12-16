import type { Metadata } from "next";
import { dictionary } from "@/content/en";
import { ProjectView, projectMetadata } from "@/views/project";

// Same slugs as the Romanian pages; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return dictionary.projects.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/en/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return projectMetadata({ locale: "en", content: dictionary, slug });
}

export default async function ProjectPage(props: PageProps<"/en/portfolio/[slug]">) {
  const { slug } = await props.params;
  return <ProjectView locale="en" content={dictionary} slug={slug} />;
}
