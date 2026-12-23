import TechText from "@/components/ui/tech-text";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CASE_STUDIES — GIN",
  description: "How I ship with agents.",
};

export default function CaseStudiesPage() {
  return (
    <h1 className="max-w-container-max mx-auto w-full px-5 h-24 sm:h-32 lg:h-40 text-on-background">
      <TechText
        text="How I ship with agents."
        fontSize={96}
        fontWeight={700}
        align="left"
        intro="type"
        labels={false}
      />
    </h1>
  );
}
