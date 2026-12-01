"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import {
  HiCheck,
  HiChevronDown,
  HiExternalLink,
  HiOutlineClipboardCopy,
  HiSearch,
  HiX,
} from "react-icons/hi";
import type { AiWorkflowCatalog, WorkflowSkill } from "@/lib/ai-workflow";
import { agenticRituals } from "@/data/agentic-rituals";
import { useLanguage } from "./language-provider";

type WorkspaceTab = "overview" | "skills" | "rituals";

const INSTALL_LINES = [
  "git clone https://github.com/erdemuslu/ai-workflow.git ~/ai-workflow",
  "cd ~/ai-workflow && ./install.sh",
];
const INSTALL_COMMAND = INSTALL_LINES.join("\n");

const pipelineTabLabels: Record<string, string> = {
  "feature-0-to-1": "0 → 1 Pipeline",
  "isolated-autopilot": "Autopilot",
  "pre-pr-360-gate": "360° Audit",
};

const uiCopy = {
  tr: {
    backHome: "Ana sayfa",
    title: "AI Workflow",
    subtitle:
      "Yapay zekâ kodlama ajanlarıyla rastgele prompt'lar yerine tekrarlanabilir, denetlenebilir ve yüksek kaliteli yazılım üretmek için tasarlanmış açık kaynaklı mühendislik mimarisi. Keşif, karar kilitleme, teknik spesifikasyon, kontrollü geliştirme, sert kod incelemesi ve yan etki analizini kullandığın araçtan bağımsız tek bir uçtan uca akışta birleştirir.",
    githubCta: "GitHub'da İncele",
    skillsUnit: "skill",
    toolsUnit: "araç",
    ritualsUnit: "ritüel",
    quickInstall: "Hızlı Kurulum",
    copy: "Kopyala",
    copied: "Kopyalandı",
    tabsLabel: "AI Workflow görünümleri",
    tabOverview: "Genel Bakış",
    tabSkills: "Skill Kataloğu",
    tabRituals: "Agentic Ritüeller",
    pipelineHeading: "Çalışma Akışları",
    pipelineHint: "Detayını görmek için herhangi bir adıma tıkla.",
    entryLabel: "Giriş komutu",
    modeManual: "Manuel",
    modeAuto: "Otomatik",
    viewSource: "SKILL.md",
    principlesHeading: "Mimari İlkeler",
    principles: [
      {
        title: "Tek Kaynak (SSOT)",
        body: "Tüm skill'ler tek bir repoda tutulur ve symlink ile 5 AI aracına dağıtılır. Tek git pull, tüm araçları anında günceller.",
      },
      {
        title: "Context Hijyeni (.ai/)",
        body: "Kararlar .ai/decisions.md, teknik plan .ai/spec.md içinde git'ten gizli saklanır. Planlama sonrası /clear ile temiz oturumda kodlanabilir.",
      },
      {
        title: "Aşamalı Yükleme",
        body: "Büyük rehberler yalnızca dokunulan kategori için references/ altından yüklenir; yan etkili skill'ler manuel tetiklemeye kilitlidir.",
      },
      {
        title: "Çift Dilli Uyum",
        body: "Talimatlar yüksek tutarlılık için İngilizce yazılır; ancak Türkçe sorduğunda tüm rapor, özet ve kararları doğal Türkçe üretir.",
      },
    ],
    catalogHeading: "Skill Kataloğu",
    allCategory: "Tümü",
    searchPlaceholder: "Skill, komut veya etiket ara…",
    clearSearch: "Aramayı temizle",
    emptyTitle: "Eşleşen sonuç bulunamadı",
    emptyBody: "Farklı bir anahtar kelime dene veya aktif filtreleri temizle.",
    clearFilters: "Filtreleri temizle",
    refsBadge: "+ references",
    ritualsHeading: "Ekosistemden İlhamlar — 15 Agentic Ritüel",
    ritualsSubtitle:
      "Bu mimarinin arkasındaki temel pratikler: sektördeki öncü mühendislerin birincil yazılarından, konuşmalarından ve açık kaynak repolarından damıtılan 15 çalışma disiplini.",
    ritualsSearchPlaceholder: "Yazar, pratik veya kavram ara…",
    expandAll: "Tümünü aç",
    collapseAll: "Tümünü kapat",
    ritualsMappedLabel: "ai-workflow karşılığı",
    ritualsSourcesLabel: "Birincil kaynaklar",
    ritualsNote:
      "Tüm maddeler birincil yazılardan ve mühendislik bloglarından derlenmiştir; orijinal kaynak bağlantıları her maddenin içinde yer alır.",
    toolsHeading: "Desteklenen AI Araçları",
    colTool: "Araç",
    colDir: "Bağlanan Dizin",
    colTrigger: "Tetikleme",
    liveNote: "Bu sayfa doğrudan erdemuslu/ai-workflow catalog.json dosyasından beslenir.",
  },
  en: {
    backHome: "Home",
    title: "AI Workflow",
    subtitle:
      "An open-source engineering architecture built to replace ad-hoc prompting with repeatable, verifiable software delivery alongside AI coding agents. It unifies codebase discovery, decision locking, technical specification, disciplined implementation, strict code review, and blast-radius verification into one end-to-end workflow — independent of which agent harness you use.",
    githubCta: "View on GitHub",
    skillsUnit: "skills",
    toolsUnit: "tools",
    ritualsUnit: "rituals",
    quickInstall: "Quick Install",
    copy: "Copy",
    copied: "Copied",
    tabsLabel: "AI Workflow views",
    tabOverview: "Overview",
    tabSkills: "Skill Catalog",
    tabRituals: "Agentic Rituals",
    pipelineHeading: "Delivery Pipelines",
    pipelineHint: "Select any step to inspect its role and trigger command.",
    entryLabel: "Entry command",
    modeManual: "Manual",
    modeAuto: "Auto",
    viewSource: "SKILL.md",
    principlesHeading: "Architecture Principles",
    principles: [
      {
        title: "Single Source of Truth",
        body: "All skills live in one repository and symlink into 5 AI tools. A single git pull updates every assistant instantly.",
      },
      {
        title: "Context Hygiene (.ai/)",
        body: "Decisions and specs persist in git-excluded .ai/ files, letting you /clear chat context between planning and implementation.",
      },
      {
        title: "Progressive Disclosure",
        body: "Deep references load on demand per category, while high-impact skills set disable-model-invocation so agents never run them unprompted.",
      },
      {
        title: "Language-Adaptive Output",
        body: "Canonical English instructions for model precision, while responses automatically match your prompt or conversation language.",
      },
    ],
    catalogHeading: "Skill Catalog",
    allCategory: "All",
    searchPlaceholder: "Search skills, commands, or tags…",
    clearSearch: "Clear search",
    emptyTitle: "No matching results",
    emptyBody: "Try a different keyword or reset the active filters.",
    clearFilters: "Clear filters",
    refsBadge: "+ references",
    ritualsHeading: "Influences & Field Notes — 15 Agentic Rituals",
    ritualsSubtitle:
      "The engineering principles behind this architecture, distilled from primary essays, talks, and repositories by leading builders across the AI-native ecosystem.",
    ritualsSearchPlaceholder: "Search author, ritual, or concept…",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    ritualsMappedLabel: "Mapped in ai-workflow",
    ritualsSourcesLabel: "Primary sources",
    ritualsNote:
      "Synthesized from primary essays, talks, and engineering blogs; original source links are cited under every practice.",
    toolsHeading: "Supported AI Tools",
    colTool: "Tool",
    colDir: "Linked Directory",
    colTrigger: "Invocation",
    liveNote: "This page is powered directly by catalog.json from erdemuslu/ai-workflow.",
  },
} as const;

