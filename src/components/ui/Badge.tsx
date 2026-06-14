// src/components/ui/Badge.tsx
import { cn } from "../../lib/utils";
import { ReactNode } from "react";

type BadgeVariant = "default" | "accent" | "glow" | "status";

export function Badge({ variant = "default", className, children }: { variant?: BadgeVariant; className?: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 rounded-full text-xs font-semibold",
        variant === "accent" && "bg-[var(--accent)] text-black",
        variant === "glow" && "bg-[var(--accent-alt)] text-white shadow-lg",
        variant === "status" && "bg-green-600 text-white animate-pulse",
        className
      )}
    >
      {children}
    </span>
  );
}
