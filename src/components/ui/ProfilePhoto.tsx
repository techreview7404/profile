import Image from "next/image";

import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/utils";

interface ProfilePhotoProps {
  src?: string;
  alt: string;
  initials: string;
}

export function ProfilePhoto({ src, alt, initials }: ProfilePhotoProps) {
  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,rgba(0,210,255,0.95),rgba(123,97,255,0.8),rgba(0,210,255,0.95))] p-[2px] shadow-glow animate-spin-slow">
        <div className="h-full w-full rounded-full bg-base/90" />
      </div>
      <div className="relative aspect-square rounded-full border border-white/10 bg-surface p-3 shadow-soft">
        <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(145deg,rgba(0,210,255,0.08),rgba(123,97,255,0.08))]">
          {src ? (
            <Image
              src={withBasePath(src)}
              alt={alt}
              fill
              priority
              sizes="(max-width: 768px) 280px, 360px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl font-semibold tracking-tight text-cyan-300">
              {initials}
            </div>
          )}
        </div>
      </div>
      <div
        className={cn(
          "absolute bottom-6 right-2 rounded-full border border-emerald-400/20 bg-base/90 px-3 py-1.5 text-xs font-medium text-emerald-300 shadow-soft backdrop-blur",
        )}
      >
        <span className="mr-2 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulseDot" />
        Available
      </div>
    </div>
  );
}
