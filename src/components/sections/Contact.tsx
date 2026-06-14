import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function Contact() {
  const socials = Object.values(RESUME.owner.socials);

  return (
    <AnimatedSection id="contact" className="section-shell scroll-mt-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          filename="contact.tsx"
          sectionName="ReachOut"
          heading={SECTION_CONTENT.contactHeading}
        />
      </div>
      <GlassCard className="mx-auto mt-10 max-w-3xl rounded-lg bg-[var(--editor-sidebar)] p-6 sm:p-8">
        <form className="grid gap-4" action={RESUME.owner.socials.email.href} method="post">
          <label className="grid gap-2 text-left font-mono text-sm text-text-2">
            Name
            <input
              aria-label="Name"
              name="name"
              type="text"
              className="rounded border border-[var(--editor-border)] bg-[var(--editor-surface)] px-4 py-3 font-mono text-text-1 placeholder:text-text-3 focus:border-[var(--syn-keyword)]"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-left font-mono text-sm text-text-2">
            Email
            <input
              aria-label="Email"
              name="email"
              type="email"
              className="rounded border border-[var(--editor-border)] bg-[var(--editor-surface)] px-4 py-3 font-mono text-text-1 placeholder:text-text-3 focus:border-[var(--syn-keyword)]"
              placeholder="your@email.com"
            />
          </label>
          <label className="grid gap-2 text-left font-mono text-sm text-text-2">
            Message
            <textarea
              aria-label="Message"
              name="message"
              rows={5}
              className="rounded border border-[var(--editor-border)] bg-[var(--editor-surface)] px-4 py-3 font-mono text-text-1 placeholder:text-text-3 focus:border-[var(--syn-keyword)]"
              placeholder="Tell me about the system, team, or problem space."
            />
          </label>
          <button
            type="submit"
            aria-label="Send message"
            className="rounded border border-[var(--syn-keyword)] bg-[var(--syn-keyword)] px-5 py-3 font-mono text-sm font-medium text-[var(--editor-bg)] transition hover:bg-[#1e90ff]"
          >
            Start the Conversation
          </button>
        </form>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-[var(--editor-border)] pt-6">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="rounded border border-[var(--editor-border)] px-4 py-2 font-mono text-sm text-text-2 transition hover:border-[var(--syn-keyword)] hover:text-[var(--syn-variable)]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </GlassCard>
    </AnimatedSection>
  );
}

/* CHECKPOINT: phase-8 DONE */