const categoryTranslationsTr: Record<string, string> = {
  pipeline: "0 → 1 Akış",
  quality: "Kalite & Güvenlik",
  frontend: "Frontend & UI",
  git: "Git & Teslimat",
  discovery: "Analiz & Araştırma",
};

function CopyButton({
  value,
  copyLabel,
  copiedLabel,
}: {
  value: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg border border-border bg-bg text-text-muted hover:text-text hover:border-text-faint transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {copied ? (
        <>
          <HiCheck className="w-3.5 h-3.5 text-accent" />
          <span className="text-accent">{copiedLabel}</span>
        </>
      ) : (
        <>
          <HiOutlineClipboardCopy className="w-3.5 h-3.5" />
          <span>{copyLabel}</span>
        </>
      )}
    </button>
  );
}

export function AiWorkflowShowcase({
  catalog,
}: {
  catalog: AiWorkflowCatalog;
}) {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [activePipelineId, setActivePipelineId] = useState<string>(
    catalog.pipelines[0]?.id ?? "feature-0-to-1"
  );
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    catalog.pipelines[0]?.steps?.[0] ?? catalog.skills[0]?.id ?? ""
  );
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");
  const [ritualQuery, setRitualQuery] = useState<string>("");
  const [selectedRitualId, setSelectedRitualId] = useState<string>(
    agenticRituals[0].id
  );
  const [openRituals, setOpenRituals] = useState<Set<string>>(
    () => new Set([agenticRituals[0].id])
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get("tab");
    const hash = window.location.hash.replace(/^#/, "");
    if (tabParam === "skills" || hash === "skills") {
      setActiveTab("skills");
    } else if (tabParam === "rituals" || hash === "rituals") {
      setActiveTab("rituals");
    }
  }, []);

  const selectTab = (next: WorkspaceTab) => {
    setActiveTab(next);
    const url = new URL(window.location.href);
    url.hash = "";
    if (next === "overview") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", next);
    }
    window.history.replaceState(null, "", url.pathname + url.search);
  };

  const skillById = useMemo(() => {
    const map = new Map<string, WorkflowSkill>();
    for (const skill of catalog.skills) {
      map.set(skill.id, skill);
    }
    return map;
  }, [catalog.skills]);

  const activePipeline = useMemo(
    () =>
      catalog.pipelines.find((p) => p.id === activePipelineId) ??
      catalog.pipelines[0],
    [catalog.pipelines, activePipelineId]
  );

  const pipelineStepIds = useMemo(() => {
    if (!activePipeline) return [];
    return activePipeline.steps ?? activePipeline.orchestrates ?? [];
  }, [activePipeline]);

  const inspectedSkill = useMemo(() => {
    if (selectedSkillId && pipelineStepIds.includes(selectedSkillId)) {
      return skillById.get(selectedSkillId);
    }
    if (activePipeline?.entrySkill && skillById.has(activePipeline.entrySkill)) {
      return skillById.get(activePipeline.entrySkill);
    }
    const firstId = pipelineStepIds[0];
    return firstId ? skillById.get(firstId) : catalog.skills[0];
  }, [selectedSkillId, pipelineStepIds, activePipeline, skillById, catalog.skills]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: catalog.skills.length };
    for (const skill of catalog.skills) {
      counts[skill.category] = (counts[skill.category] ?? 0) + 1;
    }
    return counts;
  }, [catalog.skills]);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.skills.filter((skill) => {
      if (activeCategory !== "all" && skill.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        skill.id.toLowerCase().includes(q) ||
        skill.title.toLowerCase().includes(q) ||
        skill.summary.toLowerCase().includes(q) ||
        skill.question.toLowerCase().includes(q) ||
        skill.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [catalog.skills, activeCategory, query]);

  const filteredRituals = useMemo(() => {
    const q = ritualQuery.trim().toLowerCase();
    if (!q) return agenticRituals;
    return agenticRituals.filter(
      (r) =>
        r.author.toLowerCase().includes(q) ||
        r.title.tr.toLowerCase().includes(q) ||
        r.title.en.toLowerCase().includes(q) ||
        r.summary.tr.toLowerCase().includes(q) ||
        r.summary.en.toLowerCase().includes(q) ||
        r.mappedSkills.some((s) => s.toLowerCase().includes(q))
    );
  }, [ritualQuery]);

  const activeRitual = useMemo(
    () =>
      filteredRituals.find((r) => r.id === selectedRitualId) ??
      filteredRituals[0],
    [filteredRituals, selectedRitualId]
  );

  const allVisibleRitualsOpen =
    filteredRituals.length > 0 &&
    filteredRituals.every((r) => openRituals.has(r.id));

  const toggleRitual = (id: string) => {
    setSelectedRitualId(id);
    setOpenRituals((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllRituals = () => {
    setOpenRituals(
      allVisibleRitualsOpen
        ? new Set()
        : new Set(filteredRituals.map((ritual) => ritual.id))
    );
  };

  const repoUrl = `https://github.com/${catalog.repo}`;
  const skillGithubUrl = (skillPath: string) =>
    `${repoUrl}/blob/main/${skillPath}`;

  const handlePipelineChange = (pipelineId: string) => {
    setActivePipelineId(pipelineId);
    const next = catalog.pipelines.find((p) => p.id === pipelineId);
    if (!next) return;
    const defaultStep =
      next.entrySkill ?? next.steps?.[0] ?? next.orchestrates?.[0];
    if (defaultStep) setSelectedSkillId(defaultStep);
  };

  const getCategoryLabel = (id: string, fallback: string) =>
    lang === "tr" ? categoryTranslationsTr[id] ?? fallback : fallback;

  const workspaceTabs: { id: WorkspaceTab; label: string; count?: number }[] = [
    { id: "overview", label: t.tabOverview },
    { id: "skills", label: t.tabSkills, count: catalog.skills.length },
    { id: "rituals", label: t.tabRituals, count: agenticRituals.length },
  ];

  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-3xl xl:max-w-6xl mx-auto px-6 py-12 md:py-16 xl:py-20">
        {/* Hero — Asymmetric 12-col split on xl+ */}
        <header className="mb-10 xl:grid xl:grid-cols-12 xl:gap-10 xl:items-end">
          <div className="xl:col-span-7 mb-7 xl:mb-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h1 className="text-3xl font-bold tracking-tight text-text font-serif text-balance">
                {t.title}
              </h1>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="xl:hidden inline-flex items-center gap-2 font-mono text-xs px-3.5 py-2 rounded-xl bg-text text-bg hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>{t.githubCta}</span>
              </a>
            </div>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[65ch] text-pretty mb-5">
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-text-faint tabular-nums">
              <span>
                {catalog.skills.length} {t.skillsUnit}
              </span>
              <span aria-hidden="true">/</span>
              <span>
                {agenticRituals.length} {t.ritualsUnit}
              </span>
              <span aria-hidden="true">/</span>
              <span>
                {catalog.supportedTools.length} {t.toolsUnit}
              </span>
              <span aria-hidden="true">/</span>
              <span>{catalog.license}</span>
              <span aria-hidden="true">/</span>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors duration-150"
              >
                {catalog.repo}
              </a>
            </div>
          </div>

          {/* Right column on xl+: GitHub CTA + Quick Install */}
          <div className="xl:col-span-5 flex flex-col gap-3">
            <div className="hidden xl:flex justify-end">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs px-3.5 py-2 rounded-xl bg-text text-bg hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>{t.githubCta}</span>
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-bg-secondary p-4">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="font-mono text-xs text-text-faint">
                  {t.quickInstall}
                </span>
                <CopyButton
                  value={INSTALL_COMMAND}
                  copyLabel={t.copy}
                  copiedLabel={t.copied}
                />
              </div>
              <pre className="subtle-scroll font-mono text-xs text-text overflow-x-auto leading-relaxed pb-1">
                <code>
                  {INSTALL_LINES.map((line, i) => (
                    <span key={line} className="block whitespace-pre">
                      <span className="select-none text-text-faint mr-2">$</span>
                      {line}
                      {i < INSTALL_LINES.length - 1 ? "\n" : ""}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </header>

        {/* Primary 3-Tab Workspace Switcher — Zero Scrollbar */}
        <div
          role="tablist"
          aria-label={t.tabsLabel}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border mb-10"
        >
          {workspaceTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(tab.id)}
                className={`relative inline-flex items-center gap-2 pb-3 text-sm whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-t ${
                  active
                    ? "text-text font-medium after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent"
                    : "text-text-muted hover:text-text"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                      active
                        ? "bg-accent/12 text-accent"
                        : "bg-bg-secondary text-text-faint"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Overview — Interactive Pipelines + Principles + Supported Tools */}
        {activeTab === "overview" && (
          <div role="tabpanel">
            <section className="mb-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-text">
                    {t.pipelineHeading}
                  </h2>
                  <p className="text-xs text-text-faint mt-1">
                    {t.pipelineHint}
                  </p>
                </div>

                {/* Pipeline switcher */}
                <div
                  role="tablist"
                  aria-label={t.pipelineHeading}
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-bg-secondary border border-border self-start shrink-0"
                >
                  {catalog.pipelines.map((pipeline) => {
                    const active = pipeline.id === activePipeline?.id;
                    return (
                      <button
                        key={pipeline.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handlePipelineChange(pipeline.id)}
                        className={`font-mono text-xs px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          active
                            ? "bg-bg text-text font-medium shadow-xs"
                            : "text-text-muted hover:text-text"
                        }`}
                      >
                        {pipelineTabLabels[pipeline.id] ?? pipeline.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activePipeline && (
                <div className="rounded-2xl border border-border bg-bg-secondary/60 p-5 xl:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <p className="text-sm text-text-muted max-w-[65ch]">
                      {activePipeline.description}
                    </p>
                    {activePipeline.entrySkill && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedSkillId(activePipeline.entrySkill!)
                        }
                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          inspectedSkill?.id === activePipeline.entrySkill
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border bg-bg text-text-muted hover:text-text"
                        }`}
                      >
                        {t.entryLabel}: /{activePipeline.entrySkill}
                      </button>
                    )}
                  </div>

                  {/* Ordered Step Rail */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {pipelineStepIds.map((stepId, index) => {
                      const shortName = stepId.replace(/^erdemuslu-/, "");
                      const isSelected = inspectedSkill?.id === stepId;
                      return (
                        <button
                          key={stepId}
                          type="button"
                          onClick={() => setSelectedSkillId(stepId)}
                          className={`inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isSelected
                              ? "border-accent bg-accent text-bg font-medium"
                              : "border-border bg-bg text-text-muted hover:text-text hover:border-text-faint"
                          }`}
                        >
                          <span
                            className={`tabular-nums text-[11px] ${
                              isSelected ? "opacity-80" : "text-text-faint"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{shortName}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step Inspector */}
                  {inspectedSkill && (
                    <div className="rounded-xl border border-border bg-bg p-4 xl:p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <code className="font-mono text-sm font-medium text-accent">
                              /{inspectedSkill.id}
                            </code>
                            <span className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-border text-text-faint">
                              {inspectedSkill.invocation === "manual"
                                ? t.modeManual
                                : t.modeAuto}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-text mt-1">
                            {inspectedSkill.title}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <CopyButton
                            value={`/${inspectedSkill.id}`}
                            copyLabel={t.copy}
                            copiedLabel={t.copied}
                          />
                          <a
                            href={skillGithubUrl(inspectedSkill.path)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <span>{t.viewSource}</span>
                            <HiExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <p className="text-xs italic text-text-faint mb-2">
                        &ldquo;{inspectedSkill.question}&rdquo;
                      </p>
                      <p className="text-sm text-text-muted leading-relaxed max-w-[70ch]">
                        {inspectedSkill.summary}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Principles + Supported Tools — Side-by-side on xl+ */}
            <div className="xl:grid xl:grid-cols-12 xl:gap-12 xl:items-start mb-14">
              {/* Architecture Principles */}
              <section className="xl:col-span-6 mb-14 xl:mb-0">
                <h2 className="font-serif text-xl font-semibold text-text mb-5">
                  {t.principlesHeading}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-border">
                  {t.principles.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`py-5 border-b border-border ${
                        idx % 2 === 0 ? "sm:pr-5" : "sm:pl-5 sm:border-l"
                      }`}
                    >
                      <h3 className="text-sm font-semibold text-text mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Supported AI Tools Table */}
              <section className="xl:col-span-6">
                <h2 className="font-serif text-xl font-semibold text-text mb-5">
                  {t.toolsHeading}
                </h2>
                <div className="subtle-scroll overflow-x-auto rounded-2xl border border-border">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border bg-bg-secondary/70 font-mono text-[11px] uppercase tracking-wider text-text-faint">
                        <th className="py-2.5 px-4 font-medium">{t.colTool}</th>
                        <th className="py-2.5 px-4 font-medium">{t.colDir}</th>
                        <th className="py-2.5 px-4 font-medium">
                          {t.colTrigger}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-xs">
                      {catalog.supportedTools.map((tool) => (
                        <tr key={tool.name}>
                          <td className="py-3 px-4 font-medium text-text whitespace-nowrap">
                            {tool.name}
                          </td>
                          <td className="py-3 px-4 font-mono text-text-muted whitespace-nowrap">
                            {tool.directory}
                          </td>
                          <td className="py-3 px-4 font-mono text-accent whitespace-nowrap">
                            {tool.trigger}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: Full Skill Catalog — 2-column editorial grid on xl+ */}
        {activeTab === "skills" && (
          <section role="tabpanel" className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="font-serif text-xl font-semibold text-text">
                {t.catalogHeading}
              </h2>

              <div className="relative w-full sm:w-72">
                <HiSearch
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-text-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full font-mono text-xs pl-8 pr-8 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text placeholder:text-text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={t.clearSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-faint hover:text-text cursor-pointer p-0.5"
                  >
                    <HiX className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  activeCategory === "all"
                    ? "border-text bg-text text-bg"
                    : "border-border text-text-muted hover:text-text hover:border-text-faint"
                }`}
              >
                <span>{t.allCategory}</span>
                <span className="tabular-nums opacity-75">
                  {categoryCounts.all ?? 0}
                </span>
              </button>
              {catalog.categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      active
                        ? "border-text bg-text text-bg"
                        : "border-border text-text-muted hover:text-text hover:border-text-faint"
                    }`}
                  >
                    <span>{getCategoryLabel(cat.id, cat.label)}</span>
                    <span className="tabular-nums opacity-75">
                      {categoryCounts[cat.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredSkills.length === 0 ? (
              <div className="rounded-2xl border border-border bg-bg-secondary/40 px-6 py-10 text-center">
                <p className="text-sm font-medium text-text mb-1">
                  {t.emptyTitle}
                </p>
                <p className="text-xs text-text-muted mb-4">{t.emptyBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    setQuery("");
                  }}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg border border-border bg-bg text-text hover:border-text-faint transition-colors duration-150 cursor-pointer"
                >
                  {t.clearFilters}
                </button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-10 border-t border-border">
                {filteredSkills.map((skill) => (
                  <li key={skill.id} className="py-4 border-b border-border">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <a
                            href={skillGithubUrl(skill.path)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs font-medium text-accent hover:text-accent-hover underline-offset-4 hover:underline"
                          >
                            /{skill.id}
                          </a>
                          <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-bg-secondary text-text-faint">
                            {skill.invocation === "manual"
                              ? t.modeManual
                              : t.modeAuto}
                          </span>
                          {skill.hasReferences && (
                            <span className="font-mono text-[11px] text-text-faint">
                              {t.refsBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-text mb-1">
                          {skill.title}
                        </p>
                        <p className="text-xs text-text-muted leading-relaxed">
                          {skill.summary}
                        </p>
                      </div>

                      <a
                        href={skillGithubUrl(skill.path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${skill.id} ${t.viewSource}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-text-faint hover:text-accent transition-colors duration-150 shrink-0 mt-0.5"
                      >
                        <span>{t.viewSource}</span>
                        <HiExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* TAB 3: 15 Agentic Rituals — Master-Detail Split on xl+, Accordion on < xl */}
        {activeTab === "rituals" && (
          <section role="tabpanel" className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div className="max-w-[65ch]">
                <h2 className="font-serif text-xl font-semibold text-text text-balance">
                  {t.ritualsHeading}
                </h2>
                <p className="text-xs sm:text-sm text-text-muted mt-1.5 leading-relaxed">
                  {t.ritualsSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="relative w-full sm:w-64">
                  <HiSearch
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-text-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={ritualQuery}
                    onChange={(e) => setRitualQuery(e.target.value)}
                    placeholder={t.ritualsSearchPlaceholder}
                    aria-label={t.ritualsSearchPlaceholder}
                    className="w-full font-mono text-xs pl-8 pr-8 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text placeholder:text-text-faint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  />
                  {ritualQuery && (
                    <button
                      type="button"
                      onClick={() => setRitualQuery("")}
                      aria-label={t.clearSearch}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-faint hover:text-text cursor-pointer p-0.5"
                    >
                      <HiX className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={toggleAllRituals}
                  className="xl:hidden font-mono text-xs px-3 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text-muted hover:text-text hover:border-text-faint transition-colors duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {allVisibleRitualsOpen ? t.collapseAll : t.expandAll}
                </button>
              </div>
            </div>

            {filteredRituals.length === 0 ? (
              <div className="rounded-2xl border border-border bg-bg-secondary/40 px-6 py-10 text-center">
                <p className="text-sm font-medium text-text mb-1">
                  {t.emptyTitle}
                </p>
                <p className="text-xs text-text-muted mb-4">{t.emptyBody}</p>
                <button
                  type="button"
                  onClick={() => setRitualQuery("")}
                  className="font-mono text-xs px-3 py-1.5 rounded-lg border border-border bg-bg text-text hover:border-text-faint transition-colors duration-150 cursor-pointer"
                >
                  {t.clearFilters}
                </button>
              </div>
            ) : (
              <>
                {/* Desktop xl+: Master-Detail Split */}
                <div className="hidden xl:grid xl:grid-cols-12 xl:gap-10 xl:items-start">
                  <ul className="xl:col-span-5 divide-y divide-border border-y border-border">
                    {filteredRituals.map((ritual) => {
                      const isActive = activeRitual?.id === ritual.id;
                      return (
                        <li key={ritual.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedRitualId(ritual.id)}
                            aria-current={isActive ? "true" : undefined}
                            className={`w-full py-3 px-3 -mx-3 text-left flex items-baseline gap-3 rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                              isActive
                                ? "bg-bg-secondary text-text"
                                : "hover:bg-bg-secondary/50 text-text-muted hover:text-text"
                            }`}
                          >
                            <span
                              className={`font-mono text-xs tabular-nums shrink-0 ${
                                isActive ? "text-accent" : "text-text-faint"
                              }`}
                            >
                              {ritual.number}
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="block font-mono text-[11px] text-accent">
                                {ritual.author}
                              </span>
                              <span
                                className={`block text-xs mt-0.5 leading-snug ${
                                  isActive
                                    ? "font-medium text-text"
                                    : "text-text-muted"
                                }`}
                              >
                                {ritual.title[lang]}
                              </span>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {activeRitual && (
                    <article className="xl:col-span-7 xl:sticky xl:top-24 rounded-2xl border border-border bg-bg-secondary/60 p-7 space-y-5">
                      <div>
                        <div className="flex items-center gap-2.5 font-mono text-xs mb-2">
                          <span className="text-text-faint tabular-nums">
                            {activeRitual.number} / 15
                          </span>
                          <span aria-hidden="true" className="text-border">
                            |
                          </span>
                          <span className="text-accent font-medium">
                            {activeRitual.author}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-text text-balance">
                          {activeRitual.title[lang]}
                        </h3>
                      </div>

                      <p className="text-sm text-text-muted leading-relaxed max-w-[65ch]">
                        {activeRitual.summary[lang]}
                      </p>

                      <div className="pt-4 border-t border-border space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-xs text-text-faint mr-1">
                            {t.ritualsMappedLabel}:
                          </span>
                          {activeRitual.mappedSkills.map((skillId) => {
                            const found = skillById.get(skillId);
                            const href = found
                              ? skillGithubUrl(found.path)
                              : repoUrl;
                            return (
                              <a
                                key={skillId}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-xs px-2.5 py-1 rounded-lg border border-border bg-bg text-accent hover:border-accent/50 transition-colors duration-150"
                              >
                                /{skillId}
                              </a>
                            );
                          })}
                        </div>

                        <div className="space-y-1.5">
                          <span className="block font-mono text-xs text-text-faint">
                            {t.ritualsSourcesLabel}:
                          </span>
                          <ul className="space-y-1.5">
                            {activeRitual.sources.map((source) => (
                              <li key={source.url}>
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs text-text-muted hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors duration-150"
                                >
                                  <span>{source.label}</span>
                                  <HiExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  )}
                </div>

                {/* Mobile & Laptop < xl: Expandable Accordion */}
                <ul className="xl:hidden divide-y divide-border border-y border-border">
                  {filteredRituals.map((ritual) => {
                    const isOpen = openRituals.has(ritual.id);
                    return (
                      <li key={ritual.id}>
                        <button
                          type="button"
                          onClick={() => toggleRitual(ritual.id)}
                          aria-expanded={isOpen}
                          className="w-full py-3.5 text-left flex items-start sm:items-center justify-between gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-lg"
                        >
                          <div className="flex items-baseline gap-3 min-w-0 flex-1">
                            <span className="font-mono text-xs text-text-faint tabular-nums shrink-0">
                              {ritual.number}
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="font-mono text-xs text-accent mr-2">
                                {ritual.author}
                              </span>
                              <span className="text-sm font-medium text-text group-hover:text-accent transition-colors duration-150">
                                {ritual.title[lang]}
                              </span>
                            </div>
                          </div>
                          <HiChevronDown
                            aria-hidden="true"
                            className={`w-4 h-4 text-text-faint shrink-0 mt-0.5 sm:mt-0 transition-transform duration-150 motion-reduce:transition-none ${
                              isOpen ? "rotate-180 text-text" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="pb-5 pl-7 sm:pl-8 pr-2 space-y-3.5">
                            <p className="text-xs sm:text-sm text-text-muted leading-relaxed max-w-[65ch]">
                              {ritual.summary[lang]}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[11px] text-text-faint mr-1">
                                {t.ritualsMappedLabel}:
                              </span>
                              {ritual.mappedSkills.map((skillId) => {
                                const found = skillById.get(skillId);
                                const href = found
                                  ? skillGithubUrl(found.path)
                                  : repoUrl;
                                return (
                                  <a
                                    key={skillId}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-border bg-bg-secondary/70 text-accent hover:border-accent/50 transition-colors duration-150"
                                  >
                                    /{skillId}
                                  </a>
                                );
                              })}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                              <span className="font-mono text-[11px] text-text-faint">
                                {t.ritualsSourcesLabel}:
                              </span>
                              {ritual.sources.map((source) => (
                                <a
                                  key={source.url}
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors duration-150"
                                >
                                  <span>{source.label}</span>
                                  <HiExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            <p className="font-mono text-[11px] text-text-faint mt-4">
              {t.ritualsNote}
            </p>
          </section>
        )}

        {/* Footer */}
        <footer className="pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-mono text-xs text-text-faint">{t.liveNote}</p>
          <Link
            href="/"
            className="font-mono text-xs text-text-muted hover:text-accent transition-colors duration-150"
          >
            &larr; {t.backHome}
          </Link>
        </footer>
      </div>
    </main>
  );
}
