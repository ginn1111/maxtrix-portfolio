import { ProjectDetailSection } from "@/components/sections/project-detail-section";
import { GlitchTransition } from "@/components/ui/glitch-transition";
import { PROJECTS, getProject } from "@/data/projects";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <GlitchTransition>
      <ProjectDetailSection
        project={project}
        back={{ href: "/projects", label: "BACK_TO_PROJECTS" }}
      />
    </GlitchTransition>
  );
}
