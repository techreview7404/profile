import { BLOG_CARDS } from "@/data/projects";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Blog() {
  return (
    <AnimatedSection id="blog" className="section-shell scroll-mt-24">
      <div className="mb-12 max-w-3xl space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">Blog</p>
        <h2 className="section-heading">{SECTION_CONTENT.blogHeading}</h2>
        <p className="section-copy">{SECTION_CONTENT.blogCopy}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {BLOG_CARDS.map((post) => (
          <GlassCard key={post.title} className="space-y-4 rounded-3xl p-6">
            <Badge variant="accent">{post.tag}</Badge>
            <h3 className="text-xl font-semibold text-text-1">{post.title}</h3>
            <p className="text-sm leading-7 text-text-2">{post.summary}</p>
          </GlassCard>
        ))}
      </div>
    </AnimatedSection>
  );
}
