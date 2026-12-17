import type { Lang } from "@/components/language-provider";

export interface ExperienceCopy {
  company: string;
  role: string;
  duration: string;
  current: boolean;
  descriptions: string[];
}

export interface SiteCopy {
  nav: {
    experience: string;
    notes: string;
    contact: string;
    aiWorkflow: string;
    toggleLang: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  hero: {
    title: string;
    role: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  experience: {
    heading: string;
    lead: string;
    toolkit: string;
    nowLabel: string;
    experiences: ExperienceCopy[];
  };
  notes: {
    heading: string;
    lead: string;
    allPosts: string;
    readTime: string;
    panelLabel: string;
  };
  atelier: {
    heading: string;
    lead: string;
    cta: string;
    repo: string;
    stackLabel: string;
    stackValue: string;
    flowLabel: string;
    flowSteps: string[];
    skillCount: string;
    skillLabel: string;
    ritualCount: string;
    ritualLabel: string;
    toolCount: string;
    toolLabel: string;
  };
  contact: {
    heading: string;
    headingLabel: string;
    lead: string;
    emailCta: string;
    email: string;
    socialHeading: string;
    footerNote: string;
    backToTop: string;
  };
}


export const blogPosts = [
  {
    title: "useEffectEvent Nedir, Nasıl Kullanılır?",
    url: "https://erdemuslu.medium.com/useeffectevent-nedir-nas%C4%B1l-kullan%C4%B1l%C4%B1r-c5585095ed73",
    date: "2025-10-13",
    readingTime: 4,
  },
  {
    title: "Activity Bileşeni ile Arayüz Yönetimi",
    url: "https://erdemuslu.medium.com/activity-bile%C5%9Feni-ile-aray%C3%BCz-y%C3%B6netimi-ed5b8e38e9dd",
    date: "2025-10-09",
    readingTime: 4,
  },
  {
    title: "Redux-Saga Üzerine: Nedir, Nasıl Kullanılır?",
    url: "https://erdemuslu.medium.com/redux-saga-%C3%BCzerine-nedir-nas%C4%B1l-kullan%C4%B1l%C4%B1r-17dfb6800602",
    date: "2021-09-12",
    readingTime: 6,
  },
  {
    title: "Redux Üzerine — Vanilla JS ile nasıl kullanılır?",
    url: "https://erdemuslu.medium.com/redux-%C3%BCzerine-vanilla-js-ile-nas%C4%B1l-kullan%C4%B1l%C4%B1r-bb70aeadc9c1",
    date: "2020-12-06",
    readingTime: 11,
  },
  {
    title: "Mobx Üzerine: Nedir, Nasıl Kullanılır? v2",
    url: "https://erdemuslu.medium.com/mobx-%C3%BCzerine-nedir-nas%C4%B1l-kullan%C4%B1l%C4%B1r-e821952023b2",
    date: "2020-04-25",
    readingTime: 9,
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Vue",
  "Nuxt",
  "React Native",
  "Expo",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
];

export const siteCopy: Record<Lang, SiteCopy> = {
  tr: {
    nav: {
      experience: "Deneyim",
      notes: "Notlar",
      contact: "İletişim",
      aiWorkflow: "AI Workflow",
      toggleLang: "Dili İngilizce yap",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
      skipToContent: "İçeriğe geç",
    },
    hero: {
      title: "Erdem Uslu",
      role: "Frontend Lead @ HubX · AI-native mühendislik akışları",
      lead: "Ölçeklenebilir ürünler ve AI-native ekipler için akışlar kurar; iş dışında küçük ritüellerin, zamanın ve insanların izini sürer.",
      primaryCta: "AI Workflow'u gör",
      secondaryCta: "Deneyime bak",
    },
    experience: {
      heading: "Yıllar içinde.",
      lead: "E-ticaret, SaaS ve lojistikten AI-native ekiplere uzanan bir frontend rotası.",
      toolkit: "Araç çantası",
      nowLabel: "Şimdi",
      experiences: [
        {
          company: "HubX",
          role: "Frontend Lead",
          duration: "Mar 2026 – Devam ediyor",
          current: true,
          descriptions: [
            "Frontend ekiplerinin teknik liderliği, Next.js & React mimari standartlarının belirlenmesi ve ürün teslim süreçlerinin yönetimi.",
            "Ekip içi verimliliği ve kod kalitesini artıran spec-driven, AI-native geliştirme ve inceleme iş akışlarının kurgulanması.",
          ],
        },
        {
          company: "ikas",
          role: "Senior Frontend Developer",
          duration: "May 2025 – Oca 2026 · 9 ay",
          current: false,
          descriptions: [
            "Sürükle-bırak prensibiyle çalışan modüler e-ticaret altyapılarının React ve TypeScript ile geliştirilmesi.",
            "Styled-components kullanarak ölçeklenebilir, performanslı ve yeniden kullanılabilir UI kütüphanelerinin (Design System) inşası.",
          ],
        },
        {
          company: "Retter.io",
          role: "Frontend Developer",
          duration: "May 2024 – May 2025 · 1 yıl 1 ay",
          current: false,
          descriptions: [
            "Next.js, TypeScript ve Tailwind CSS kullanarak yüksek trafikli e-ticaret sistemleri için modern web arayüzleri tasarımı.",
            "React Native ve Expo ekosistemiyle Android ve iOS platformları için çapraz platform mobil uygulama geliştirme süreçlerinin yönetimi.",
          ],
        },
        {
          company: "Yolda.com",
          role: "Frontend Developer / Team Lead",
          duration: "3 yıl 1 ay",
          current: false,
          descriptions: [
            "Bir lojistik startup'ının tüm front-end mimarisinin sıfırdan React, TypeScript ve Atomic Design prensipleriyle kurgulanması.",
            "Mühendislik ekibine liderlik ederek teknik standartların belirlenmesi, kod kalitesinin artırılması ve proje teslim süreçlerinin uçtan uca yönetimi.",
          ],
        },
        {
          company: "Jotform",
          role: "Frontend Developer",
          duration: "1 yıl 8 ay",
          current: false,
          descriptions: [
            "Milyonlarca kullanıcıya hizmet veren global bir üründe, React ve Redux-Saga tabanlı ölçeklenebilir mimarilerin geliştirilmesi.",
            "Cypress ve Jest kullanarak kapsamlı E2E test stratejilerinin oluşturulması ve hata payının minimize edilmesi.",
          ],
        },
        {
          company: "HubX",
          role: "Frontend Developer",
          duration: "1 yıl 5 ay",
          current: false,
          descriptions: [
            "Mobil uygulamalar için yüksek etkileşimli Webview arayüzlerinin ve karmaşık yönetim panellerinin geliştirilmesi.",
            "React ve Vanilla JavaScript kullanarak front-end altyapısının modernizasyonu ve performans optimizasyonu.",
          ],
        },
        {
          company: "Marketcolor",
          role: "Frontend Developer",
          duration: "Proje Temelli",
          current: false,
          descriptions: [
            "Mikro sitelerden ağır animasyon içeren SPA projelerine kadar geniş bir yelpazede ürün geliştirme.",
            "Jenkins üzerinden CI/CD süreçlerinin yönetimi ve gelişmiş CSS animasyonlarıyla kullanıcı deneyiminin zenginleştirilmesi.",
          ],
        },
        {
          company: "Optimum7",
          role: "Frontend Developer",
          duration: "1 yıl 9 ay",
          current: false,
          descriptions: [
            "Shopify ve BigCommerce gibi popüler e-ticaret platformları için özel temalar ve eklentiler geliştirilmesi.",
            "Vanilla JavaScript ve jQuery kullanarak yüksek performanslı front-end çözümlerinin hayata geçirilmesi.",
          ],
        },
      ],
    },
    notes: {
      heading: "Saha notları.",
      lead: "Frontend mimarisi, React ve sürdürülebilir ekip alışkanlıkları üzerine yazdıklarım.",
      allPosts: "Tüm yazılar",
      readTime: "dk okuma",
      panelLabel: "Medium arşivi",
    },
    atelier: {
      heading: "AI Workflow: fikirden PR'a.",
      lead: "Spec-driven, AI-native bir teslimat akışı: keşiften incelemeye, yan etki kontrolünden PR'a kadar her adım açık ve tekrar edilebilir.",
      cta: "AI Workflow'u aç",
      repo: "GitHub'da incele",
      stackLabel: "Desteklenen araçlar",
      stackValue: "Claude Code · Cursor · OpenAI Codex · Google Antigravity · Cline",
      flowLabel: "0 → 1 özellik hattı",
      flowSteps: ["Çerçevele", "Spec", "İnşa", "İnceleme", "Yan etki", "Commit", "PR"],
      skillCount: "22",
      skillLabel: "açık kaynaklı skill",
      ritualCount: "15",
      ritualLabel: "agentic ritüel",
      toolCount: "5",
      toolLabel: "desteklenen araç",
    },
    contact: {
      heading: "👋",
      headingLabel: "Merhaba",
      lead: "Bir fikir, bir iş birliği ya da sadece iyi bir sohbet için yazabilirsin.",
      emailCta: "E-posta gönder",
      email: "erdem@erdemuslu.com",
      socialHeading: "Diğer izler",
      footerNote: "Tasarım & kod: Erdem Uslu",
      backToTop: "Başa dön",
    },
  },

  en: {
    nav: {
      experience: "Experience",
      notes: "Notes",
      contact: "Contact",
      aiWorkflow: "AI Workflow",
      toggleLang: "Switch language to Turkish",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skipToContent: "Skip to content",
    },
    hero: {
      title: "Erdem Uslu",
      role: "Frontend Lead @ HubX · AI-native engineering workflows",
      lead: "Builds scalable products and AI-native delivery flows; away from work, follows the trails of small rituals, time and people.",
      primaryCta: "See AI Workflow",
      secondaryCta: "View experience",
    },
    experience: {
      heading: "Over the years.",
      lead: "A frontend route from e-commerce, SaaS and logistics to AI-native teams.",
      toolkit: "Toolkit",
      nowLabel: "Now",
      experiences: [
        {
          company: "HubX",
          role: "Frontend Lead",
          duration: "Mar 2026 – Present",
          current: true,
          descriptions: [
            "Leading frontend engineering, Next.js & React architecture standards, and end-to-end product delivery.",
            "Designing spec-driven, AI-native development and review workflows that raise team velocity and code quality.",
          ],
        },
        {
          company: "ikas",
          role: "Senior Frontend Developer",
          duration: "May 2025 – Jan 2026 · 9 mos",
          current: false,
          descriptions: [
            "Development of modular e-commerce infrastructures with drag-and-drop functionality using React and TypeScript.",
            "Building scalable, performant, and reusable UI libraries (Design System) with styled-components.",
          ],
        },
        {
          company: "Retter.io",
          role: "Frontend Developer",
          duration: "May 2024 – May 2025 · 1 yr 1 mo",
          current: false,
          descriptions: [
            "Designing modern web interfaces for high-traffic e-commerce systems using Next.js, TypeScript, and Tailwind CSS.",
            "Managing cross-platform mobile application development for Android and iOS using React Native and Expo ecosystem.",
          ],
        },
        {
          company: "Yolda.com",
          role: "Frontend Developer / Team Lead",
          duration: "3 yrs 1 mo",
          current: false,
          descriptions: [
            "Architecting the entire front-end of a logistics startup from scratch using React, TypeScript, and Atomic Design principles.",
            "Leading the engineering team to establish technical standards, improve code quality, and manage end-to-end project delivery.",
          ],
        },
        {
          company: "Jotform",
          role: "Frontend Developer",
          duration: "1 yr 8 mos",
          current: false,
          descriptions: [
            "Developing scalable architectures based on React and Redux-Saga for a global product serving millions of users.",
            "Establishing comprehensive E2E testing strategies using Cypress and Jest to minimize error rates.",
          ],
        },
        {
          company: "HubX",
          role: "Frontend Developer",
          duration: "1 yr 5 mos",
          current: false,
          descriptions: [
            "Developing highly interactive Webview interfaces and complex admin dashboards for mobile applications.",
            "Modernizing front-end infrastructure and optimizing performance using React and Vanilla JavaScript.",
          ],
        },
        {
          company: "Marketcolor",
          role: "Frontend Developer",
          duration: "Project Based",
          current: false,
          descriptions: [
            "Product development across a wide range from micro sites to animation-heavy Single Page Applications (SPA).",
            "Managing CI/CD pipelines on Jenkins and enriching user experience with advanced CSS animations.",
          ],
        },
        {
          company: "Optimum7",
          role: "Frontend Developer",
          duration: "1 yr 9 mos",
          current: false,
          descriptions: [
            "Developing custom themes and plugins for popular e-commerce platforms like Shopify and BigCommerce.",
            "Delivering high-performance front-end solutions using Vanilla JavaScript and jQuery.",
          ],
        },
      ],
    },
    notes: {
      heading: "Notes from the field.",
      lead: "Writing on frontend architecture, React and durable team habits.",
      allPosts: "All articles",
      readTime: "min read",
      panelLabel: "Medium archive",
    },
    atelier: {
      heading: "AI Workflow: idea to PR.",
      lead: "A spec-driven, AI-native delivery flow: from discovery to review, side-effect checks to PR, every step stays open and repeatable.",
      cta: "Open AI Workflow",
      repo: "View on GitHub",
      stackLabel: "Supported tools",
      stackValue: "Claude Code · Cursor · OpenAI Codex · Google Antigravity · Cline",
      flowLabel: "0 → 1 feature pipeline",
      flowSteps: ["Frame", "Spec", "Build", "Review", "Side effects", "Commit", "PR"],
      skillCount: "22",
      skillLabel: "open-source skills",
      ritualCount: "15",
      ritualLabel: "agentic rituals",
      toolCount: "5",
      toolLabel: "supported tools",
    },
    contact: {
      heading: "👋",
      headingLabel: "Hello",
      lead: "For an idea, a collaboration, or simply a good conversation, write me a line.",
      emailCta: "Send an email",
      email: "erdem@erdemuslu.com",
      socialHeading: "Other traces",
      footerNote: "Design & code: Erdem Uslu",
      backToTop: "Back to top",
    },
  },
};
