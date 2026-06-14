import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="skills.ts"
        sectionName="SkillMatrix"
        heading={SECTION_CONTENT.skillsHeading}
      />
      <BentoGrid />
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-6 DONE */
