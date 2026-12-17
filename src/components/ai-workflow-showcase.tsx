"use client";

import { useEffect, useMemo, useState, type KeyboardEvent } from "react";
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
import { pipelineDescriptionsTr, skillCopyTr } from "@/data/ai-workflow-tr";
import { useLanguage } from "./language-provider";

export type WorkspaceTab = "overview" | "skills" | "rituals";

const INSTALL_LINES = [
  "git clone https://github.com/erdemuslu/ai-workflow.git ~/ai-workflow",
  "cd ~/ai-workflow && ./install.sh",
];
const INSTALL_COMMAND = INSTALL_LINES.join("\n");
const FIRST_COMMAND = "/erdemuslu-frame";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

const pipelineTabLabels: Record<"tr" | "en", Record<string, string>> = {
  tr: {
    "feature-0-to-1": "0 → 1 Akışı",
    "isolated-autopilot": "Otopilot",
    "pre-pr-360-gate": "360° Denetim",
  },
  en: {
    "feature-0-to-1": "0 → 1 Pipeline",
    "isolated-autopilot": "Autopilot",
    "pre-pr-360-gate": "360° Audit",
  },
};

const uiCopy = {
  tr: {
    backHome: "Ana sayfa",
    title: "AI Workflow",
    tagline: "Prompt'tan PR'a, tekrarlanabilir bir yapay zekâ ajanı akışı.",
    subtitle:
      "Kodlama ajanlarıyla rastgele prompt'lar yerine tekrarlanabilir ve denetlenebilir yazılım üretmek için açık kaynaklı bir mühendislik mimarisi. Keşiften PR'a kadar her adım, kullandığın araçtan bağımsız tek bir akışta ilerler.",
    githubCta: "GitHub'da İncele",
    skillsUnit: "skill",
    toolsUnit: "araç",
    ritualsUnit: "ritüel",
    quickInstall: "Hızlı Kurulum",
    installNote:
      "Skill'leri desteklenen araçların dizinlerine symlink'ler. Güncellemek için ~/ai-workflow içinde git pull yeterli.",
    firstRunLabel: "Sonra ilk komutu dene:",
    firstRunArg: "<fikrin>",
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
    principles: (toolCount: number) => [
      {
        title: "Tek Kaynak (SSOT)",
        body: `Tüm skill'ler tek bir repoda tutulur ve symlink ile ${toolCount} AI aracına dağıtılır. Tek bir git pull tüm araçları anında günceller.`,
      },
      {
        title: "Context Hijyeni (.ai/)",
        body: "Kararlar .ai/decisions.md, teknik plan .ai/spec.md dosyasında tutulur ve .gitignore ile git dışında kalır. Planlamadan sonra /clear ile temiz bir oturumda kodlamaya geçebilirsin.",
      },
      {
        title: "Aşamalı Yükleme",
        body: "Detaylı referanslar yalnızca ihtiyaç anında references/ altından yüklenir. Yan etkisi olan skill'ler disable-model-invocation ile manuel tetiklemeye kilitlidir.",
      },
      {
        title: "Dile Uyumlu Çıktı",
        body: "Talimatlar tutarlılık için İngilizce yazılır; raporlar, özetler ve kararlar ise senin yazdığın dilde üretilir.",
      },
    ],
    catalogHeading: "Skill Kataloğu",
    catalogLegend:
      "Otomatik: ajan bağlama göre kendisi çağırabilir. Manuel: yalnızca sen tetiklersin. + references: detaylı rehberler ihtiyaç anında yüklenir.",
    allCategory: "Tümü",
    searchPlaceholder: "Skill, komut veya etiket ara…",
    clearSearch: "Aramayı temizle",
    emptyTitle: "Eşleşen sonuç bulunamadı",
    emptyBody: "Farklı bir anahtar kelime dene veya aktif filtreleri temizle.",
    clearFilters: "Filtreleri temizle",
    refsBadge: "+ references",
    ritualsHeading: (count: number) =>
      `Ekosistemden İlhamlar — ${count} Agentic Ritüel`,
    ritualsSubtitle: (count: number) =>
      `Bu mimarinin arkasındaki temel pratikler: sektördeki öncü mühendislerin birincil yazılarından, konuşmalarından ve açık kaynak repolarından damıtılan ${count} çalışma disiplini.`,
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
    liveNote:
      "Skill kataloğu erdemuslu/ai-workflow reposundaki catalog.json'dan 5 dakikada bir güncellenir; erişilemezse son kayıtlı kopya gösterilir.",
  },
  en: {
    backHome: "Home",
    title: "AI Workflow",
    tagline: "From prompt to PR: a repeatable workflow for AI coding agents.",
    subtitle:
      "An open-source engineering architecture for shipping repeatable, verifiable software with AI coding agents instead of ad-hoc prompts. Every step from discovery to PR runs as one workflow, whichever AI coding tool you use.",
    githubCta: "View on GitHub",
    skillsUnit: "skills",
    toolsUnit: "tools",
    ritualsUnit: "rituals",
    quickInstall: "Quick Install",
    installNote:
      "Symlinks the skills into each supported tool's directory. Run git pull in ~/ai-workflow to update.",
    firstRunLabel: "Then try your first command:",
    firstRunArg: "<your idea>",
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
    principles: (toolCount: number) => [
      {
        title: "Single Source of Truth",
        body: `All skills live in one repository and symlink into ${toolCount} AI tools. A single git pull updates every tool instantly.`,
      },
      {
        title: "Context Hygiene (.ai/)",
        body: "Decisions and specs persist in git-ignored .ai/ files, letting you /clear chat context between planning and implementation.",
      },
      {
        title: "Progressive Disclosure",
        body: "Deep references load from references/ only when needed, while skills with side effects set disable-model-invocation so agents never run them unprompted.",
      },
      {
        title: "Language-Adaptive Output",
        body: "Instructions are written in English for model precision; reports, summaries, and decisions follow the language you write in.",
      },
    ],
    catalogHeading: "Skill Catalog",
    catalogLegend:
      "Auto: the agent can invoke it from context. Manual: only you trigger it. + references: deep guides load on demand.",
    allCategory: "All",
    searchPlaceholder: "Search skills, commands, or tags…",
    clearSearch: "Clear search",
    emptyTitle: "No matching results",
    emptyBody: "Try a different keyword or reset the active filters.",
    clearFilters: "Clear filters",
    refsBadge: "+ references",
    ritualsHeading: (count: number) =>
      `Influences & Field Notes — ${count} Agentic Rituals`,
    ritualsSubtitle: (count: number) =>
      `The ${count} engineering practices behind this architecture, distilled from primary essays, talks, and repositories by leading builders across the AI-native ecosystem.`,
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
    liveNote:
      "The skill catalog syncs every 5 minutes from catalog.json in erdemuslu/ai-workflow; if it is unreachable, the last saved snapshot is shown.",
  },
};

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
      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border border-border bg-bg text-text-muted hover:text-text hover:border-text-faint transition-colors duration-150 cursor-pointer shrink-0 ${FOCUS_RING}`}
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

function ClearSearchButton({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-text-faint hover:text-text cursor-pointer p-0.5 rounded ${FOCUS_RING}`}
    >
      <HiX className="w-3.5 h-3.5" />
    </button>
  );
}

