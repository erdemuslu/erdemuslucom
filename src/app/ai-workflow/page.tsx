import type { Metadata } from "next";
import {
  AiWorkflowShowcase,
  type WorkspaceTab,
} from "@/components/ai-workflow-showcase";
import { getAiWorkflowCatalog } from "@/lib/ai-workflow";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getAiWorkflowCatalog();
  const title = "AI Workflow — Erdem Uslu";
  const description = `Open-source, spec-driven AI engineering workflow with ${catalog.skills.length} agent skills for ${catalog.supportedTools
    .map((tool) => tool.name)
    .join(", ")}.`;
  return {
    title,
    description,
    openGraph: { title, description, url: "https://erdemuslu.com/ai-workflow" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function AiWorkflowPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [catalog, { tab }] = await Promise.all([
    getAiWorkflowCatalog(),
    searchParams,
  ]);
  const initialTab: WorkspaceTab =
    tab === "skills" || tab === "rituals" ? tab : "overview";
  return <AiWorkflowShowcase catalog={catalog} initialTab={initialTab} />;
}
