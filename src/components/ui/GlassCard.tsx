import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface GlassCardProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
}

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "editor-card rounded-lg p-6 transition duration-300",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* CHECKPOINT: phase-3 DONE */
