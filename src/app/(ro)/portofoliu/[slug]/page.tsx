import type { Metadata } from "next";
import { dictionary } from "@/content/ro";
import { ProjectView, projectMetadata } from "@/views/project";

// Only the listed projects exist; any other slug is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return dictionary.projects.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/portofoliu/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  return projectMetadata({ locale: "ro", content: dictionary, slug });
}

export default async function ProjectPage(props: PageProps<"/portofoliu/[slug]">) {
  const { slug } = await props.params;
  return <ProjectView locale="ro" content={dictionary} slug={slug} />;
}
