"use client";

import { useState } from "react";

import { SYSTEM_DESIGN_TABS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { TypewriterCode } from "@/components/ui/TypewriterCode";

export default function SystemDesign() {
  const [activeTab, setActiveTab] = useState(SYSTEM_DESIGN_TABS[0]?.id ?? "");
  const activeContent =
    SYSTEM_DESIGN_TABS.find((item) => item.id === activeTab) ?? SYSTEM_DESIGN_TABS[0];

  return (
    <AnimatedSection id="system-design" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="system.ts"
        sectionName="ArchitectureNotes"
        heading={SECTION_CONTENT.systemDesignHeading}
      />
      <TerminalWindow title="Engineering Decisions" className="overflow-hidden">
        <div className="mb-6 flex flex-wrap gap-2">
          {SYSTEM_DESIGN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-label={`Show ${tab.label} architecture notes`}
              aria-pressed={tab.id === activeContent.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded border px-4 py-2 font-mono text-sm transition ${
                tab.id === activeContent.id
                  ? "border-[var(--syn-keyword)] bg-[rgba(86,156,214,0.1)] text-[var(--syn-variable)]"
                  : "border-[var(--editor-border)] bg-[var(--editor-bg)] text-text-2 hover:text-text-1"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <TypewriterCode code={activeContent.lines} className="text-text-1" showCursor />
      </TerminalWindow>
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-7 DONE */
