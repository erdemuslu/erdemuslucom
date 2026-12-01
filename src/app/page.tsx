"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa";
import { HiExternalLink, HiOutlineMail } from "react-icons/hi";
import { useLanguage } from "@/components/language-provider";

const translations = {
  tr: {
    roleSubtitle: "Frontend Lead @ HubX · AI-Native Geliştirme Süreçleri",
    skills: "Yeteneklerim",
    blog: "Blog",
    blogSeeAll: "Tüm yazıları gör",
    blogReadTime: "dk okuma",
    experience: "Deneyim",
    contact: "İletişim",
    aiBannerTitle: "AI Workflow Mimarisi",
    aiBannerBody:
      "Keşiften PR'a kadar spec-driven 0 → 1 teslimat akışı, 23 açık kaynaklı skill ve ekosistemden 15 agentic ritüel.",
    aiBannerCta: "Mimariyi incele",
    aboutParagraphs: [
      "10 yılı aşkın deneyimimle e-ticaret, SaaS ve lojistik gibi farklı sektörlerde ölçeklenebilir, kullanıcı odaklı ürünler geliştirdim; frontend mimarisi ve ekip liderliği üstlendim. Şu anda HubX bünyesinde Frontend Lead olarak çalışıyor, AI-native mühendislik iş akışları ve sürdürülebilir web ürünleri geliştiriyorum.",
    ],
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
  en: {
    roleSubtitle: "Frontend Lead @ HubX · AI-Native Engineering Workflows",
    skills: "Skills",
    blog: "Blog",
    blogSeeAll: "See all articles",
    blogReadTime: "min read",
    experience: "Experience",
    contact: "Contact",
    aiBannerTitle: "AI Workflow Architecture",
    aiBannerBody:
      "A spec-driven 0 → 1 delivery workflow, 23 open-source skills, and 15 distilled agentic engineering rituals.",
    aiBannerCta: "Explore architecture",
    aboutParagraphs: [
      "With over 10 years of experience, I've built scalable, user-centric products across e-commerce, SaaS, and logistics — taking on frontend architecture and team leadership along the way. I'm currently a Frontend Lead at HubX, building AI-native engineering workflows and resilient web products.",
    ],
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
} as const;

const blogPosts = [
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

const skills = [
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

export default function Home() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <main className="min-h-screen bg-bg">
      <div className="max-w-3xl xl:max-w-6xl mx-auto px-6 py-12 md:py-16 xl:py-20">
        <div className="xl:grid xl:grid-cols-12 xl:gap-14 xl:items-start">
          {/* LEFT STICKY RAIL on xl+ (Hero + Bio + AI Workflow + Skills + Contact) */}
          <aside className="xl:col-span-5 xl:sticky xl:top-24">
            {/* Hero + About */}
            <section id="about" className="mb-12 xl:mb-10 scroll-mt-24">
              <div className="mb-5">
                <h1 className="text-3xl font-bold tracking-tight text-text font-serif">
                  Erdem Uslu
                </h1>
                <p className="font-mono text-xs sm:text-sm text-accent mt-1">
                  {t.roleSubtitle}
                </p>
              </div>
              <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed max-w-[60ch] text-pretty">
                {t.aboutParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Editorial spotlight bridge to /ai-workflow */}
              <Link
                href="/ai-workflow"
                className="group mt-7 block rounded-2xl border border-border bg-bg-secondary/60 px-5 py-4 hover:border-accent/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors duration-150">
                    {t.aiBannerTitle}
                  </p>
                  <span className="font-mono text-xs text-accent shrink-0">
                    {t.aiBannerCta} &rarr;
                  </span>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  {t.aiBannerBody}
                </p>
              </Link>
            </section>

            <hr className="border-border mb-12 xl:mb-8" />

            {/* Skills */}
            <section id="skills" className="mb-12 xl:mb-8 scroll-mt-24">
              <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint mb-4">
                {t.skills}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 rounded-full border border-border text-text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Contact (shown inside rail on xl+, and below experience on < xl) */}
            <div className="hidden xl:block">
              <hr className="border-border mb-8" />
              <section aria-label={t.contact} className="mb-8">
                <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint mb-4">
                  {t.contact}
                </h2>
                <div className="flex items-center gap-5 flex-wrap">
                  <a
                    href="mailto:erdem@erdemuslu.com"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <HiOutlineMail className="w-4 h-4" />
                    <span className="text-xs">Email</span>
                  </a>
                  <a
                    href="https://github.com/erdemuslu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span className="text-xs">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/erdem-uslu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    <span className="text-xs">LinkedIn</span>
                  </a>
                  <a
                    href="https://medium.com/@erdemuslu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaMedium className="w-4 h-4" />
                    <span className="text-xs">Medium</span>
                  </a>
                </div>
              </section>
              <p className="font-mono text-xs text-text-faint">
                &copy; {new Date().getFullYear()} Erdem Uslu
              </p>
            </div>
          </aside>

          {/* RIGHT SCROLLING CONTENT COLUMN on xl+ (Blog + Experience) */}
          <div className="xl:col-span-7">
            <hr className="border-border mb-12 xl:hidden" />

            {/* Blog */}
            <section id="blog" className="mb-14 scroll-mt-24">
              <div className="flex items-center justify-between gap-3 mb-6">
                <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint">
                  {t.blog}
                </h2>
                <a
                  href="https://medium.com/@erdemuslu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-accent hover:text-accent-hover transition-colors duration-150"
                >
                  {t.blogSeeAll} &rarr;
                </a>
              </div>
              <ul className="divide-y divide-border border-y border-border">
                {blogPosts.map((post) => (
                  <li key={post.url}>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-3.5 text-text-muted hover:text-accent transition-colors duration-150"
                    >
                      <div className="min-w-0">
                        <span className="text-sm text-text group-hover:text-accent transition-colors duration-150">
                          {post.title}
                        </span>
                        <div className="font-mono text-xs text-text-faint mt-0.5 tabular-nums">
                          {new Date(post.date).toLocaleDateString(
                            lang === "tr" ? "tr-TR" : "en-US",
                            { year: "numeric", month: "short", day: "numeric" }
                          )}
                          <span className="mx-1.5">&middot;</span>
                          {post.readingTime} {t.blogReadTime}
                        </div>
                      </div>
                      <HiExternalLink className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Experience */}
            <section id="experience" className="mb-14 xl:mb-0 scroll-mt-24">
              <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint mb-6">
                {t.experience}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.experiences.map((exp) => (
                  <div
                    key={`${exp.company}-${exp.role}`}
                    className={`bg-bg-secondary rounded-2xl p-5 border ${
                      exp.current ? "border-accent/40" : "border-border"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="min-w-0">
                        <span
                          className={`inline-block font-mono text-xs uppercase tracking-wider px-2 py-0.5 rounded mb-2 ${
                            exp.current
                              ? "bg-accent/12 text-accent"
                              : "bg-border text-text-muted"
                          }`}
                        >
                          {exp.company}
                        </span>
                        <p className="text-sm font-medium text-text">
                          {exp.role}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-text-faint shrink-0 mt-0.5 tabular-nums text-right">
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {exp.descriptions.map((desc, i) => (
                        <li
                          key={i}
                          className="text-xs text-text-muted leading-relaxed pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1.5 before:h-px before:bg-text-faint"
                        >
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact + Footer for < xl viewports */}
            <div className="xl:hidden">
              <hr className="border-border mb-12" />
              <section id="contact" className="mb-12 scroll-mt-24">
                <h2 className="font-mono text-xs uppercase tracking-widest text-text-faint mb-5">
                  {t.contact}
                </h2>
                <div className="flex items-center gap-5 flex-wrap">
                  <a
                    href="mailto:erdem@erdemuslu.com"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <HiOutlineMail className="w-4 h-4" />
                    <span className="text-sm">Email</span>
                  </a>
                  <a
                    href="https://github.com/erdemuslu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/erdem-uslu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a
                    href="https://medium.com/@erdemuslu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-text-muted hover:text-accent transition-colors duration-150"
                  >
                    <FaMedium className="w-4 h-4" />
                    <span className="text-sm">Medium</span>
                  </a>
                </div>
              </section>
              <footer className="pt-8 border-t border-border">
                <p className="font-mono text-xs text-text-faint">
                  &copy; {new Date().getFullYear()} Erdem Uslu
                </p>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
