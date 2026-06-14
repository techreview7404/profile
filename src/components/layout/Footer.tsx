import { CURRENT_YEAR } from "@/lib/constants";
import { RESUME } from "@/data/resume";

export default function Footer() {
  const socials = Object.values(RESUME.owner.socials);

  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="section-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-text-1">{RESUME.owner.name}</p>
          <p className="text-sm text-text-2">
            {CURRENT_YEAR} · {RESUME.owner.title}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="text-sm text-text-2 transition hover:text-cyan-300"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
