import { RESUME } from "@/data/resume";
import type { EditorTabItem } from "@/types";

export const SITE_NAME = `${RESUME.owner.name} | ${RESUME.owner.title}`;
export const SITE_DESCRIPTION =
  "Premium engineering portfolio focused on scalable cloud-native systems, platform leadership, and AI-powered delivery.";
export const GITHUB_USERNAME = "manish74404";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const NAV_LINKS = [
  { label: "Hero", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "System", href: "#system-design" },
  { label: "GitHub", href: "#github" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;
export const EDITOR_TABS: EditorTabItem[] = [
  {
    id: "hero",
    label: "Hero",
    filename: "hero.tsx",
    href: "#hero",
    color: "var(--file-react)",
  },
  {
    id: "about",
    label: "About",
    filename: "about.ts",
    href: "#about",
    color: "var(--file-ts)",
  },
  {
    id: "experience",
    label: "Experience",
    filename: "experience.ts",
    href: "#experience",
    color: "var(--file-ts)",
  },
  {
    id: "skills",
    label: "Skills",
    filename: "skills.ts",
    href: "#skills",
    color: "var(--file-ts)",
  },
  {
    id: "projects",
    label: "Projects",
    filename: "projects.json",
    href: "#projects",
    color: "var(--file-json)",
  },
  {
    id: "system-design",
    label: "System",
    filename: "system.ts",
    href: "#system-design",
    color: "var(--file-ts)",
  },
  {
    id: "github",
    label: "GitHub",
    filename: "github.ts",
    href: "#github",
    color: "var(--file-github)",
  },
  {
    id: "blog",
    label: "Blog",
    filename: "blog.mdx",
    href: "#blog",
    color: "var(--file-mdx)",
  },
  {
    id: "contact",
    label: "Contact",
    filename: "contact.tsx",
    href: "#contact",
    color: "var(--file-react)",
  },
] as const;
export const CONTACT_FORM_ACTION = "mailto:manish74404@gmail.com";
export const HERO_CODE_LINES = [
  "// Senior Full Stack Engineer",
  "const manish = {",
  '  role: "Tech Lead",',
  '  headline: "Building Scalable Cloud-Native Systems",',
  '  experience: "10+ years",',
  "  cloud: [\"GCP\", \"AWS\", \"Docker\"],",
  "  aiSystems: true,",
  "  available: true,",
  "};",
] as const;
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
export const STATUS_ITEMS = {
  branch: "main",
  language: "TypeScript",
  encoding: "UTF-8",
  framework: "Next.js 14",
  location: "India",
} as const;
export const PANEL_ITEMS = [
  "$ next dev",
  "✓ 0 errors",
  "Lighthouse: 98",
] as const;
