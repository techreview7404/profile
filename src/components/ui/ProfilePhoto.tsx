// src/components/ui/ProfilePhoto.tsx
import Image from "next/image";

export function ProfilePhoto({ src, alt, size = 200, showStatus = true }: { src?: string; alt?: string; size?: number; showStatus?: boolean }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full animate-spin-slow" style={{ background: "conic-gradient(var(--accent), var(--accent-alt), var(--accent))" }} />
      <div className="absolute inset-2 rounded-full bg-[var(--bg-base)]" />
      {src ? (
        <Image src={src} alt={alt || "Profile photo"} width={size - 16} height={size - 16} className="rounded-full object-cover z-10" />
      ) : (
        <div className="flex items-center justify-center rounded-full bg-[var(--bg-surface)] z-10" style={{ width: size - 16, height: size - 16, fontSize: 72, color: "var(--grad-text)" }}>MS</div>
      )}
      {showStatus && (
        <span className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/70 border border-[var(--accent)] rounded-full px-2 py-1 text-xs text-white animate-pulse">
          <span className="w-2 h-2 bg-green-400 rounded-full mr-1" />Available
        </span>
      )}
    </div>
  );
}
