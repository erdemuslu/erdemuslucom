export interface RitualSource {
  label: string;
  url: string;
}

export interface AgenticRitual {
  id: string;
  number: string;
  author: string;
  title: {
    tr: string;
    en: string;
  };
  summary: {
    tr: string;
    en: string;
  };
  mappedSkills: string[];
  sources: RitualSource[];
}

export const agenticRituals: AgenticRitual[] = [
  {
    id: "engineer-the-harness",
    number: "01",
    author: "Mitchell Hashimoto",
    title: {
      tr: "Engineer the Harness — Hata Bir Kez Yaşandıysa İmkansız Olsun",
      en: "Engineer the Harness — Make Every Mistake Impossible Twice",
    },
    summary: {
      tr: "Ajan bir hata yaptığında sohbette uyarmak yerine kalıcı bir panzehir üret: en ucuz katmandan başlayarak AGENTS.md satırı, küçük bir doğrulama script'i veya deterministik test/hook kapısı ekle. Her hata repoda bileşik faizle çalışan kalıcı bir koruma bırakır.",
      en: "Whenever an agent makes a mistake, don't just scold it in chat — engineer a permanent fix via concise AGENTS.md rules, helper scripts, or deterministic hooks so future sessions never repeat the failure.",
    },
    mappedSkills: ["erdemuslu-side-effects", "erdemuslu-review"],
    sources: [
      {
        label: "My AI Adoption Journey",
        url: "https://mitchellh.com/writing/my-ai-adoption-journey",
      },
      {
        label: "Ghostty src/inspector/AGENTS.md",
        url: "https://github.com/ghostty-org/ghostty/blob/ca07f8c3f775fe437d46722db80a755c2b6e6399/src/inspector/AGENTS.md",
      },
    ],
  },
  {
    id: "on-disk-state-loop",
    number: "02",
    author: "Anthropic Engineering",
    title: {
      tr: "Diskte Kalıcı Hafıza — Sohbeti Sıfırla, Spec'ten Devam Et",
      en: "On-Disk Memory Loop — Reset Context, Resume From Spec",
    },
    summary: {
      tr: "Uzun tek sohbet bağlamı kirletir (context rot). Bunun yerine durumu sohbet penceresinde değil diskteki plan ve spec dosyalarında tut; her iterasyonu taze bir context penceresiyle başlat: 1 atomik görev = 1 doğrulama = 1 commit.",
      en: "Long single chats suffer from context rot. Store durable state in on-disk spec and plan files instead of chat history, starting each iteration fresh: one atomic task, one verification, one commit.",
    },
    mappedSkills: ["erdemuslu-spec", "erdemuslu-implement"],
    sources: [
      {
        label: "Effective context engineering for AI agents",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      },
      {
        label: "Effective harnesses for long-running agents",
        url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
      },
    ],
  },
  {
    id: "throwaway-microscope",
    number: "03",
    author: "Armin Ronacher",
    title: {
      tr: "Kullan-At Gözlem Aleti — Önce Sorunu Görünür Kıl",
      en: "Throwaway Microscope — Build Observability Before Fixing",
    },
    summary: {
      tr: "Kod üretmek ucuzladığında zor bir hatayı karanlıkta tahmin etmek yerine önce onu görünür kılan tek kullanımlık bir script, log aracı veya geçici debug sayfası inşa etmek en kısa yoldur. Sorun netleşince aracı sil ve temiz çözümü yaz.",
      en: "When code is cheap, building a temporary script, log harness, or throwaway debug view to make a bug visible beats blind hypothesis loops. Once observed, discard the tool and write the real fix.",
    },
    mappedSkills: ["erdemuslu-prototype", "erdemuslu-perf-audit"],
    sources: [
      {
        label: "Agentic Coding Recommendations",
        url: "https://lucumr.pocoo.org/2025/6/12/agentic-coding",
      },
      {
        label: "Tools: Code Is All You Need",
        url: "https://lucumr.pocoo.org/2025/7/3/tools",
      },
      {
        label: "The Coming Loop",
        url: "https://lucumr.pocoo.org/2026/6/23/the-coming-loop/",
      },
    ],
  },
  {
    id: "sensor-first",
    number: "04",
    author: "Thorsten Ball (Amp)",
    title: {
      tr: "Önce Sensörü Kur, Sonra Ajanı Sal",
      en: "Sensor-First — Give the Agent Fast, Brutal Feedback",
    },
    summary: {
      tr: "Ölçütsüz ajan insan onayına takılır. İşe başlamadan önce saniyeler içinde çalışan, açık konuşan bir doğrulama kapısı (typecheck, repro komutu, metrik script'i) kur; ajan bu sensörü geçene kadar kendi kendine düzeltme döngüsünde kalsın.",
      en: "Without fast feedback, agents stall on human approvals. Establish a fast, clear verification sensor (typecheck, repro script, or metric gate) up front so the agent can self-correct autonomously.",
    },
    mappedSkills: ["erdemuslu-root-cause", "erdemuslu-implement"],
    sources: [
      {
        label: "How to Build an Agent",
        url: "https://ampcode.com/notes/how-to-build-an-agent",
      },
      {
        label: "Amp is now available. Here's how I use it.",
        url: "https://ampcode.com/notes/how-i-use-amp",
      },
      {
        label: "Raising an Agent — Episode 5",
        url: "https://ampcode.com/podcast/episode-5",
      },
    ],
  },
  {
    id: "end-of-day-agents",
    number: "05",
    author: "Mitchell Hashimoto",
    title: {
      tr: "Gün Sonu Ajanları & Dikkat Bütçelemesi",
      en: "End-of-Day Agents & Attention Protection",
    },
    summary: {
      tr: "Ajan bildirimlerini kapat — bağlam değişimi en pahalı maliyettir; ajanı ne zaman kontrol edeceğine insan karar verir. Gün sonunda araştırma, slam-dunk görevler ve salt-okunur triage başlatarak ertesi sabaha boş ekran yerine sıcak başlangıç yap.",
      en: "Turn off agent desktop notifications so you control context switches. Kick off research, well-scoped slam-dunk tasks, and read-only triage at the end of the day to start the next morning warm.",
    },
    mappedSkills: ["erdemuslu-autopilot", "erdemuslu-research"],
    sources: [
      {
        label: "My AI Adoption Journey (Steps 3, 4 & 6)",
        url: "https://mitchellh.com/writing/my-ai-adoption-journey",
      },
      {
        label: "Anthropic — AI Assistance & Coding Skills",
        url: "https://www.anthropic.com/research/AI-assistance-coding-skills",
      },
      {
        label: "Podcast: Ghostty & Agentic Workflow",
        url: "https://www.youtube.com/watch?v=pKrsF3eQQnQ",
      },
    ],
  },
  {
    id: "spike-worktree",
    number: "06",
    author: "Simon Willison",
    title: {
      tr: "15 Dakikalık Spike — Tartışmak Yerine Çalışan Kanıt",
      en: "15-Minute Spike — Empirical Prototypes Over Debate",
    },
    summary: {
      tr: "Mimari veya UX belirsizliklerini toplantıda günlerce tartışmak yerine ayrı, merge edilmeyecek bir kum havuzunda 15 dakikalık kaba prototip üret. Çıktı kod değil; ölçülebilir bir cevap ve çalışan bir önizlemedir.",
      en: "Instead of debating architectural or UX unknowns for days, spin up a disposable 15-minute prototype outside production code. The real deliverable isn't the code — it's an empirical answer.",
    },
    mappedSkills: ["erdemuslu-prototype"],
    sources: [
      {
        label: "Research spike — SQLite-utils API",
        url: "https://simonwillison.net/2026/Aug/12",
      },
      {
        label: "Previewing Claude Code branches with GitHub Pages",
        url: "https://til.simonwillison.net/claude-code/preview-github-pages",
      },
      {
        label: "The October inflection point for vibe game development",
        url: "https://simonwillison.net/2026/Oct/28/vibe-game-development",
      },
    ],
  },
  {
    id: "surgical-diff",
    number: "07",
    author: "Andrej Karpathy & Armin Ronacher",
    title: {
      tr: "Anti-Slop & Cerrahi Diff — Raf Ömrüne Göre Disiplin",
      en: "Anti-Slop & Surgical Diffs — Match Rigor to Shelf Life",
    },
    summary: {
      tr: "Kullan-at deneylerde hız serbesttir; ancak üretim PR'ında ajanın gereksiz try/catch, kozmetik refactor, spam yorum ve kapsam dışı dokunuş ('slop') refleksi aktif olarak budanmalıdır. Diff ne kadar cerrahiyse review o kadar keskindir.",
      en: "Throwaway experiments can move fast, but production PRs demand active pruning against agent 'slop' — redundant fallbacks, drive-by formatting, noisy comments, and scope creep. Smaller diffs produce sharper reviews.",
    },
    mappedSkills: ["erdemuslu-review", "erdemuslu-side-effects", "erdemuslu-ui-design"],
    sources: [
      {
        label: "Karpathy — Vibe coding framing",
        url: "https://x.com/karpathy/status/1886192184808149383",
      },
      {
        label: "Karpathy — 'Slop index'",
        url: "https://x.com/karpathy/status/1992053281900941549",
      },
      {
        label: "Ronacher — The Coming Loop",
        url: "https://lucumr.pocoo.org/2026/6/23/the-coming-loop/",
      },
    ],
  },
  {
    id: "spec-first-pr-triage",
    number: "08",
    author: "Addy Osmani",
    title: {
      tr: "Önce Spec'i Birlikte Yaz, Sonra Kodla; PR Kuyruğunu Triage Et",
      en: "Spec Together First, Then Build; Triage Incoming PRs",
    },
    summary: {
      tr: "İlk adım kod değil, ajanla birlikte eksikleri sorgulayarak ayrıntılı bir spesifikasyon ve adım planı yazmaktır. Kod sonrası review'u ise işin sonundaki darboğazdan çıkarıp yazım sırasındaki sürekli kontrole ve salt-okunur PR triage akışına dönüştür.",
      en: "Start by brainstorming a detailed spec and step-by-step plan with the AI before touching application code. Pair that with continuous review and read-only PR queue triage so human attention lands where it matters.",
    },
    mappedSkills: ["erdemuslu-frame", "erdemuslu-spec", "erdemuslu-pr-reviewer"],
    sources: [
      {
        label: "My LLM coding workflow going into 2026",
        url: "https://addyosmani.com/blog/ai-coding-workflow",
      },
      {
        label: "Agentic Code Review",
        url: "https://addyosmani.com/blog/agentic-code-review",
      },
      {
        label: "Agentic Skill Decay",
        url: "https://addyosmani.com/blog/agentic-skill-decay",
      },
    ],
  },
  {
    id: "augmented-coding-timing",
    number: "09",
    author: "Kent Beck",
    title: {
      tr: "Mimari Zamanlamayı İnsanda Tut, Mekanik Çeviriyi Ajana Bırak",
      en: "Keep Design Timing Human, Delegate Mechanical Translation",
    },
    summary: {
      tr: "Zor bir mantığı önce basit bir ortamda kanıtlayıp ardından test edilmiş davranışı hedef dile idiomatik şekilde çevirmeyi ajana bırak. Ajanlar paket ve modül sınırları gibi tasarım kararlarını fazla erken verir — bu sınırları önce insan çizer.",
      en: "Prove tricky core logic simply first, then delegate idiomatic translation to the agent. Agents make structural design choices too early — humans should set module and architectural boundaries up front.",
    },
    mappedSkills: ["erdemuslu-frame", "erdemuslu-prototype"],
    sources: [
      {
        label: "Augmented Coding: Beyond the Vibes",
        url: "https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes",
      },
      {
        label: "Copy From Simpler Language",
        url: "https://kentbeck.com/summaries/augmented-coding-technique-copy-from",
      },
      {
        label: "Genie Lessons: Nobody Wants Agents",
        url: "https://newsletter.kentbeck.com/p/genie-lessons-nobody-wants-agents",
      },
    ],
  },
  {
    id: "rituals-as-skills",
    number: "10",
    author: "Jesse Vincent (obra)",
    title: {
      tr: "Ritüellerini Skill'leştir — Superpowers Yaklaşımı",
      en: "Package Rituals Into Reusable Skills (Superpowers)",
    },
    summary: {
      tr: "İyi mühendislik alışkanlıkları tek seferlik prompt'ta kalırsa uçar; versiyonlu SKILL.md dosyalarına dönüştüğünde her oturumda tutarlı bir mühendislik sistemine dönüşür. Brainstorm, izole worktree, görev bazlı yürütme ve review bu sayede kalıcılaşır.",
      en: "Great practices vanish when trapped in one-off prompts; encoding them as versioned SKILL.md modules turns brainstorming, worktree isolation, task execution, and review into a repeatable system.",
    },
    mappedSkills: ["erdemuslu-autopilot", "erdemuslu-full-audit"],
    sources: [
      {
        label: "Superpowers: How I'm using coding agents",
        url: "https://blog.fsck.com/2025/10/09/superpowers/",
      },
      {
        label: "obra/superpowers (GitHub)",
        url: "https://github.com/obra/superpowers",
      },
    ],
  },
  {
    id: "parallel-worktrees",
    number: "11",
    author: "Claude Code & Git",
    title: {
      tr: "İzole Git Worktree & Paralel Ajan Oturumları",
      en: "Isolated Git Worktrees & Parallel Agent Sessions",
    },
    summary: {
      tr: "Aynı çalışma dizininde birden fazla ajan çakışma ve bağlam kirliliği üretir. Her görev veya deneme için ayrı bir git worktree açmak paralel geliştirmeyi, sıfır çakışmalı best-of-N karşılaştırmalarını ve temiz incelemeyi mümkün kılar.",
      en: "Running multiple agents in one working tree causes file collisions and mixed context. Isolating each task or experiment in its own git worktree unlocks safe parallelism, best-of-N comparisons, and clean reviews.",
    },
    mappedSkills: ["erdemuslu-autopilot", "erdemuslu-prototype"],
    sources: [
      {
        label: "Claude Code — Common workflows (Run parallel sessions with Git worktrees)",
        url: "https://code.claude.com/docs/en/common-workflows",
      },
      {
        label: "Git Documentation — git-worktree",
        url: "https://git-scm.com/docs/git-worktree",
      },
    ],
  },
  {
    id: "git-safety-net",
    number: "12",
    author: "Tom Blomfield",
    title: {
      tr: "Plan Dosyası & Korkusuz Git Disiplini",
      en: "Markdown Plans & Fearless Git Discipline",
    },
    summary: {
      tr: "Koddan önce proje içinde net bir markdown planı yaz; küçük ve temiz atomik commit'leri güvenlik ağı olarak kullan. Bir yaklaşım kısa sürede sonuç vermiyorsa batık maliyete saplanmadan geri dönüp temiz bir deneme başlat.",
      en: "Write a clear markdown plan before coding and use clean, frequent git checkpoints as a safety net. When an approach stalls, roll back fearlessly instead of fighting sunk cost.",
    },
    mappedSkills: ["erdemuslu-commit", "erdemuslu-smart-rebase"],
    sources: [
      {
        label: "Vibecoding A Production App",
        url: "https://tomblomfield.com/post/778601470234918912/vibecoding-a-production-app",
      },
      {
        label: "YC Startup School — Vibe Coding",
        url: "https://www.youtube.com/watch?v=BJjsfNO5JTo",
      },
    ],
  },
  {
    id: "guides-and-sensors",
    number: "13",
    author: "Birgitta Böckeler",
    title: {
      tr: "Guides & Sensors — Kaliteyi Sola Çek (Harness Engineering)",
      en: "Guides & Sensors — Keep Quality Left (Harness Engineering)",
    },
    summary: {
      tr: "Etkili bir AI mimarisi iki yarının birleşimidir: Guides (hareket öncesi kurallar, skill'ler, referanslar) ve Sensors (hareket sonrası typecheck, lint, test, AI review). Sadece kural yazmak ya da sadece review yapmak tek başına yetersizdir; amaç insan girdisini en kritik kararlara yönlendirmektir.",
      en: "Effective AI harnesses pair feedforward Guides (skills, rules, references) with feedback Sensors (typecheck, lint, tests, audits) — keeping quality left and focusing human judgment where it matters most.",
    },
    mappedSkills: [
      "erdemuslu-full-audit",
      "erdemuslu-react-best-practices",
      "erdemuslu-security-audit",
    ],
    sources: [
      {
        label: "Harness engineering for coding agent users (martinfowler.com)",
        url: "https://martinfowler.com/articles/harness-engineering.html",
      },
      {
        label: "Sensors for coding agents",
        url: "https://martinfowler.com/articles/sensors-for-coding-agents.html",
      },
      {
        label: "OpenAI — Harness engineering",
        url: "https://openai.com/index/harness-engineering/",
      },
    ],
  },
  {
    id: "context-engineering-manus",
    number: "14",
    author: "Manus (Yichao 'Peak' Ji)",
    title: {
      tr: "Bağlam Mühendisliği — Dosya Sistemi Nihai Hafızadır",
      en: "Context Engineering — The File System Is the Ultimate Context",
    },
    summary: {
      tr: "Sohbet penceresi sınırlıdır, dosya sistemi ise sınırsız ve kalıcıdır. Sabit kural/prefix katmanlarını stabil tutup görev durumunu diskteki dosyalarda yaşatmak hem bağlam tutarlılığını hem de KV-cache verimliliğini maksimize eder.",
      en: "Chat windows are finite, while the file system is persistent and directly operable. Keeping static rule prefixes stable and offloading working state to disk improves both reliability and KV-cache efficiency.",
    },
    mappedSkills: ["erdemuslu-doc", "erdemuslu-spec"],
    sources: [
      {
        label: "Context Engineering for AI Agents: Lessons from Building Manus",
        url: "https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus",
      },
    ],
  },
  {
    id: "explore-plan-code-commit",
    number: "15",
    author: "Anthropic / Claude Code",
    title: {
      tr: "Explore → Plan → Code → Commit & /clear Disiplini",
      en: "Explore → Plan → Code → Commit & /clear Discipline",
    },
    summary: {
      tr: "Büyük işlerde önce hiçbir dosya değiştirmeden keşif yap, sonra yazılı plan çıkar, ardından /clear ile taze bağlamda inşa et ve anlamlı commit'lerle teslim et. Kısa ve gürültüsüz doğrulama komutları bağlamı temiz tutar.",
      en: "Start complex work with read-only exploration, write an explicit plan, reset context with /clear before implementation, and finish with focused commits backed by quiet verification commands.",
    },
    mappedSkills: [
      "erdemuslu-doc",
      "erdemuslu-frame",
      "erdemuslu-spec",
      "erdemuslu-implement",
      "erdemuslu-commit",
    ],
    sources: [
      {
        label: "Best practices for Claude Code",
        url: "https://code.claude.com/docs/en/best-practices",
      },
      {
        label: "Effective harnesses for long-running agents",
        url: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
      },
      {
        label: "Claude Code 101 — Explore → Plan → Code → Commit",
        url: "https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow",
      },
    ],
  },
];
