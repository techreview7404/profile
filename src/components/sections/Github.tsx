import { GITHUB_USERNAME } from "@/lib/constants";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Github() {
  const heatmapSrc = `https://ghchart.rshah.org/00d2ff/${GITHUB_USERNAME}`;
  const streakSrc = `https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=transparent&hide_border=true&ring=00D2FF&fire=00D2FF&currStreakLabel=00D2FF&stroke=8B949E&dates=8B949E&sideNums=F0F6FC&currStreakNum=F0F6FC&sideLabels=8B949E`;

  return (
    <AnimatedSection id="github" className="section-shell">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">GitHub</p>
        <h2 className="section-heading">{SECTION_CONTENT.githubHeading}</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="overflow-hidden rounded-3xl p-4">
          <img
            src={heatmapSrc}
            alt={`${GITHUB_USERNAME} GitHub contribution heatmap`}
            className="w-full rounded-2xl border border-white/10 bg-surface/40"
          />
        </GlassCard>
        <GlassCard className="overflow-hidden rounded-3xl p-4">
          <img
            src={streakSrc}
            alt={`${GITHUB_USERNAME} GitHub contribution streak`}
            className="w-full rounded-2xl border border-white/10 bg-surface/40"
          />
        </GlassCard>
      </div>
    </AnimatedSection>
  );
}
