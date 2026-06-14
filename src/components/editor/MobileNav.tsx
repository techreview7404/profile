"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { RESUME } from "@/data/resume";
import { EDITOR_TABS } from "@/lib/constants";

import { useEditorChrome } from "@/components/editor/EditorChrome";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { activeSection, scrollToSection } = useEditorChrome();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <div className="sticky top-0 z-40 border-b border-[var(--editor-border)] bg-[var(--editor-surface)] lg:hidden">
      <div className="flex h-12 items-center justify-between px-4">
        <button
          type="button"
          aria-label="Scroll to hero section"
          onClick={() => scrollToSection("#hero")}
          className="font-mono text-sm font-semibold tracking-[0.2em] text-text-1"
        >
          MS
        </button>
        <div className="min-w-0 px-4 text-center">
          <p className="truncate text-sm text-text-1">{RESUME.owner.name}</p>
        </div>
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="rounded border border-[var(--editor-border)] p-2 text-text-1"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-[var(--editor-border)] bg-[var(--editor-sidebar)] px-3 py-3">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {EDITOR_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-label={`Open ${tab.filename}`}
                onClick={() => {
                  scrollToSection(tab.href);
                  setOpen(false);
                }}
                className={cn(
                  "flex items-center gap-2 rounded px-3 py-2 text-left font-mono text-xs text-text-2 transition hover:bg-[var(--editor-hover)] hover:text-text-1",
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
          </nav>
        </div>
      ) : null}
    </div>
  );
}

function cn(...classes: Array<string | false>) {
  return classes.filter(Boolean).join(" ");
}
