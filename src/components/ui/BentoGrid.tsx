import { SKILL_GROUPS } from "@/data/skills";

import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export function BentoGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {SKILL_GROUPS.map((group) => {
        const Icon = group.icon;

        return (
          <GlassCard
            key={group.id}
            className={[
              "group relative overflow-hidden border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-[var(--bg-card-hover)] hover:shadow-glow",
              group.featured ? "md:col-span-2" : "",
            ].join(" ")}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${group.accentClassName} opacity-80`} />
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="rounded-2xl border border-white/10 bg-base/70 p-3 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-text-1">{group.title}</h3>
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
