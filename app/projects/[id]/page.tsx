import { ProjectDetailSection } from "@/components/sections/project-detail-section";
import { GlitchTransition } from "@/components/ui/glitch-transition";
import { PROJECTS, getProject } from "@/data/projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).id);
  return project
    ? { title: `${project.title} — GIN`, description: project.description }
    : {};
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
