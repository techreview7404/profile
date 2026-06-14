import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCounter } from "@/components/ui/StatCounter";

export default function About() {
  const { owner, education, awards } = RESUME;

  return (
    <AnimatedSection id="about" className="section-shell scroll-mt-24">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <SectionHeader
            filename="about.ts"
            sectionName="AboutMe"
            heading={SECTION_CONTENT.aboutHeading}
            copy={owner.bio}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((item) => (
              <GlassCard
                key={`${item.institution}-${item.degree}`}
                className="space-y-2 rounded-lg bg-[var(--editor-sidebar)]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--syn-comment)]">
                  Education
                </p>
                <h3 className="text-lg font-medium text-[var(--syn-function)]">{item.degree}</h3>
                <p className="text-sm text-[var(--syn-string)]">
                  {item.institution} · {item.location}
                </p>
                <p className="font-mono text-sm text-[var(--syn-number)]">{item.period}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <GlassCard className="grid grid-cols-2 gap-4 rounded-lg bg-[var(--editor-sidebar)]">
            {owner.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded border border-[var(--editor-border)] bg-[var(--editor-bg)] p-4"
              >
                <p className="font-mono text-3xl font-semibold text-[var(--syn-number)]">
                  <StatCounter value={stat.value} />
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-text-3">
                  {stat.label}
                </p>
              </div>
            ))}
          </GlassCard>
          <GlassCard className="space-y-4 rounded-lg bg-[var(--editor-sidebar)]">
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--syn-comment)]">
              Recognition
            </p>
            {awards.map((award) => (
              <div
                key={`${award.title}-${award.year ?? award.description}`}
                className="border-t border-[var(--editor-border)] pt-4 first:border-t-0 first:pt-0"
              >
                <p className="text-base font-medium text-[var(--syn-function)]">{award.title}</p>
                <p className="text-sm text-text-1">{award.description}</p>
                {award.year ? (
                  <p className="mt-1 font-mono text-xs text-[var(--syn-number)]">{award.year}</p>
                ) : null}
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
