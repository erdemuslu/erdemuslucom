"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { useLanguage } from "./language-provider";
import { siteCopy } from "@/data/site-content";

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
    if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);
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
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
          )
          .join(""),
      );
    }, 38);
  }, []);

  useEffect(() => {
    const idleInterval = setInterval(() => {
      if (activeRef.current || document.hidden || prefersReducedMotion()) return;
      setPulsing(true);
      runScramble();
      if (pulseTimerRef.current) clearTimeout(pulseTimerRef.current);
      pulseTimerRef.current = setTimeout(() => setPulsing(false), PULSE_DURATION_MS);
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
      aria-label="Erdem Uslu — ana sayfa"
      data-pulse={pulsing ? "true" : undefined}
      className="eu-avatar relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full select-none"
    >
      <span aria-hidden="true" className="eu-avatar-term">
        <span>{displayText}</span>
        <span className="eu-avatar-cursor" />
      </span>
      <Image
        src="/erdem_uslu.jpg"
        alt=""
        width={64}
        height={64}
        sizes="32px"
        priority
        className="eu-avatar-photo"
      />
    </Link>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = siteCopy[lang].nav;

  const isHome = pathname === "/";
  const isAiWorkflow = pathname.startsWith("/ai-workflow");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const sectionItems = [
    { id: "deneyim", label: t.experience },
    { id: "notlar", label: t.notes },
    { id: "iletisim", label: t.contact },
  ];
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="site-header">
      <div className="nav-frame">
        <nav aria-label="Primary" className="nav-glass">
          <div className="nav-row">
            <div className="nav-brand">
              <BrandAvatar onClick={() => setMenuOpen(false)} />
              <Link href="/" className="nav-name" onClick={() => setMenuOpen(false)}>
                Erdem Uslu
              </Link>
            </div>

            <div className="nav-links">
              {sectionItems.map((item) => (
                <Link key={item.id} href={sectionHref(item.id)} className="nav-link">
                  {item.label}
                </Link>
              ))}
              <span aria-hidden="true" className="nav-divider" />
              <Link
                href="/ai-workflow"
                aria-current={isAiWorkflow ? "page" : undefined}
                className={`nav-link nav-link--accent ${isAiWorkflow ? "is-current" : ""}`}
              >
                {t.aiWorkflow}
              </Link>
            </div>

            <div className="nav-actions">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.toggleLang}
                className="nav-utility"
              >
                {lang === "tr" ? "EN" : "TR"}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? t.closeMenu : t.openMenu}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="nav-utility nav-menu-button"
              >
                {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div id="mobile-menu" className="nav-mobile">
              {sectionItems.map((item) => (
                <Link
                  key={item.id}
                  href={sectionHref(item.id)}
                  onClick={() => setMenuOpen(false)}
                  className="nav-mobile-link"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/ai-workflow"
                aria-current={isAiWorkflow ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`nav-mobile-link nav-mobile-link--accent ${
                  isAiWorkflow ? "is-current" : ""
                }`}
              >
                {t.aiWorkflow}
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
