import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { SECTION_CONTENT } from "@/lib/constants";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-shell scroll-mt-24">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">Skills</p>
        <h2 className="section-heading">{SECTION_CONTENT.skillsHeading}</h2>
      </div>
      <BentoGrid />
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-6 DONE */
