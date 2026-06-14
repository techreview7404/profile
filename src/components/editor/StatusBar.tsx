"use client";

import { RESUME } from "@/data/resume";
import { EDITOR_TABS, STATUS_ITEMS } from "@/lib/constants";

import { useEditorChrome } from "@/components/editor/EditorChrome";

function StatusItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`flex items-center gap-1 ${className ?? ""}`}>{children}</span>;
}

export function StatusBar() {
  const { activeSection, activeIndex } = useEditorChrome();
  const activeTab = EDITOR_TABS.find((tab) => tab.id === activeSection) ?? EDITOR_TABS[0];

  return (
    <div className="status-bar fixed bottom-0 left-0 right-0 z-50 flex h-[var(--statusbar-height)] items-center justify-between bg-[var(--editor-accent)] px-2 font-mono text-[10px] text-white">
      <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
        <StatusItem>⎇ {STATUS_ITEMS.branch}</StatusItem>
        <span className="hidden opacity-40 sm:inline">|</span>
        <StatusItem>✓ {STATUS_ITEMS.language}</StatusItem>
        <span className="hidden opacity-40 md:inline">|</span>
        <StatusItem className="hidden md:flex">Ln {activeIndex + 1}</StatusItem>
        <span className="hidden opacity-40 md:inline">|</span>
        <StatusItem className="hidden md:flex">{STATUS_ITEMS.encoding}</StatusItem>
      </div>
      <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
        <span className="hidden md:inline">📍 {RESUME.owner.location}</span>
        <span className="hidden opacity-40 md:inline">|</span>
        <StatusItem>● {RESUME.owner.availability ? "Available" : "Busy"}</StatusItem>
        <span className="hidden opacity-40 sm:inline">|</span>
        <span className="hidden sm:inline">{activeTab.filename}</span>
        <span className="hidden opacity-40 md:inline">|</span>
        <span className="hidden md:inline">{STATUS_ITEMS.framework}</span>
      </div>
    </div>
  );
}