function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title: string;
  body: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border bg-bg-secondary/40 px-6 py-10 text-center">
      <p className="text-sm font-medium text-text mb-1">{title}</p>
      <p className="text-sm text-text-muted mb-4">{body}</p>
      <button
        type="button"
        onClick={onAction}
        className={`text-xs px-3 py-1.5 rounded-lg border border-border bg-bg text-text hover:border-text-faint transition-colors duration-150 cursor-pointer ${FOCUS_RING}`}
      >
        {actionLabel}
      </button>
    </div>
  );
}

export function AiWorkflowShowcase({
  catalog,
  initialTab = "overview",
}: {
  catalog: AiWorkflowCatalog;
  initialTab?: WorkspaceTab;
}) {
  const { lang } = useLanguage();
  const t = uiCopy[lang];

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialTab);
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

  // ?tab= is resolved on the server; legacy #skills / #rituals hashes only exist client-side.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (hash === "skills" || hash === "rituals") setActiveTab(hash);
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
      const tr = lang === "tr" ? skillCopyTr[skill.id] : undefined;
      map.set(skill.id, tr ? { ...skill, ...tr } : skill);
    }
    return map;
  }, [catalog.skills, lang]);

  const skills = useMemo(() => [...skillById.values()], [skillById]);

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

  // Only `steps` pipelines are a true sequence; `orchestrates` may run in parallel.
  const isSequentialPipeline = Boolean(activePipeline?.steps);

  const pipelineDescription =
    (lang === "tr" && activePipeline
      ? pipelineDescriptionsTr[activePipeline.id]
      : undefined) ?? activePipeline?.description;

  const inspectedSkill = useMemo(() => {
    if (selectedSkillId && pipelineStepIds.includes(selectedSkillId)) {
      return skillById.get(selectedSkillId);
    }
    if (activePipeline?.entrySkill && skillById.has(activePipeline.entrySkill)) {
      return skillById.get(activePipeline.entrySkill);
    }
    const firstId = pipelineStepIds[0];
    return firstId ? skillById.get(firstId) : skills[0];
  }, [selectedSkillId, pipelineStepIds, activePipeline, skillById, skills]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: skills.length };
    for (const skill of skills) {
      counts[skill.category] = (counts[skill.category] ?? 0) + 1;
    }
    return counts;
  }, [skills]);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((skill) => {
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
  }, [skills, activeCategory, query]);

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
    { id: "skills", label: t.tabSkills, count: skills.length },
    { id: "rituals", label: t.tabRituals, count: agenticRituals.length },
  ];

  // WAI-ARIA tabs: arrow keys move between tabs, Home/End jump to the edges.
  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = workspaceTabs.findIndex((tab) => tab.id === activeTab);
    const last = workspaceTabs.length - 1;
    const nextIndex = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    const nextId = workspaceTabs[nextIndex].id;
    selectTab(nextId);
    document.getElementById(`tab-${nextId}`)?.focus();
  };

  const principles = t.principles(catalog.supportedTools.length);

  return (
    <main id="main" className="atelier-main min-h-screen">
      <div className="max-w-3xl xl:max-w-6xl mx-auto px-6 py-12 md:py-16 xl:py-20">
        {/* Hero — Asymmetric 12-col split on xl+ */}
        <header className="mb-10 xl:grid xl:grid-cols-12 xl:gap-10 xl:items-end">
          <div className="xl:col-span-7 mb-7 xl:mb-0">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight text-text font-serif text-balance">
                {t.title}
              </h1>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`xl:hidden inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl bg-text text-bg hover:opacity-90 transition-opacity duration-150 ${FOCUS_RING} focus-visible:ring-offset-2 focus-visible:ring-offset-bg`}
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>{t.githubCta}</span>
              </a>
            </div>

            <p className="font-serif text-lg text-text text-balance mb-3">
              {t.tagline}
            </p>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-[65ch] text-pretty mb-5">
              {t.subtitle}
            </p>

            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-faint tabular-nums">
              <span>
                {skills.length} {t.skillsUnit}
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
            </p>
          </div>

          {/* Right column on xl+: GitHub CTA + Quick Install */}
          <div className="xl:col-span-5 flex flex-col gap-3">
            <div className="hidden xl:flex justify-end">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-medium px-3.5 py-2 rounded-xl bg-text text-bg hover:opacity-90 transition-opacity duration-150 ${FOCUS_RING} focus-visible:ring-offset-2 focus-visible:ring-offset-bg`}
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>{t.githubCta}</span>
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-bg-secondary p-4">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span className="text-xs font-medium text-text-muted">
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
              <div className="mt-3 pt-3 border-t border-border space-y-1.5 text-xs text-text-muted leading-relaxed">
                <p>{t.installNote}</p>
                <p>
                  {t.firstRunLabel}{" "}
                  <code className="font-mono text-accent">
                    {FIRST_COMMAND} {t.firstRunArg}
                  </code>
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Primary 3-Tab Workspace Switcher */}
        <div
          role="tablist"
          aria-label={t.tabsLabel}
          onKeyDown={handleTabKeyDown}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border mb-10"
        >
          {workspaceTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                className={`relative inline-flex items-center gap-2 pb-3 text-sm whitespace-nowrap transition-colors duration-150 cursor-pointer rounded-t ${FOCUS_RING} ${
                  active
                    ? "text-text font-medium after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent"
                    : "text-text-muted hover:text-text"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-md tabular-nums ${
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
          <div
            role="tabpanel"
            id="panel-overview"
            aria-labelledby="tab-overview"
          >
            <section className="mb-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-text">
                    {t.pipelineHeading}
                  </h2>
                  <p className="text-xs text-text-muted mt-1">
                    {t.pipelineHint}
                  </p>
                </div>

                {/* Pipeline switcher */}
                <div
                  role="group"
                  aria-label={t.pipelineHeading}
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-bg-secondary border border-border self-start shrink-0"
                >
                  {catalog.pipelines.map((pipeline) => {
                    const active = pipeline.id === activePipeline?.id;
                    return (
                      <button
                        key={pipeline.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handlePipelineChange(pipeline.id)}
                        className={`text-xs px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors duration-150 cursor-pointer ${FOCUS_RING} ${
                          active
                            ? "bg-bg text-text font-medium shadow-xs"
                            : "text-text-muted hover:text-text"
                        }`}
                      >
                        {pipelineTabLabels[lang][pipeline.id] ?? pipeline.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activePipeline && (
                <div className="rounded-2xl border border-border bg-bg-secondary/60 p-5 xl:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <p className="text-sm text-text-muted max-w-[65ch]">
                      {pipelineDescription}
                    </p>
                    {activePipeline.entrySkill && (
                      <button
                        type="button"
                        aria-pressed={
                          inspectedSkill?.id === activePipeline.entrySkill
                        }
                        onClick={() =>
                          setSelectedSkillId(activePipeline.entrySkill!)
                        }
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-colors duration-150 cursor-pointer ${FOCUS_RING} ${
                          inspectedSkill?.id === activePipeline.entrySkill
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-border bg-bg text-text-muted hover:text-text"
                        }`}
                      >
                        {t.entryLabel}:{" "}
                        <span className="font-mono">
                          /{activePipeline.entrySkill}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Step Rail — numbered only when the pipeline is a true sequence */}
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {pipelineStepIds.map((stepId, index) => {
                      const shortName = stepId.replace(/^erdemuslu-/, "");
                      const isSelected = inspectedSkill?.id === stepId;
                      return (
                        <button
                          key={stepId}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setSelectedSkillId(stepId)}
                          className={`inline-flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-xl border transition-colors duration-150 cursor-pointer ${FOCUS_RING} ${
                            isSelected
                              ? "border-accent bg-accent text-bg font-medium"
                              : "border-border bg-bg text-text-muted hover:text-text hover:border-text-faint"
                          }`}
                        >
                          {isSequentialPipeline && (
                            <span
                              className={`tabular-nums ${
                                isSelected ? "opacity-80" : "text-text-faint"
                              }`}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          )}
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
                            <span className="text-xs px-2 py-0.5 rounded-md border border-border text-text-muted">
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
                            className={`inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-lg border border-border text-text-muted hover:text-accent hover:border-accent/50 transition-colors duration-150 ${FOCUS_RING}`}
                          >
                            <span>{t.viewSource}</span>
                            <HiExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <p className="text-sm italic text-text-muted mb-2">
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
                  {principles.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`py-5 border-b border-border ${
                        idx % 2 === 0 ? "sm:pr-5" : "sm:pl-5 sm:border-l"
                      }`}
                    >
                      <h3 className="text-sm font-semibold text-text mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed">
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
                      <tr className="border-b border-border bg-bg-secondary/70 text-xs text-text-muted">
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
          <section
            role="tabpanel"
            id="panel-skills"
            aria-labelledby="tab-skills"
            className="mb-14"
          >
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
                  className={`w-full text-sm pl-8 pr-8 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text placeholder:text-text-faint ${FOCUS_RING}`}
                />
                {query && (
                  <ClearSearchButton
                    onClick={() => setQuery("")}
                    label={t.clearSearch}
                  />
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                { id: "all", label: t.allCategory },
                ...catalog.categories.map((cat) => ({
                  id: cat.id,
                  label: getCategoryLabel(cat.id, cat.label),
                })),
              ].map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-colors duration-150 cursor-pointer ${FOCUS_RING} ${
                      active
                        ? "border-text bg-text text-bg"
                        : "border-border text-text-muted hover:text-text hover:border-text-faint"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="tabular-nums opacity-75">
                      {categoryCounts[cat.id] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-text-muted leading-relaxed mb-6 max-w-[75ch]">
              {t.catalogLegend}
            </p>

            {filteredSkills.length === 0 ? (
              <EmptyState
                title={t.emptyTitle}
                body={t.emptyBody}
                actionLabel={t.clearFilters}
                onAction={() => {
                  setActiveCategory("all");
                  setQuery("");
                }}
              />
            ) : (
              <ul className="grid grid-cols-1 xl:grid-cols-2 xl:gap-x-10 border-t border-border">
                {filteredSkills.map((skill) => (
                  <li key={skill.id} className="py-4 border-b border-border">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <code className="font-mono text-xs font-medium text-accent">
                            /{skill.id}
                          </code>
                          <span className="text-xs px-1.5 py-0.5 rounded bg-bg-secondary text-text-muted">
                            {skill.invocation === "manual"
                              ? t.modeManual
                              : t.modeAuto}
                          </span>
                          {skill.hasReferences && (
                            <span className="text-xs text-text-faint">
                              {t.refsBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-text mb-1">
                          {skill.title}
                        </p>
                        <p className="text-sm italic text-text-muted mb-1">
                          &ldquo;{skill.question}&rdquo;
                        </p>
                        <p className="text-sm text-text-muted leading-relaxed">
                          {skill.summary}
                        </p>
                      </div>

                      <a
                        href={skillGithubUrl(skill.path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${skill.id} ${t.viewSource}`}
                        className={`inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-accent transition-colors duration-150 shrink-0 mt-0.5 rounded ${FOCUS_RING}`}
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

        {/* TAB 3: Agentic Rituals — Master-Detail Split on xl+, Accordion on < xl */}
        {activeTab === "rituals" && (
          <section
            role="tabpanel"
            id="panel-rituals"
            aria-labelledby="tab-rituals"
            className="mb-14"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div className="max-w-[65ch]">
                <h2 className="font-serif text-xl font-semibold text-text text-balance">
                  {t.ritualsHeading(agenticRituals.length)}
                </h2>
                <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                  {t.ritualsSubtitle(agenticRituals.length)}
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
                    className={`w-full text-sm pl-8 pr-8 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text placeholder:text-text-faint ${FOCUS_RING}`}
                  />
                  {ritualQuery && (
                    <ClearSearchButton
                      onClick={() => setRitualQuery("")}
                      label={t.clearSearch}
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={toggleAllRituals}
                  className={`xl:hidden text-xs px-3 py-2 rounded-xl border border-border bg-bg-secondary/60 text-text-muted hover:text-text hover:border-text-faint transition-colors duration-150 cursor-pointer shrink-0 ${FOCUS_RING}`}
                >
                  {allVisibleRitualsOpen ? t.collapseAll : t.expandAll}
                </button>
              </div>
            </div>

            {filteredRituals.length === 0 ? (
              <EmptyState
                title={t.emptyTitle}
                body={t.emptyBody}
                actionLabel={t.clearFilters}
                onAction={() => setRitualQuery("")}
              />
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
                            aria-pressed={isActive}
                            className={`w-full py-3 px-3 -mx-3 text-left flex items-baseline gap-3 rounded-xl transition-colors duration-150 cursor-pointer ${FOCUS_RING} ${
                              isActive
                                ? "bg-bg-secondary text-text"
                                : "hover:bg-bg-secondary/50 text-text-muted hover:text-text"
                            }`}
                          >
                            <span
                              className={`text-xs tabular-nums shrink-0 ${
                                isActive ? "text-accent" : "text-text-faint"
                              }`}
                            >
                              {ritual.number}
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="block text-xs text-accent">
                                {ritual.author}
                              </span>
                              <span
                                className={`block text-sm mt-0.5 leading-snug ${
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
                        <div className="flex items-center gap-2.5 text-xs mb-2">
                          <span className="text-text-faint tabular-nums">
                            {activeRitual.number} / {agenticRituals.length}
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
                          <span className="text-xs text-text-muted mr-1">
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
                                className={`font-mono text-xs px-2.5 py-1 rounded-lg border border-border bg-bg text-accent hover:border-accent/50 transition-colors duration-150 ${FOCUS_RING}`}
                              >
                                /{skillId}
                              </a>
                            );
                          })}
                        </div>

                        <div className="space-y-1.5">
                          <span className="block text-xs text-text-muted">
                            {t.ritualsSourcesLabel}:
                          </span>
                          <ul className="space-y-1.5">
                            {activeRitual.sources.map((source) => (
                              <li key={source.url}>
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors duration-150"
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
                          className={`w-full py-3.5 text-left flex items-start sm:items-center justify-between gap-3 cursor-pointer group rounded-lg focus-visible:ring-inset ${FOCUS_RING}`}
                        >
                          <div className="flex items-baseline gap-3 min-w-0 flex-1">
                            <span className="text-xs text-text-faint tabular-nums shrink-0">
                              {ritual.number}
                            </span>
                            <div className="min-w-0 flex-1">
                              <span className="text-xs text-accent mr-2">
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
                            <p className="text-sm text-text-muted leading-relaxed max-w-[65ch]">
                              {ritual.summary[lang]}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs text-text-muted mr-1">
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
                                    className={`font-mono text-xs px-2 py-0.5 rounded-md border border-border bg-bg-secondary/70 text-accent hover:border-accent/50 transition-colors duration-150 ${FOCUS_RING}`}
                                  >
                                    /{skillId}
                                  </a>
                                );
                              })}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                              <span className="text-xs text-text-muted">
                                {t.ritualsSourcesLabel}:
                              </span>
                              {ritual.sources.map((source) => (
                                <a
                                  key={source.url}
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-accent underline underline-offset-4 decoration-border hover:decoration-accent transition-colors duration-150"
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

            <p className="text-xs text-text-faint mt-4">{t.ritualsNote}</p>
          </section>
        )}

        {/* Footer */}
        <footer className="pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs text-text-faint">{t.liveNote}</p>
          <Link
            href="/"
            className={`text-xs text-text-muted hover:text-accent transition-colors duration-150 rounded ${FOCUS_RING}`}
          >
            &larr; {t.backHome}
          </Link>
        </footer>
      </div>
    </main>
  );
}
