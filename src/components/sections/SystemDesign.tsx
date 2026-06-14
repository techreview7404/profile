"use client";

import { useState } from "react";

import { SYSTEM_DESIGN_TABS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { TypewriterCode } from "@/components/ui/TypewriterCode";

export default function SystemDesign() {
  const [activeTab, setActiveTab] = useState(SYSTEM_DESIGN_TABS[0]?.id ?? "");
  const activeContent =
    SYSTEM_DESIGN_TABS.find((item) => item.id === activeTab) ?? SYSTEM_DESIGN_TABS[0];

  return (
    <AnimatedSection id="system-design" className="section-shell scroll-mt-24">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">System Design</p>
        <h2 className="section-heading">{SECTION_CONTENT.systemDesignHeading}</h2>
      </div>
      <TerminalWindow title="Engineering Decisions" className="overflow-hidden">
        <div className="mb-6 flex flex-wrap gap-2">
          {SYSTEM_DESIGN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-label={`Show ${tab.label} architecture notes`}
              aria-pressed={tab.id === activeContent.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                tab.id === activeContent.id
                  ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 bg-white/[0.03] text-text-2 hover:text-text-1"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <TypewriterCode code={activeContent.lines} />
      </TerminalWindow>
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-7 DONE */
