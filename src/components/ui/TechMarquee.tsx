// src/components/ui/TechMarquee.tsx
import { TECH_MARQUEE } from "../../data/skills";

export function TechMarquee() {
  return (
    <div className="overflow-x-auto whitespace-nowrap py-2">
      {TECH_MARQUEE.map((tech) => (
        <span key={tech} className="inline-block mx-2 px-3 py-1 bg-[var(--bg-card)] rounded text-xs border border-[var(--border)]">
          {tech}
        </span>
      ))}
    </div>
  );
}
