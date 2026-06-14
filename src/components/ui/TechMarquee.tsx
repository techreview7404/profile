import { TECH_MARQUEE } from "@/data/skills";

export function TechMarquee() {
  const items = [...TECH_MARQUEE, ...TECH_MARQUEE];

  return (
    <div className="editor-card overflow-hidden rounded-md py-3">
      <div className="flex min-w-max animate-marquee gap-3 px-3 [animation-play-state:running] motion-reduce:animate-none">
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            className="token-pill"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
