"use client";

import type { PropsWithChildren } from "react";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { EDITOR_TABS } from "@/lib/constants";

import { EditorSidebar } from "@/components/editor/EditorSidebar";
import { MiniMap } from "@/components/editor/MiniMap";
import { MobileNav } from "@/components/editor/MobileNav";
import { PanelArea } from "@/components/editor/PanelArea";
import { StatusBar } from "@/components/editor/StatusBar";
import { TabBar } from "@/components/editor/TabBar";
import { TitleBar } from "@/components/editor/TitleBar";

interface EditorChromeContextValue {
  activeSection: string;
  activeIndex: number;
  scrollToSection: (href: `#${string}`) => void;
}

const EditorChromeContext = createContext<EditorChromeContextValue | null>(null);

export function useEditorChrome() {
  const context = useContext(EditorChromeContext);

  if (!context) {
    throw new Error("useEditorChrome must be used within EditorChrome.");
  }

  return context;
}

export function EditorChrome({ children }: PropsWithChildren) {
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const sections = EDITOR_TABS.map((tab) => document.getElementById(tab.id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.2, 0.4, 0.65],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const value = useMemo<EditorChromeContextValue>(() => {
    const activeIndex = Math.max(
      0,
      EDITOR_TABS.findIndex((tab) => tab.id === activeSection),
    );

    return {
      activeSection,
      activeIndex,
      scrollToSection: (href) => {
        const element = document.getElementById(href.slice(1));
        element?.scrollIntoView({ behavior: "smooth", block: "start" });
      },
    };
  }, [activeSection]);

  return (
    <EditorChromeContext.Provider value={value}>
      <div className="relative min-h-screen overflow-x-clip bg-[var(--editor-bg)] text-text-1">
        <TitleBar />
        <TabBar />
        <MobileNav />
        <div className="editor-body relative z-10 flex min-h-[calc(100vh-var(--statusbar-height)-var(--tab-height)-28px)]">
          <EditorSidebar />
          <main className="relative min-w-0 flex-1 border-x border-[var(--editor-border)] bg-[var(--editor-bg)]">
            {children}
            <PanelArea />
          </main>
          <MiniMap />
        </div>
        <StatusBar />
      </div>
    </EditorChromeContext.Provider>
  );
}
