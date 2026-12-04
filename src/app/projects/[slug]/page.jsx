import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { CTA } from "@/components/shared";
import { ProjectDetail } from "@/components/pages/ProjectSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <ProjectDetail project={project} next={next} />
      <CTA title="Have a similar idea? Let's build it." accent={["build", "it."]} />
    </>
  );
}
