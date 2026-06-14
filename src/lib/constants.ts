import { RESUME } from "@/data/resume";

export const SITE_NAME = `${RESUME.owner.name} | ${RESUME.owner.title}`;
export const SITE_DESCRIPTION =
  "Premium engineering portfolio focused on scalable cloud-native systems, platform leadership, and AI-powered delivery.";
export const GITHUB_USERNAME = "manish74404";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;
export const CONTACT_FORM_ACTION = "mailto:manish74404@gmail.com";
export const HERO_TERMINAL_SNIPPET = `const platform = {
  stack: ["TypeScript", "Node.js", "GCP", "Docker"],
  focus: "cloud-native systems",
  scale: "millions of users",
  leadership: true,
};`;
export const CURRENT_YEAR = new Date().getFullYear();
export const SECTION_CONTENT = {
  aboutHeading:
    "Technical leadership grounded in delivery, architecture, and operational rigor.",
  experienceHeading:
    "A career built around systems thinking, platform execution, and team leadership.",
  skillsHeading:
    "Stack depth across frontend, backend, cloud, delivery, and applied AI.",
  projectsHeading:
    "Selected work that reflects product scale, architecture care, and engineering polish.",
  systemDesignHeading:
    "Engineering credibility expressed through tradeoffs, constraints, and operating detail.",
  githubHeading:
    "Public activity embedded with restraint to support the narrative, not dominate it.",
  blogHeading:
    "Editorial placeholders sized for future writing on architecture, leadership, and applied AI.",
  blogCopy:
    "CMS-ready section designed to connect to Hashnode or Dev.to later.",
  contactHeading:
    "Let's talk about platform ownership, product scale, or AI-enabled systems.",
} as const;
