"use client";

import Link from "next/link";
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiExternalLink,
  FiMail,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaMedium } from "react-icons/fa";
import { useLanguage } from "./language-provider";
import ForestScene from "./forest-scene-client";
import { blogPosts, siteCopy, skills } from "@/data/site-content";

function formatPostDate(date: string, lang: "tr" | "en"): string {
  return new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function HomeExperience() {
  const { lang } = useLanguage();
  const copy = siteCopy[lang];
  return (
    <main id="main" className="forest-page">
      <ForestScene variant="landing" />
      <div className="forest-veil" aria-hidden="true" />

      {/* ---------- First viewport: the glade ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="page-shell hero-shell">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              {copy.hero.title}
            </h1>
            <p className="hero-role">{copy.hero.role}</p>
            <p className="hero-lead">{copy.hero.lead}</p>
            <div className="hero-actions">
              <Link href="/ai-workflow" className="btn btn-primary">
                {copy.hero.primaryCta}
                <FiArrowUpRight aria-hidden="true" />
              </Link>
              <a href="#deneyim" className="btn btn-ghost">
                {copy.hero.secondaryCta}
                <FiArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* ---------- Experience ledger ---------- */}
      <section
        id="deneyim"
        className="section"
        aria-labelledby="experience-heading"
      >
        <div className="page-shell">
          <div className="section-head">
            <h2 id="experience-heading" className="section-title">
              {copy.experience.heading}
            </h2>
            <p className="section-lead">{copy.experience.lead}</p>
          </div>

          <div className="glass-panel record-panel">
            <ol className="record-list">
              {copy.experience.experiences.map((exp) => (
                <li
                  key={`${exp.company}-${exp.role}`}
                  className={`record-row ${exp.current ? "is-current" : ""}`}
                >
                  <div className="record-meta">
                    <div className="record-company-line">
                      <span className="record-company">{exp.company}</span>
                      {exp.current && (
                        <span className="now-chip">
                          <span className="pulse-dot" aria-hidden="true" />
                          {copy.experience.nowLabel}
                        </span>
                      )}
                    </div>
                    <p className="record-role">{exp.role}</p>
                    <p className="record-duration">{exp.duration}</p>
                  </div>
                  <ul className="record-points">
                    {exp.descriptions.map((description) => (
                      <li key={description}>{description}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="record-tools">
              <span className="meta-label">{copy.experience.toolkit}</span>
              <ul className="tool-chips">
                {skills.map((skill) => (
                  <li key={skill} className="tool-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Field notes ---------- */}
      <section
        id="notlar"
        className="section notes-section"
        aria-labelledby="notes-heading"
      >
        <div className="page-shell notes-layout">
          <div className="notes-intro">
            <h2 id="notes-heading" className="section-title">
              {copy.notes.heading}
            </h2>
            <p className="section-lead">{copy.notes.lead}</p>
            <a
              href="https://medium.com/@erdemuslu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text"
            >
              {copy.notes.allPosts}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="glass-panel notes-panel">
            <div className="notes-panel-head">
              <span className="meta-label">{copy.notes.panelLabel}</span>
              <span className="meta-label">05</span>
            </div>
            <ul className="note-list">
              {blogPosts.map((post) => (
                <li key={post.url}>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="note-row"
                  >
                    <span className="note-meta">
                      <time dateTime={post.date}>
                        {formatPostDate(post.date, lang)}
                      </time>
                      <span>
                        {post.readingTime} {copy.notes.readTime}
                      </span>
                    </span>
                    <span className="note-title">{post.title}</span>
                    <FiExternalLink className="note-icon" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Atelier / AI workflow ---------- */}
      <section
        id="atolye"
        className="section atelier-section"
        aria-labelledby="atelier-heading"
      >
        <div className="page-shell">
          <div className="glass-panel atelier-panel">
            <div className="atelier-copy">
              <h2 id="atelier-heading" className="section-title">
                {copy.atelier.heading}
              </h2>
              <p className="section-lead">{copy.atelier.lead}</p>

              <ul className="atelier-stats">
                <li>
                  <span className="stat-number">{copy.atelier.skillCount}</span>
                  <span className="stat-label">{copy.atelier.skillLabel}</span>
                </li>
                <li>
                  <span className="stat-number">{copy.atelier.ritualCount}</span>
                  <span className="stat-label">{copy.atelier.ritualLabel}</span>
                </li>
                <li>
                  <span className="stat-number">{copy.atelier.toolCount}</span>
                  <span className="stat-label">{copy.atelier.toolLabel}</span>
                </li>
              </ul>

              <div className="atelier-actions">
                <Link href="/ai-workflow" className="btn btn-primary">
                  {copy.atelier.cta}
                  <FiArrowRight aria-hidden="true" />
                </Link>
                <a
                  href="https://github.com/erdemuslu/ai-workflow"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <FaGithub aria-hidden="true" />
                  {copy.atelier.repo}
                </a>
              </div>
            </div>

            <div className="atelier-flow">
              <span className="meta-label">{copy.atelier.flowLabel}</span>
              <ol className="flow-list">
                {copy.atelier.flowSteps.map((step, index) => (
                  <li key={step} className="flow-step">
                    <span className="flow-node" aria-hidden="true" />
                    <span className="flow-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flow-name">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="atelier-stack">
                <span className="meta-label">{copy.atelier.stackLabel}</span>
                <p>{copy.atelier.stackValue}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section
        id="iletisim"
        className="contact-section"
        aria-labelledby="contact-heading"
      >
        <div className="page-shell contact-inner">
          <div className="contact-main">
            <h2 id="contact-heading" className="contact-title">
              <span
                className="contact-hello"
                role="img"
                aria-label={copy.contact.headingLabel}
              >
                {copy.contact.heading}
              </span>
            </h2>
            <p className="contact-lead">{copy.contact.lead}</p>
            <div className="contact-actions">
              <a
                href={`mailto:${copy.contact.email}`}
                className="btn btn-primary"
              >
                <FiMail aria-hidden="true" />
                {copy.contact.emailCta}
              </a>
              <a
                href={`mailto:${copy.contact.email}`}
                className="contact-email"
              >
                {copy.contact.email}
              </a>
            </div>
          </div>

          <div className="contact-side">
            <span className="meta-label">{copy.contact.socialHeading}</span>
            <ul className="social-list">
              <li>
                <a href="https://github.com/erdemuslu" target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/erdem-uslu/" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://medium.com/@erdemuslu" target="_blank" rel="noopener noreferrer">
                  <FaMedium aria-hidden="true" />
                  <span>Medium</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <footer className="site-footer">
          <div className="page-shell footer-inner">
            <span>© {new Date().getFullYear()} Erdem Uslu</span>
            <span>{copy.contact.footerNote}</span>
            <a href="#main" className="footer-top">
              {copy.contact.backToTop}
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
