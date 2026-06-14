import { GITHUB_USERNAME, SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Github() {
  const statsSrc = `https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=dark&hide_border=true&bg_color=1E1E1E&text_color=D4D4D4&icon_color=4EC9B0&title_color=569CD6`;
  const streakSrc = `https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=dark&hide_border=true&background=1E1E1E&ring=4EC9B0&fire=CE9178&currStreakLabel=569CD6`;
  const langsSrc = `https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&theme=dark&layout=compact&hide_border=true&bg_color=1E1E1E&title_color=569CD6&text_color=D4D4D4`;

  return (
    <AnimatedSection id="github" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="github.ts"
        sectionName="ProfileMetrics"
        heading={SECTION_CONTENT.githubHeading}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="rounded-lg bg-[var(--editor-sidebar)] p-4">
          <img
            src={statsSrc}
            alt={`${GITHUB_USERNAME} GitHub stats summary`}
            className="w-full rounded border border-[var(--editor-border)]"
          />
        </GlassCard>
        <GlassCard className="rounded-lg bg-[var(--editor-sidebar)] p-4">
          <img
            src={streakSrc}
            alt={`${GITHUB_USERNAME} GitHub contribution streak`}
            className="w-full rounded border border-[var(--editor-border)]"
          />
        </GlassCard>
        <GlassCard className="rounded-lg bg-[var(--editor-sidebar)] p-4">
          <img
            src={langsSrc}
            alt={`${GITHUB_USERNAME} most used programming languages`}
            className="w-full rounded border border-[var(--editor-border)]"
          />
        </GlassCard>
      </div>
    </AnimatedSection>
  );
}
