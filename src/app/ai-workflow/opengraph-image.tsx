import { ImageResponse } from "next/og";
import { getAiWorkflowCatalog } from "@/lib/ai-workflow";

export const alt = "AI Workflow — Erdem Uslu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const catalog = await getAiWorkflowCatalog();
  const steps = catalog.pipelines[0]?.steps ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#111111",
          color: "#f2f2f2",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>
            AI Workflow
          </div>
          <div style={{ fontSize: 36, color: "#a3a3a3", maxWidth: 900 }}>
            From prompt to PR: a repeatable, spec-driven workflow for AI coding
            agents.
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {steps.map((step) => (
            <div
              key={step}
              style={{
                fontSize: 24,
                padding: "8px 16px",
                borderRadius: 12,
                border: "1px solid #333333",
                color: "#d4d4d4",
              }}
            >
              {step.replace(/^erdemuslu-/, "")}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#8a8a8a",
          }}
        >
          <span>
            {catalog.skills.length} skills · {catalog.supportedTools.length}{" "}
            tools · {catalog.license}
          </span>
          <span>erdemuslu.com/ai-workflow</span>
        </div>
      </div>
    ),
    size
  );
}
