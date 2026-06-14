// src/components/sections/Projects.tsx
import { PROJECTS } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.name} className="bg-[var(--bg-card)] rounded-xl p-6 border border-[var(--border)] hover:border-[var(--border-hover)] transition-all duration-200 shadow-lg">
            <h3 className="font-semibold mb-2">{project.name}</h3>
            <p className="text-[var(--text-2)] mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-2">
              {project.stack.map((tech) => <span key={tech} className="px-2 py-1 bg-[var(--bg-surface)] rounded text-xs">{tech}</span>)}
            </div>
            {project.link && <a href={project.link} className="text-[var(--accent)] underline text-xs">View Project</a>}
          </div>
        ))}
      </div>
    </section>
  );
}
