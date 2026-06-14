import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function TerminalWindow({
  title,
  children,
  className,
}: TerminalWindowProps) {
  return (
    <div className={cn("editor-card rounded-lg bg-[var(--editor-sidebar)] p-4", className)}>
      <div className="mb-4 flex items-center gap-2 border-b border-[var(--editor-border)] pb-3">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-300" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.24em] text-text-3">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}
