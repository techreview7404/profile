// src/components/sections/Hero.tsx
import { GradientText } from "../ui/GradientText";
import { Badge } from "../ui/Badge";
import { OWNER } from "../../data/resume";

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center justify-center min-h-screen text-center gap-6">
      <Badge variant="status" className="mb-2">Available</Badge>
      <h1 className="text-4xl md:text-6xl font-extrabold">
        <GradientText>{OWNER.tagline}</GradientText>
      </h1>
      <div className="text-xl md:text-2xl text-[var(--text-2)]">{OWNER.subtitle}</div>
      <div className="flex gap-4 justify-center mt-2">
        <span className="rounded bg-[var(--accent)] text-black px-4 py-2 font-semibold">View My Work</span>
        <a href={OWNER.resume} className="rounded border border-[var(--accent)] px-4 py-2 font-semibold" download>Download CV</a>
      </div>
      <div className="flex gap-6 mt-4">
        {OWNER.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="font-bold text-2xl">{stat.value}</span>
            <span className="text-xs text-[var(--text-2)]">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
