import { ProjectArchiveSection } from "@/components/sections/project-archive-section";
import { CASE_STUDIES } from "@/data/case-studies";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CASE_STUDIES — GIN",
  description:
    "Paid work for clients and employers: Web3 streaming, fintech dashboards, marketplaces, and mobile loyalty apps.",
};

export default function CaseStudiesPage() {
  return (
    <div className="relative w-full">
      <div className="max-w-container-max mx-auto w-full">
        {/* Header */}
        <div className="mb-6 border-b border-primary-fixed-dim pb-4 px-5">
          <div className="flex items-center justify-between font-mono">
            <div>
              <span className="text-primary-fixed-dim font-bold animate-flicker">
                CASE_STUDIES.DAT
              </span>
              <p className="text-on-surface-variant font-mono text-code-sm mt-2">
                FETCHING PAID_WORK_ARCHIVE... [ OK ] | NODES_DETECTED:{" "}
                {CASE_STUDIES.length.toString().padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>

        <ProjectArchiveSection projects={CASE_STUDIES} basePath="/case-studies" />
      </div>
    </div>
  );
}
