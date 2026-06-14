import type { BlogPostCard, ProjectItem, SystemDesignTab } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    name: "Cloud-Native Growth Platform",
    description: "Multi-tenant product foundation for onboarding, billing, auth, and operational visibility.",
    outcome: "Designed to scale global product lines without sacrificing release velocity.",
    stack: ["Next.js", "Node.js", "GCP", "Redis", "Docker"],
  },
  {
    name: "AI Logo Recognition Portal",
    description: "Recognition workflow for broadcast media analysis with reporting pipelines and reviewer tooling.",
    outcome: "Blended AI processing with pragmatic delivery for enterprise analytics teams.",
    stack: ["Node.js", "Angular", "AWS", "Redis", "OCR"],
  },
  {
    name: "IFE SDK Platform",
    description: "Modular JavaScript SDK patterns for next-generation in-flight entertainment systems.",
    outcome: "Improved maintainability for complex device-side integrations across aircraft programs.",
    stack: ["TypeScript", "SDK Engineering", "Testing", "Modular Architecture"],
  },
];

export const SYSTEM_DESIGN_TABS: SystemDesignTab[] = [
  {
    id: "vonage",
    label: "Vonage",
    lines: [
      "Auth: Firebase FireAuth + JWT refresh rotation",
      "Queue: BullMQ + Redis for async notification jobs",
      "CDN: Cloudflare Workers for edge caching",
      "Observability: Structured logs + health checks",
      "CI/CD: GitHub Actions -> Docker -> GCP Cloud Run",
    ],
  },
  {
    id: "panasonic",
    label: "Panasonic",
    lines: [
      "SDK: Modular JS SDK for Boeing 787 IFE units",
      "Release discipline: PR review gates + coding standards",
      "Offline-first: Service Worker + IndexedDB",
      "Validation: Defensive interfaces for device-side integration boundaries",
    ],
  },
  {
    id: "pegasus",
    label: "Pegasus",
    lines: [
      "Migration: Python services to Node.js + Vue.js without breaking contracts",
      "Performance: Redis caching layer to cut hot-path latency",
      "Data: Backward-compatible migrations with schema version awareness",
      "Delivery: Dockerized environments aligned with GCP deployment pipelines",
    ],
  },
  {
    id: "barc",
    label: "BARC",
    lines: [
      "AI pipeline: OCR + logo recognition for media intelligence workflows",
      "Ops: Structured retry handling for noisy ingestion paths",
      "Review loop: Human verification surfaces for high-confidence corrections",
      "Infra: AWS-backed service architecture with queue-friendly async jobs",
    ],
  },
];

export const BLOG_CARDS: BlogPostCard[] = [
  {
    title: "Scaling Product Teams Without Slowing the Platform",
    summary: "Placeholder post exploring architecture guardrails, ownership boundaries, and shipping discipline.",
    tag: "Leadership",
  },
  {
    title: "What I Optimize First in Cloud-Native Node.js Systems",
    summary: "Placeholder post on observability, queueing, schema contracts, and failure budgeting.",
    tag: "Cloud Architecture",
  },
  {
    title: "Shipping Practical AI Features Into Existing Products",
    summary: "Placeholder post covering LLM tooling, review loops, and avoiding brittle automation.",
    tag: "AI Systems",
  },
];
