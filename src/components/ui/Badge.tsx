import type { ReactNode } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded border px-2.5 py-1 font-mono text-[11px] tracking-wide",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(86,156,214,0.25)] bg-[rgba(86,156,214,0.1)] text-[var(--syn-variable)]",
        accent:
          "border-[rgba(78,201,176,0.25)] bg-[rgba(78,201,176,0.12)] text-[var(--syn-type)]",
        status:
          "border-[rgba(78,201,176,0.25)] bg-[rgba(78,201,176,0.12)] text-[var(--syn-type)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className, variant }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)}>{children}</span>;
}
