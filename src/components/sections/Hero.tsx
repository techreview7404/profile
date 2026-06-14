"use client";

import { motion, useReducedMotion } from "framer-motion";

import { RESUME } from "@/data/resume";
import { EDITOR_TABS, HERO_CODE_LINES } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";
import { withBasePath } from "@/lib/utils";

import { Breadcrumb } from "@/components/editor/Breadcrumb";
import { LineNumbers } from "@/components/editor/LineNumbers";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { TechMarquee } from "@/components/ui/TechMarquee";

function renderLine(line: string) {
  if (line.startsWith("//")) {
    return <span className="text-[var(--syn-comment)]">{line}</span>;
  }

  if (line === "const manish = {") {
    return (
      <>
        <span className="text-[var(--syn-keyword)]">const</span>{" "}
        <span className="text-[var(--syn-variable)]">manish</span>{" "}
        <span className="text-[var(--syn-punct)]">= {"{"}</span>
      </>
    );
  }

  if (line === '  role: "Tech Lead",') {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  role</span>
        <span className="text-[var(--syn-punct)]">: </span>
        <span className="text-[var(--syn-string)]">"Tech Lead"</span>
        <span className="text-[var(--syn-punct)]">,</span>
      </>
    );
  }

  if (line === '  headline: "Building Scalable Cloud-Native Systems",') {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  headline</span>
        <span className="text-[var(--syn-punct)]">: </span>
        <span className="text-[var(--syn-string)]">
          "Building Scalable Cloud-Native Systems"
        </span>
        <span className="text-[var(--syn-punct)]">,</span>
      </>
    );
  }

  if (line === '  experience: "10+ years",') {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  experience</span>
        <span className="text-[var(--syn-punct)]">: </span>
        <span className="text-[var(--syn-string)]">"10+ years"</span>
        <span className="text-[var(--syn-punct)]">,</span>
      </>
    );
  }

  if (line === '  cloud: ["GCP", "AWS", "Docker"],') {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  cloud</span>
        <span className="text-[var(--syn-punct)]">: [</span>
        <span className="text-[var(--syn-string)]">"GCP"</span>
        <span className="text-[var(--syn-punct)]">, </span>
        <span className="text-[var(--syn-string)]">"AWS"</span>
        <span className="text-[var(--syn-punct)]">, </span>
        <span className="text-[var(--syn-string)]">"Docker"</span>
        <span className="text-[var(--syn-punct)]">],</span>
      </>
    );
  }

  if (line === "  aiSystems: true,") {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  aiSystems</span>
        <span className="text-[var(--syn-punct)]">: </span>
        <span className="text-[var(--syn-keyword)]">true</span>
        <span className="text-[var(--syn-punct)]">,</span>
      </>
    );
  }

  if (line === "  available: true,") {
    return (
      <>
        <span className="text-[var(--syn-variable)]">  available</span>
        <span className="text-[var(--syn-punct)]">: </span>
        <span className="text-[var(--syn-keyword)]">true</span>
        <span className="text-[var(--syn-punct)]">,</span>
      </>
    );
  }

  return <span className="text-[var(--syn-punct)]">{"};"}</span>;
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { owner } = RESUME;
  const initials = owner.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const outlineTabs = EDITOR_TABS.filter((tab) =>
    ["about", "experience", "skills", "projects", "contact"].includes(tab.id),
  );

  return (
    <AnimatedSection
      id="hero"
      className="section-shell flex min-h-[calc(100svh-var(--statusbar-height)-48px)] scroll-mt-16 items-center pt-8 lg:pt-10"
    >
      <div className="hero-grid grid w-full items-start gap-10 lg:grid-cols-[55%_45%]">
        <div className="space-y-6">
          <div className="hero-mobile-photo hidden justify-center">
            <ProfilePhoto
              size={120}
              src={owner.avatar}
              alt={`${owner.name} profile photo`}
              initials={initials}
            />
          </div>
          <Breadcrumb items={["portfolio.tsx", "Hero"]} />
          <Badge variant="status" className="w-fit">
            <span className="h-2 w-2 rounded-full bg-[var(--syn-type)] animate-pulse-soft" />
            {owner.availability ? "Available for Opportunities" : "Currently Unavailable"}
          </Badge>
          <div className="editor-card overflow-hidden rounded-lg">
            <div className="flex border-b border-[var(--editor-border)] bg-[var(--editor-surface)] px-4 py-2 font-mono text-[11px] text-text-2">
              <span>hero.tsx</span>
            </div>
            <div className="flex bg-[var(--editor-bg)]">
              <LineNumbers count={HERO_CODE_LINES.length} />
              <motion.div
                variants={staggerContainer}
                initial={reduceMotion ? false : "hidden"}
                animate={reduceMotion ? undefined : "visible"}
                className="code-scrollbar min-w-0 flex-1 overflow-x-auto py-4 font-mono text-sm leading-7"
              >
                {HERO_CODE_LINES.map((line, index) => (
                  <motion.div
                    key={`${line}-${index}`}
                    className="whitespace-pre px-4"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.08, duration: 0.2 }}
                  >
                    {renderLine(line)}
                    {index === HERO_CODE_LINES.length - 2 ? (
                      <span className="cursor text-[var(--syn-type)]">|</span>
                    ) : null}
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
          <h1 className="max-w-4xl text-balance font-mono text-3xl font-semibold leading-tight text-text-1 sm:text-4xl lg:text-[3.2rem]">
            {owner.tagline}
          </h1>
          <p className="max-w-2xl text-base text-text-2 sm:text-lg">{owner.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              aria-label="View my work"
              className="rounded border border-[var(--syn-keyword)] bg-[var(--syn-keyword)] px-5 py-3 text-center font-mono text-sm font-semibold text-[var(--editor-bg)] transition hover:bg-[#1e90ff]"
            >
              View My Work ↓
            </a>
            <a
              href={withBasePath(owner.resume)}
              aria-label="Download CV"
              download
              className="rounded border border-[var(--editor-border)] bg-[var(--editor-surface)] px-5 py-3 text-center font-mono text-sm text-text-1 transition hover:border-[var(--syn-keyword)] hover:text-[var(--syn-variable)]"
            >
              Download CV
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {owner.stats.map((stat) => (
              <div key={stat.label} className="editor-card rounded-lg px-4 py-3">
                <p className="font-mono text-2xl font-semibold text-[var(--syn-number)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-text-3">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <TechMarquee />
        </div>
        <div className="hero-photo-col space-y-6">
          <div className="flex justify-center lg:justify-start">
            <ProfilePhoto
              size={200}
              src={owner.avatar}
              alt={`${owner.name} profile photo`}
              initials={initials}
            />
          </div>
          <div className="editor-card rounded-lg p-4">
            <p className="font-mono text-sm text-[var(--syn-type)]">● Available for Opportunities</p>
          </div>
          <div className="editor-card rounded-lg p-4">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--syn-comment)]">
              Outline
            </p>
            <div className="grid grid-cols-2 gap-2 font-mono text-sm text-text-2">
              {outlineTabs.map((tab) => (
                <a
                  key={tab.id}
                  href={tab.href}
                  className="rounded px-2 py-1 transition hover:bg-[var(--editor-hover)] hover:text-[var(--syn-variable)]"
                >
                  ∘ {tab.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-4 DONE */
