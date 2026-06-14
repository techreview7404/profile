"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { RESUME } from "@/data/resume";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Nav() {
  const [active, setActive] = useState<string>("#hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_LINKS.map((link) => link.href.slice(1))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const closeOnResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-base/60 backdrop-blur-xl">
      <div className="section-shell py-4">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3">
          <a
            href="#hero"
            aria-label="Scroll to hero section"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-sm font-semibold tracking-[0.2em] text-cyan-300"
          >
            MS
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm text-text-2 transition hover:text-text-1",
                  active === link.href ? "text-text-1" : "",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-2 left-0 h-px w-full origin-left bg-cyan-300 transition-transform duration-300",
                    active === link.href ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#contact"
              aria-label={`Hire ${RESUME.owner.name}`}
              className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:border-cyan-300/40 hover:bg-cyan-400/15"
            >
              Hire Me
            </a>
          </div>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex rounded-full border border-white/10 p-2 text-text-1 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open ? (
          <div className="glass-panel mt-3 rounded-3xl p-4 md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-3 py-2 text-sm text-text-2 transition hover:bg-white/[0.04] hover:text-text-1"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                aria-label={`Hire ${RESUME.owner.name}`}
                className="mt-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-center text-sm font-medium text-cyan-300"
              >
                Hire Me
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
