import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="experience.ts"
        sectionName="Timeline"
        heading={SECTION_CONTENT.experienceHeading}
      />
      <div className="relative space-y-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-[var(--editor-border)] md:before:left-1/2">
        {RESUME.experience.map((item, index) => (
          <div
            key={`${item.company}-${item.role}-${item.period}`}
            className={`timeline-item relative grid gap-6 md:grid-cols-2 ${index % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}
          >
            <div className="hidden md:block" />
            <GlassCard className="relative overflow-hidden rounded-lg bg-[var(--editor-sidebar)] p-6 md:p-7">
              <span className="timeline-dot absolute left-[-2.15rem] top-8 h-3 w-3 rounded-full border border-[var(--syn-keyword)] bg-[var(--syn-keyword)] md:left-auto md:right-[-2.15rem]" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--syn-comment)]">
                    {item.period}
                  </p>
                  <h3 className="text-xl font-semibold text-[var(--syn-function)]">{item.role}</h3>
                  <p className="text-base text-[var(--syn-string)]">{item.company}</p>
                  <p className="font-mono text-sm text-[var(--syn-number)]">{item.location}</p>
                </div>
                <ul className="space-y-2 text-sm leading-7 text-text-1">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--syn-keyword)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {item.stack.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                ) : null}
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
