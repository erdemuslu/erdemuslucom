"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiMoon, HiSun, HiX } from "react-icons/hi";
import { useLanguage } from "./language-provider";

const MONOGRAM = "EU";
const SCRAMBLE_CHARS = "01/>_#*$EU";
const IDLE_INTERVAL_MS = 9000;
const PULSE_DURATION_MS = 650;

function BrandAvatar({ onClick }: { onClick: () => void }) {
  const [displayText, setDisplayText] = useState(MONOGRAM);
  const [pulsing, setPulsing] = useState(false);
  const activeRef = useRef(false);
  const scrambleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pulseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const runScramble = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplayText(MONOGRAM);
      return;
    }

    if (scrambleTimerRef.current) {
      clearInterval(scrambleTimerRef.current);
    }

    let step = 0;
    scrambleTimerRef.current = setInterval(() => {
      step += 1;
      if (step >= 6) {
        setDisplayText(MONOGRAM);
        if (scrambleTimerRef.current) {
          clearInterval(scrambleTimerRef.current);
          scrambleTimerRef.current = null;
        }
        return;
      }

      setDisplayText(
        MONOGRAM.split("")
          .map((char, idx) =>
            step > idx + 3
              ? char
              : SCRAMBLE_CHARS[
                  Math.floor(Math.random() * SCRAMBLE_CHARS.length)
                ],
          )
          .join(""),
      );
    }, 38);
  }, []);

  useEffect(() => {
    const idleInterval = setInterval(() => {
      if (activeRef.current || document.hidden || prefersReducedMotion()) {
        return;
      }

      setPulsing(true);
      runScramble();

      if (pulseTimerRef.current) {
        clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = setTimeout(() => {
        setPulsing(false);
      }, PULSE_DURATION_MS);
    }, IDLE_INTERVAL_MS);

    return () => {
      clearInterval(idleInterval);
      if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
    };
  }, [runScramble]);

  const handleEnter = () => {
    activeRef.current = true;
    setPulsing(false);
    if (pulseTimerRef.current) {
      clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = null;
    }
    if (scrambleTimerRef.current) {
      clearInterval(scrambleTimerRef.current);
      scrambleTimerRef.current = null;
    }
    setDisplayText(MONOGRAM);
  };

  const handleLeave = () => {
    activeRef.current = false;
    runScramble();
  };

  return (
    <Link
      href="/"
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      aria-label="Erdem Uslu"
      data-pulse={pulsing ? "true" : undefined}
      className="eu-avatar relative shrink-0 w-[30px] h-[30px] rounded-full overflow-hidden flex items-center justify-center select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      <span
        aria-hidden="true"
        className="eu-avatar-term absolute inset-0 z-10 flex items-center justify-center font-mono text-[10px] font-semibold tracking-[-0.04em] text-accent"
      >
        <span>{displayText}</span>
        <span className="eu-avatar-cursor inline-block w-[3.5px] h-[8.5px] ml-[1px] rounded-[0.5px] bg-accent" />
      </span>
      <Image
        src="/erdem_uslu.jpg"
        alt=""
        width={60}
        height={60}
        sizes="30px"
        priority
        className="eu-avatar-photo absolute inset-0 z-20 w-full h-full object-cover rounded-full pointer-events-none"
      />
    </Link>
  );
}

const navLabels = {
  tr: {
    about: "Hakkımda",
    skills: "Yetenekler",
    blog: "Blog",
    experience: "Deneyim",
    contact: "İletişim",
    aiWorkflow: "AI Workflow",
    toggleTheme: "Tema değiştir",
    toggleLang: "Dili İngilizce yap",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
  },
  en: {
    about: "About",
    skills: "Skills",
    blog: "Blog",
    experience: "Experience",
    contact: "Contact",
    aiWorkflow: "AI Workflow",
    toggleTheme: "Toggle theme",
    toggleLang: "Switch language to Turkish",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
} as const;

function ThemeToggle({ label }: { label: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") {
      setTheme(current);
    }
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="text-text-muted hover:text-text transition-colors duration-150 cursor-pointer p-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {theme === "dark" ? (
        <HiSun className="w-4 h-4" />
      ) : (
        <HiMoon className="w-4 h-4" />
      )}
    </button>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isAiWorkflow = pathname.startsWith("/ai-workflow");
  const t = navLabels[lang];

  const sectionItems = [
    { id: "about", label: t.about },
    { id: "skills", label: t.skills },
    { id: "blog", label: t.blog },
    { id: "experience", label: t.experience },
    { id: "contact", label: t.contact },
  ];

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <div className="sticky top-0 z-50 w-full px-4 sm:px-6 pt-4 pointer-events-none">
      <div className="max-w-3xl xl:max-w-6xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary"
          className="backdrop-blur-2xl backdrop-saturate-150 rounded-2xl border"
          style={{
            backgroundColor: "color-mix(in srgb, var(--bg) 72%, transparent)",
            borderColor: "color-mix(in srgb, var(--border) 80%, transparent)",
            boxShadow:
              "inset 0 1px 0 color-mix(in srgb, white 6%, transparent), 0 8px 28px color-mix(in srgb, black 18%, transparent)",
          }}
        >
          <div className="px-4 h-12 flex items-center justify-between gap-3">
            {/* Left: Terminal EU▌ avatar → Home */}
            <BrandAvatar onClick={() => setMenuOpen(false)} />

            {/* Center: Desktop links */}
            <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
              {sectionItems.map((item) => (
                <Link
                  key={item.id}
                  href={sectionHref(item.id)}
                  className="font-mono text-xs text-text-muted hover:text-text px-2.5 py-1.5 rounded-xl hover:bg-border/45 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {item.label}
                </Link>
              ))}
              <span
                aria-hidden="true"
                className="w-px h-3.5 bg-border/80 mx-1.5"
              />
              <Link
                href="/ai-workflow"
                aria-current={isAiWorkflow ? "page" : undefined}
                className={`font-mono text-xs px-2.5 py-1.5 rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isAiWorkflow
                    ? "bg-accent/12 text-accent font-medium"
                    : "text-accent hover:bg-accent/10"
                }`}
              >
                {t.aiWorkflow}
              </Link>
            </div>

            {/* Right: Language + Theme + Mobile Hamburger */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.toggleLang}
                className="font-mono text-xs text-text-muted hover:text-text transition-colors duration-150 cursor-pointer px-2 py-1 rounded-lg hover:bg-border/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {lang === "tr" ? "EN" : "TR"}
              </button>
              <ThemeToggle label={t.toggleTheme} />
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? t.closeMenu : t.openMenu}
                aria-expanded={menuOpen}
                className="md:hidden text-text-muted hover:text-text transition-colors duration-150 cursor-pointer p-1.5 ml-0.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {menuOpen ? (
                  <HiX className="w-4 h-4" />
                ) : (
                  <HiMenu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div
              className="md:hidden border-t px-4 py-3.5 flex flex-col gap-1 rounded-b-2xl"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--border) 60%, transparent)",
              }}
            >
              {sectionItems.map((item) => (
                <Link
                  key={item.id}
                  href={sectionHref(item.id)}
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-sm text-text-muted hover:text-text py-1.5 transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-border/50">
                <Link
                  href="/ai-workflow"
                  aria-current={isAiWorkflow ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex items-center font-mono text-sm py-1.5 transition-colors duration-150 ${
                    isAiWorkflow
                      ? "text-accent font-medium"
                      : "text-accent hover:text-accent-hover"
                  }`}
                >
                  {t.aiWorkflow}
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}
