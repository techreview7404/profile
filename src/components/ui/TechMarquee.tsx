import { TECH_MARQUEE } from "@/data/skills";

export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="glass-panel overflow-hidden rounded-2xl border border-white/10 py-3">
      <div className="flex min-w-max animate-marquee gap-3 px-3 [animation-play-state:running] motion-reduce:animate-none">
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-text-2"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
