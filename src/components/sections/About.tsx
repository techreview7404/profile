import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { StatCounter } from "@/components/ui/StatCounter";

export default function About() {
  const { owner, education, awards } = RESUME;

  return (
    <AnimatedSection id="about" className="section-shell scroll-mt-24">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.28em] text-text-3">About</p>
          <h2 className="section-heading max-w-2xl">{SECTION_CONTENT.aboutHeading}</h2>
          <p className="section-copy">{owner.bio}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((item) => (
              <GlassCard key={`${item.institution}-${item.degree}`} className="space-y-2">
                <p className="text-sm uppercase tracking-[0.2em] text-text-3">Education</p>
                <h3 className="text-lg font-medium text-text-1">{item.degree}</h3>
                <p className="text-sm text-text-2">
                  {item.institution} · {item.location}
                </p>
                <p className="text-sm text-text-3">{item.period}</p>
              </GlassCard>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <GlassCard className="grid grid-cols-2 gap-4">
            {owner.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-base/40 p-4">
                <p className="text-3xl font-semibold text-text-1">
                  <StatCounter value={stat.value} />
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-text-3">{stat.label}</p>
              </div>
            ))}
          </GlassCard>
          <GlassCard className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-text-3">Recognition</p>
            {awards.map((award) => (
              <div key={`${award.title}-${award.year ?? award.description}`} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                <p className="text-base font-medium text-text-1">{award.title}</p>
                <p className="text-sm text-text-2">{award.description}</p>
                {award.year ? <p className="mt-1 text-xs text-text-3">{award.year}</p> : null}
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
}
