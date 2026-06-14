// src/components/ui/GlassCard.tsx
import { cn } from "../../lib/utils";
import { ReactNode } from "react";

export function GlassCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("glass p-6 rounded-xl shadow-lg", className)}>
      {children}
    </div>
  );
}
