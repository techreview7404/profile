"use client";

import { useState } from "react";

import { cn, withBasePath } from "@/lib/utils";

interface ProfilePhotoProps {
  size?: number;
  showStatus?: boolean;
  showRing?: boolean;
  className?: string;
  src?: string;
  alt: string;
  initials: string;
}

export function ProfilePhoto({
  size = 120,
  showStatus = true,
  showRing = true,
  className,
  src,
  alt,
  initials,
}: ProfilePhotoProps) {
  const [failed, setFailed] = useState(false);
  const imageSrc = src ? withBasePath(src) : "";

  return (
    <div
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      {showRing ? (
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--syn-type),var(--syn-keyword),var(--syn-variable),var(--syn-type))] p-[3px] ring-spin">
          <div className="h-full w-full rounded-full bg-white" />
        </div>
      ) : null}
      <div
        className="relative z-10 overflow-hidden rounded-full border border-[var(--editor-border)] bg-[var(--editor-bg)]"
        style={{
          width: showRing ? size - 10 : size,
          height: showRing ? size - 10 : size,
        }}
      >
        {!failed && imageSrc ? (
          <img
            src={imageSrc}
            alt={alt}
            className="h-full w-full rounded-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--editor-surface)] font-mono text-[var(--syn-keyword)]" style={{ fontSize: size * 0.32 }}>
            {initials}
          </div>
        )}
      </div>
      {showStatus ? (
        <span className="absolute bottom-1 right-1 z-20 h-3 w-3 rounded-full border border-[var(--editor-bg)] bg-[var(--syn-type)] animate-pulse-soft" />
      ) : null}
    </div>
  );
}
