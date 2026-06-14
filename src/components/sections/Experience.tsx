// src/components/sections/Experience.tsx
import { EXPERIENCE } from "../../data/resume";

export default function Experience() {
  return (
    <section id="experience" className="max-w-3xl mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Experience</h2>
      <div className="flex flex-col gap-8">
        {EXPERIENCE.map((exp, idx) => (
          <div key={exp.company + exp.role} className={`flex flex-col md:flex-row md:even:flex-row-reverse gap-6 items-center md:items-start`}>
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{exp.role} <span className="text-[var(--accent)]">@ {exp.company}</span></h3>
              <div className="text-sm text-[var(--text-2)] mb-2">{exp.period} · {exp.location}</div>
              <ul className="list-disc ml-5 text-[var(--text-2)] mb-2">
                {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
              <div className="flex flex-wrap gap-2 mt-2">
                {exp.stack.map((tech) => <span key={tech} className="px-2 py-1 bg-[var(--bg-card)] rounded text-xs">{tech}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
