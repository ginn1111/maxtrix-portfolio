import { CaseStudyArticle } from "@/components/sections/case-study-article";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { GlitchTransition } from "@/components/ui/glitch-transition";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ id: study.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const study = getCaseStudy((await params).id);
  return study
    ? { title: `${study.title} — GIN`, description: study.summary }
    : {};
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const study = getCaseStudy((await params).id);
  if (!study) notFound();

  return (
    <GlitchTransition>
      <div className="max-w-container-max mx-auto w-full px-5">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-primary-fixed-dim hover:text-primary transition-colors font-mono group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          BACK_TO_CASE_STUDIES
        </Link>
      </div>
      {study.id === "agentic-workflow" ? (
        <WorkflowSection />
      ) : (
        <CaseStudyArticle study={study} />
      )}
    </GlitchTransition>
  );
}
