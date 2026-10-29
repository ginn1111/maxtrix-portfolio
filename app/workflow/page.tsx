import { WorkflowSection } from "@/components/sections/workflow-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WORKFLOW — GIN",
  description:
    "How gin ships software with agents: four phases, human-owned gates, Hermes Kanban workers.",
};

export default function WorkflowPage() {
  return <WorkflowSection />;
}
