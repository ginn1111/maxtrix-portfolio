import { CaseStudyIndex } from "@/components/sections/case-study-index";
import { CASE_STUDIES } from "@/data/case-studies";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CASE_STUDIES — GIN",
  description:
    "Case studies from my engineering journey: how I build an agentic workflow, and the problems I met along the way.",
};

export default function CaseStudiesPage() {
  return (
    <div className="relative w-full">
      <div className="max-w-container-max mx-auto w-full">
        {/* Header */}
        <div className="mb-6 border-b border-primary-fixed-dim pb-4 px-5">
          <div className="flex items-center justify-between font-mono">
            <div>
              <h1 className="text-primary-fixed-dim font-bold animate-flicker">
                CASE_STUDIES.DAT
              </h1>
              <p className="text-on-surface-variant font-mono text-code-sm mt-2">
                FETCHING ENGINEERING_JOURNEY... [ OK ] | NODES_DETECTED:{" "}
                {CASE_STUDIES.length.toString().padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>

        <CaseStudyIndex studies={CASE_STUDIES} />
      </div>
    </div>
  );
}
