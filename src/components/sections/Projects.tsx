import { ArrowUpRight } from "lucide-react";

import { PROJECTS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="projects.json"
        sectionName="Showcase"
        heading={SECTION_CONTENT.projectsHeading}
      />
      <div className="projects-grid grid gap-5 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <GlassCard
            key={project.name}
            className="group relative overflow-hidden rounded-lg bg-[var(--editor-sidebar)] p-0 transition duration-300 hover:-translate-x-0.5 hover:-translate-y-1 hover:border-[var(--syn-keyword)]"
          >
            <div className="h-40 border-b border-[var(--editor-border)] bg-[linear-gradient(135deg,rgba(86,156,214,0.12),transparent_55%),linear-gradient(315deg,rgba(78,201,176,0.1),transparent_40%)]" />
            <div className="space-y-5 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--syn-function)]">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-text-1">{project.description}</p>
                </div>
                <span className="rounded border border-[var(--editor-border)] p-2 text-text-3 transition group-hover:border-[var(--syn-keyword)] group-hover:text-[var(--syn-variable)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-text-1">{project.outcome}</p>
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
