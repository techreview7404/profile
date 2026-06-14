import { RESUME } from "@/data/resume";
import { SECTION_CONTENT } from "@/lib/constants";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GlassCard } from "@/components/ui/GlassCard";

export default function Contact() {
  const socials = Object.values(RESUME.owner.socials);

  return (
    <AnimatedSection id="contact" className="section-shell scroll-mt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.28em] text-text-3">Contact</p>
        <h2 className="section-heading mt-4">{SECTION_CONTENT.contactHeading}</h2>
      </div>
      <GlassCard className="mx-auto mt-10 max-w-3xl rounded-[2rem] p-6 sm:p-8">
        <form className="grid gap-4" action={RESUME.owner.socials.email.href} method="post">
          <label className="grid gap-2 text-left text-sm text-text-2">
            Name
            <input
              aria-label="Name"
              name="name"
              type="text"
              className="rounded-2xl border border-white/10 bg-base/60 px-4 py-3 text-text-1 placeholder:text-text-3"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-left text-sm text-text-2">
            Email
            <input
              aria-label="Email"
              name="email"
              type="email"
              className="rounded-2xl border border-white/10 bg-base/60 px-4 py-3 text-text-1 placeholder:text-text-3"
              placeholder="your@email.com"
            />
          </label>
          <label className="grid gap-2 text-left text-sm text-text-2">
            Message
            <textarea
              aria-label="Message"
              name="message"
              rows={5}
              className="rounded-2xl border border-white/10 bg-base/60 px-4 py-3 text-text-1 placeholder:text-text-3"
              placeholder="Tell me about the system, team, or problem space."
            />
          </label>
          <button
            type="submit"
            aria-label="Send message"
            className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-300 transition hover:border-cyan-300/40 hover:bg-cyan-400/15"
          >
            Start the Conversation
          </button>
        </form>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-6">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-text-2 transition hover:border-cyan-400/25 hover:text-cyan-300"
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
