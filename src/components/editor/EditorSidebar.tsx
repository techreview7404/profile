"use client";

import { RESUME } from "@/data/resume";
import { EDITOR_TABS } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { useEditorChrome } from "@/components/editor/EditorChrome";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";

export function EditorSidebar() {
  const { activeSection, scrollToSection } = useEditorChrome();
  const initials = RESUME.owner.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="editor-sidebar hidden w-[var(--sidebar-width)] flex-col border-r border-[#1e1e1e] bg-[var(--editor-sidebar)] lg:flex">
      <div className="border-b border-[var(--editor-border)] px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#bbbbbb]">
          Explorer
        </p>
      </div>
      <div className="space-y-1 px-2 py-3">
        <p className="px-2 font-mono text-[10px] text-text-2">▼ portfolio</p>
        {EDITOR_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-label={`Open ${tab.filename}`}
            onClick={() => scrollToSection(tab.href)}
            className={cn(
              "flex w-full items-center gap-2 rounded px-2 py-1.5 text-left font-mono text-[11px] text-text-2 transition hover:bg-[var(--editor-hover)] hover:text-text-1",
              activeSection === tab.id ? "bg-[var(--editor-selection)] text-text-1" : "",
            )}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: tab.color }}
              aria-hidden="true"
            />
            <span>{tab.filename}</span>
          </button>
        ))}
      </div>
      <div className="mt-auto border-t border-[#333333] p-3">
        <div className="flex items-center gap-3">
          <ProfilePhoto size={72} alt={`${RESUME.owner.name} profile photo`} initials={initials} />
          <div className="min-w-0">
            <p className="truncate font-sans text-[10px] font-semibold text-text-1">
              {RESUME.owner.name}
            </p>
            <p className="truncate font-mono text-[9px] text-[var(--syn-type)]">
              Senior Full Stack Eng.
            </p>
            <p className="mt-1 flex items-center gap-1 font-mono text-[9px] text-text-2">
              <span className="h-2 w-2 rounded-full bg-[var(--syn-type)] animate-pulse-soft" />
              Available
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
