import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface AwardItem {
  title: string;
  description: string;
  year?: string;
}

export interface ResumeOwner {
  name: string;
  title: string;
  subtitle: string;
  tagline: string;
  bio: string;
  availability: boolean;
  location: string;
  languages: string[];
  avatar: string;
  resume: string;
  socials: Record<"linkedin" | "github" | "email", SocialLink>;
  stats: Stat[];
  heroTags: string[];
}

export interface ResumeData {
  owner: ResumeOwner;
  experience: ExperienceItem[];
  education: EducationItem[];
  awards: AwardItem[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: string[];
  accentClassName: string;
  featured?: boolean;
}

export interface ProjectItem {
  name: string;
  description: string;
  outcome: string;
  stack: string[];
  href?: string;
}

export interface SystemDesignTab {
  id: string;
  label: string;
  lines: string[];
}

export interface BlogPostCard {
  title: string;
  summary: string;
  tag: string;
}

export interface EditorTabItem {
  id: string;
  label: string;
  filename: string;
  href: `#${string}`;
  color: string;
}
