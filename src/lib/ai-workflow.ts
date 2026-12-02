import fallbackCatalog from "@/data/ai-workflow-fallback.json";

export interface SupportedTool {
  name: string;
  directory: string;
  trigger: string;
}

export interface WorkflowPipeline {
  id: string;
  title: string;
  description: string;
  entrySkill?: string;
  steps?: string[];
  orchestrates?: string[];
}

export interface WorkflowCategory {
  id: string;
  label: string;
  description: string;
}

export interface WorkflowSkill {
  id: string;
  title: string;
  category: string;
  invocation: "auto" | "manual";
  question: string;
  summary: string;
  path: string;
  hasReferences: boolean;
  tags: string[];
}

export interface AiWorkflowCatalog {
  schemaVersion: string;
  name: string;
  repo: string;
  homepage: string;
  license: string;
  supportedTools: SupportedTool[];
  pipelines: WorkflowPipeline[];
  categories: WorkflowCategory[];
  skills: WorkflowSkill[];
}

const RAW_CATALOG_URL =
  "https://raw.githubusercontent.com/erdemuslu/ai-workflow/main/catalog.json";
const CATALOG_REVALIDATE_SECONDS = 300;

function getCatalogUrl(): string {
  const deploySha = process.env.VERCEL_GIT_COMMIT_SHA;
  return deploySha
    ? `${RAW_CATALOG_URL}?v=${encodeURIComponent(deploySha.slice(0, 12))}`
    : RAW_CATALOG_URL;
}

function isValidCatalog(data: unknown): data is AiWorkflowCatalog {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.repo === "string" &&
    Array.isArray(candidate.skills) &&
    Array.isArray(candidate.categories) &&
    Array.isArray(candidate.pipelines) &&
    Array.isArray(candidate.supportedTools)
  );
}

export async function getAiWorkflowCatalog(): Promise<AiWorkflowCatalog> {
  try {
    const res = await fetch(getCatalogUrl(), {
      next: { revalidate: CATALOG_REVALIDATE_SECONDS },
    });
    if (res.ok) {
      const json: unknown = await res.json();
      if (isValidCatalog(json)) {
        return json;
      }
    }
  } catch {
    // Fall back to bundled snapshot when offline or rate-limited
  }

  return fallbackCatalog as AiWorkflowCatalog;
}
