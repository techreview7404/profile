// src/components/sections/About.tsx
import { OWNER } from "../../data/resume";
import { StatCounter } from "../ui/StatCounter";

export default function About() {
  return (
    <section id="about" className="max-w-2xl mx-auto py-16 text-center">
      <h2 className="text-3xl font-bold mb-4">About</h2>
      <p className="mb-6 text-lg text-[var(--text-2)]">{OWNER.bio}</p>
      <div className="flex justify-center gap-8">
        {OWNER.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="font-bold text-2xl"><StatCounter value={parseInt(stat.value)} /></span>
            <span className="text-xs text-[var(--text-2)]">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
