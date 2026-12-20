import { ProjectDetailSection } from "@/components/sections/project-detail-section";
import { GlitchTransition } from "@/components/ui/glitch-transition";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { getExperience } from "@/data/experiences";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return CASE_STUDIES.map((caseStudy) => ({ id: caseStudy.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const caseStudy = getCaseStudy((await params).id);
  return caseStudy
    ? { title: `${caseStudy.title} — GIN`, description: caseStudy.description }
    : {};
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const caseStudy = getCaseStudy(id);

  if (!caseStudy) {
    notFound();
  }

  const experience = getExperience(caseStudy.experienceId);

  return (
    <GlitchTransition>
      <ProjectDetailSection
        project={caseStudy}
        back={{ href: "/case-studies", label: "BACK_TO_CASE_STUDIES" }}
        facts={[
          {
            label: experience.type === "CONTRACT" ? "CLIENT" : "EMPLOYER",
            value: experience.company,
          },
          { label: "ROLE", value: experience.role },
          { label: "ENGAGEMENT", value: experience.type },
          { label: "PERIOD", value: experience.period },
          { label: "DOMAIN", value: experience.domain },
        ]}
      />
    </GlitchTransition>
  );
}
