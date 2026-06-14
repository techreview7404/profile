// src/components/sections/Skills.tsx
import { SKILL_GROUPS } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="max-w-4xl mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group, idx) => (
          <div
            key={group.id}
            className={`bg-[var(--bg-card)] rounded-xl p-6 border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-200 ${idx === 0 ? 'lg:col-span-2' : ''}`}
          >
            <div className="font-semibold mb-2 flex items-center gap-2">
              <span>{group.icon}</span>
              {group.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="px-2 py-1 bg-[var(--bg-surface)] rounded text-xs">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
