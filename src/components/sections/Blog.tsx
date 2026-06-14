import { BLOG_CARDS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Blog() {
  return (
    <AnimatedSection id="blog" className="section-shell scroll-mt-24">
      <SectionHeader
        filename="blog.mdx"
        sectionName="DraftPosts"
        heading={SECTION_CONTENT.blogHeading}
        copy={SECTION_CONTENT.blogCopy}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {BLOG_CARDS.map((post) => (
          <GlassCard
            key={post.title}
            className="space-y-4 rounded-lg bg-[var(--editor-sidebar)] p-6"
          >
            <Badge variant="accent">{post.tag}</Badge>
            <h3 className="text-xl font-semibold text-[var(--syn-function)]">{post.title}</h3>
            <p className="font-mono text-xs text-[var(--syn-number)]">2026</p>
            <p className="text-sm leading-7 text-text-1">{post.summary}</p>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
