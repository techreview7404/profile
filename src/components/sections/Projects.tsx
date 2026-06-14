import { ArrowUpRight } from "lucide-react";

import { PROJECTS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="section-shell scroll-mt-24">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">Projects</p>
        <h2 className="section-heading">{SECTION_CONTENT.projectsHeading}</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <GlassCard
            key={project.name}
            className="group relative overflow-hidden rounded-3xl bg-white/[0.03] p-0 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-[var(--bg-card-hover)] hover:shadow-glow"
          >
            <div className="h-40 border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(0,210,255,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(123,97,255,0.22),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0))]" />
            <div className="space-y-5 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-text-1">{project.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-text-2">{project.description}</p>
                </div>
                <span className="rounded-full border border-white/10 p-2 text-text-3 transition group-hover:border-cyan-400/25 group-hover:text-cyan-300">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-text-2">{project.outcome}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
