import {
  Blocks,
  Bot,
  Braces,
  Cloud,
  Database,
  Gauge,
  Globe,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";

import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "core-languages",
    title: "Core Languages",
    icon: Braces,
    accentClassName: "from-cyan-400/20 to-blue-500/10",
    featured: true,
    skills: ["TypeScript", "JavaScript", "Node.js", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: MonitorSmartphone,
    accentClassName: "from-violet-400/20 to-cyan-400/10",
    skills: ["Vue 3", "Angular", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Blocks,
    accentClassName: "from-cyan-400/20 to-transparent",
    skills: ["Fastify", "Express", "REST APIs", "Microservices"],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infra",
    icon: Cloud,
    accentClassName: "from-blue-500/20 to-violet-400/10",
    skills: ["GCP", "AWS", "Docker", "CI/CD", "Kubernetes"],
  },
  {
    id: "data-cache",
    title: "Data & Cache",
    icon: Database,
    accentClassName: "from-cyan-500/20 to-transparent",
    skills: ["MongoDB", "Firestore", "Redis", "MySQL"],
  },
  {
    id: "edge-cdn",
    title: "Edge & CDN",
    icon: Globe,
    accentClassName: "from-violet-500/20 to-transparent",
    skills: ["Cloudflare CDN", "Service Workers", "Cloudflare Tunnel"],
  },
  {
    id: "tooling",
    title: "Tooling",
    icon: Wrench,
    accentClassName: "from-cyan-400/20 to-transparent",
    skills: ["Git", "Postman", "Puppeteer", "Firebase", "Docker"],
  },
  {
    id: "engineering-practice",
    title: "Engineering Practice",
    icon: Gauge,
    accentClassName: "from-violet-500/20 to-cyan-400/10",
    skills: ["TDD", "Clean Architecture", "Code Review", "Distributed Systems"],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    icon: Bot,
    accentClassName: "from-cyan-500/20 to-violet-500/10",
    skills: ["AI App Integration", "LLM Tooling", "OCR Pipelines", "Logo Recognition AI"],
  },
];

export const TECH_MARQUEE: string[] = [
  "TypeScript",
  "Node.js",
  "Vue.js",
  "Angular",
  "GCP",
  "AWS",
  "Docker",
  "Redis",
  "MongoDB",
  "Fastify",
  "Cloudflare",
  "Python",
  "CI/CD",
  "Microservices",
  "Firestore",
  "Firebase",
];
