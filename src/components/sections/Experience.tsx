import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="section-shell scroll-mt-24">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">Experience</p>
        <h2 className="section-heading">{SECTION_CONTENT.experienceHeading}</h2>
      </div>
      <div className="relative space-y-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-white/10 md:before:left-1/2">
        {RESUME.experience.map((item, index) => (
          <div
            key={`${item.company}-${item.role}-${item.period}`}
            className={`relative grid gap-6 md:grid-cols-2 ${index % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}
          >
            <div className="hidden md:block" />
            <GlassCard className="relative overflow-hidden rounded-3xl p-6 md:p-7">
              <span className="absolute left-[-2.15rem] top-8 h-3 w-3 rounded-full border border-cyan-400/40 bg-cyan-300 shadow-glow md:left-auto md:right-[-2.15rem]" />
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.2em] text-text-3">{item.period}</p>
                  <h3 className="text-xl font-semibold text-text-1">{item.role}</h3>
                  <p className="text-base text-cyan-300">{item.company}</p>
                  <p className="text-sm text-text-2">{item.location}</p>
                </div>
                <ul className="space-y-2 text-sm leading-7 text-text-2">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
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
