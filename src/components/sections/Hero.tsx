import { RESUME } from "@/data/resume";
import { HERO_TERMINAL_SNIPPET } from "@/lib/constants";
import { withBasePath } from "@/lib/utils";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { TerminalWindow } from "@/components/ui/TerminalWindow";
import { TypewriterCode } from "@/components/ui/TypewriterCode";

export default function Hero() {
  const { owner } = RESUME;
  const initials = owner.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <AnimatedSection
      id="hero"
      className="section-shell flex min-h-[100svh] scroll-mt-24 items-center pt-10"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <Badge variant="status">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {owner.availability ? "Available for leadership and platform roles" : "Currently unavailable"}
          </Badge>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-text-2">{owner.title}</p>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
              <GradientText>{owner.tagline}</GradientText>
            </h1>
            <p className="max-w-2xl text-lg text-text-2">{owner.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              {owner.heroTags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              aria-label="View my work"
              className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-6 py-3 text-center text-sm font-medium text-cyan-300 transition hover:border-cyan-300/50 hover:bg-cyan-400/15"
            >
              View My Work
            </a>
            <a
              href={withBasePath(owner.resume)}
              aria-label="Download CV"
              download
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-6 py-3 text-center text-sm font-medium text-text-1 transition hover:border-white/20 hover:bg-white/[0.04]"
            >
              Download CV
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {owner.stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/[0.025] p-4">
                <p className="text-2xl font-semibold text-text-1">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-text-3">{stat.label}</p>
              </div>
            ))}
          </div>
          <TechMarquee />
        </div>
        <div className="space-y-6">
          <ProfilePhoto src={owner.avatar} alt={`${owner.name} profile photo`} initials={initials} />
          <TerminalWindow title="engineering-profile.ts">
            <TypewriterCode code={HERO_TERMINAL_SNIPPET} />
          </TerminalWindow>
        </div>
      </div>
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-5 DONE */
