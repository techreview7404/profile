import { SKILL_GROUPS } from "@/data/skills";

import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export function BentoGrid() {
  return (
    <div className="bento-grid grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {SKILL_GROUPS.map((group) => {
        const Icon = group.icon;

        return (
          <GlassCard
            key={group.id}
            className={[
              "group relative overflow-hidden bg-[var(--editor-sidebar)] transition duration-300 hover:-translate-y-1 hover:border-[var(--syn-type)] hover:shadow-[0_0_20px_rgba(78,201,176,0.1)]",
              group.featured ? "bento-featured md:col-span-2" : "",
            ].join(" ")}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${group.accentClassName} opacity-20`} />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="rounded border border-[var(--editor-border)] bg-[var(--editor-bg)] p-3 text-[var(--syn-type)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-mono text-lg font-semibold text-[var(--syn-function)]">
                    {group.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
