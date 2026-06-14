"use client";

import { X } from "lucide-react";

import { EDITOR_TABS } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { useEditorChrome } from "@/components/editor/EditorChrome";

export function TabBar() {
  const { activeSection, scrollToSection } = useEditorChrome();

  return (
    <div className="tab-bar hidden h-[var(--tab-height)] items-stretch overflow-x-auto border-b border-[var(--editor-border)] bg-[var(--editor-surface)] lg:flex">
      {EDITOR_TABS.map((tab) => {
        const active = tab.id === activeSection;

        return (
          <button
            key={tab.id}
            type="button"
            aria-label={`Open ${tab.filename}`}
            onClick={() => scrollToSection(tab.href)}
            className={cn(
              "tab group relative flex min-w-fit items-center gap-2 border-r border-[var(--editor-border)] px-4 font-mono text-[11px] text-text-2 transition",
              active
                ? "bg-[var(--editor-active-tab)] text-text-1"
                : "bg-[var(--editor-surface)] hover:bg-[var(--editor-hover)] hover:text-text-1",
            )}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: tab.color }}
              aria-hidden="true"
            />
            <span>{tab.filename}</span>
            <span
              className="rounded p-0.5 opacity-50 transition group-hover:opacity-100"
              aria-label={`Close ${tab.filename} tab`}
            >
              <X className="h-3 w-3" />
            </span>
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-0.5 bg-[var(--editor-accent)]",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
