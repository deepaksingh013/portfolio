import { CTA } from "@/components/shared";
import { ProjectsGallery, ProjectsHero } from "@/components/pages/ProjectSections";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGallery />
      <CTA title="Want a project like these? Let's talk." accent={["talk."]} />
    </>
  );
}
