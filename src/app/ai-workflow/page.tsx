import type { Metadata } from "next";
import { AiWorkflowShowcase } from "@/components/ai-workflow-showcase";
import { getAiWorkflowCatalog } from "@/lib/ai-workflow";

export const metadata: Metadata = {
  title: "AI Workflow — Erdem Uslu",
  description:
    "Open-source, spec-driven AI engineering architecture and 23 multi-tool agent skills for Claude Code, Cursor, OpenAI Codex, Google Antigravity, and Cline.",
};

export default async function AiWorkflowPage() {
  const catalog = await getAiWorkflowCatalog();
  return <AiWorkflowShowcase catalog={catalog} />;
}
