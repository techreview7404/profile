// src/components/ui/GradientText.tsx
import { cn } from "../../lib/utils";
import { ReactNode } from "react";

export function GradientText({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cn("font-bold bg-clip-text text-transparent", className)} style={{ background: "var(--grad-text)" }}>
      {children}
    </span>
  );
}
