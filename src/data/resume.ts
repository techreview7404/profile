import type { ResumeData } from "@/types";

export const RESUME: ResumeData = {
  owner: {
    name: "Manish Sharma",
    title: "Senior Full Stack Engineer",
    subtitle: "Tech Lead · Cloud Architect · AI Systems",
    tagline: "Building Scalable Cloud-Native Systems for Millions of Users",
    bio: "Full-stack engineer with 10+ years designing enterprise applications, distributed systems, cloud infrastructure, and AI-powered products. Led cross-functional teams across fintech, avionics, SaaS, and telecom. Comfortable owning architecture from schema design to CI/CD to prod observability.",
    availability: true,
    location: "India",
    languages: ["English", "Hindi"],
    avatar: "/avatar.jpg",
    resume: "/resume.pdf",
    socials: {
      linkedin: {
        label: "LinkedIn",
        href: "https://linkedin.com/in/manish74404",
      },
      github: {
        label: "GitHub",
        href: "https://github.com/manish74404",
      },
      email: {
        label: "Email",
        href: "mailto:manish74404@gmail.com",
      },
    },
    stats: [
      { label: "Years Experience", value: "10+" },
      { label: "Companies", value: "8" },
      { label: "Projects Shipped", value: "50+" },
      { label: "Cloud Platforms", value: "5" },
    ],
    heroTags: ["10+ yrs", "Node.js", "Cloud", "AI"],
  },
  experience: [
    {
      company: "Quess Corp (Vonage Business Communication)",
      role: "Full Stack Engineer",
      period: "July 2025 – Present",
      location: "Bengaluru, India",
      highlights: [
        "Full-stack features across Messaging, Voice, Verify, and AI product lines",
        "Scalable onboarding, auth, payments, and internal debugging flows",
        "Reliability uplift via clean architecture, CI/CD, and automated testing",
        "Cross-team architecture decisions on a large JavaScript monorepo",
      ],
      stack: ["Node.js", "TypeScript", "JavaScript", "Vue"],
    },
    {
      company: "Panasonic Avionics India",
      role: "Full Stack JS SDK Engineer Lead",
      period: "Nov 2024 – Feb 2025",
      location: "Pune, India",
      highlights: [
        "Next-gen IFE system for Boeing, Airbus, and Bombardier aircraft",
        "Stakeholder requirements gathering, sprint planning, team mentoring",
        "Enforced coding standards; reviewed all PRs before merge",
      ],
      stack: ["JavaScript", "TypeScript", "SDK Engineering"],
    },
    {
      company: "Pegasus Infocorp – Focus (Australia)",
      role: "Full Stack Engineer Lead (Consultant)",
      period: "Aug 2023 – Aug 2024",
      location: "Mumbai, India",
      highlights: [
        "Led Python → Node.js + Vue.js full platform migration",
        "Stack: Fastify, GCP, Firebase, Firestore, FireAuth, Docker",
        "Client communication, task allocation, code review for 6-person team",
      ],
      stack: ["Node.js", "Vue.js", "Fastify", "GCP", "Firebase", "Docker"],
    },
    {
      company: "Pegasus Infocorp – Focus (Australia)",
      role: "Full Stack Engineer Lead (Promoted)",
      period: "May – Dec 2022",
      location: "Mumbai, India",
      highlights: [
        "Promoted mid-project; continued Python → Node.js migration",
        "Added Redis caching layer; reduced API latency by ~40%",
        "DB schema design, backward-compatible migrations",
      ],
      stack: ["Node.js", "Vue.js", "Redis", "Fastify", "TypeScript", "Docker"],
    },
    {
      company: "Pegasus Infocorp – BTS Strategy (USA)",
      role: "Senior Software Engineer",
      period: "Mar 2020 – May 2022",
      location: "Mumbai, India",
      highlights: [
        "Assessment portals for Microsoft, Coca-Cola, Dropbox, Salesforce, Siemens, JP Morgan, Bank of Cyprus",
        "TDD with Karma-Jasmine; Puppeteer E2E automation",
      ],
      stack: ["Node.js", "Angular", "Redis", "Express", "AWS", "Docker", "TDD"],
    },
    {
      company: "Accio (India)",
      role: "Software Engineer",
      period: "Nov 2018 – Feb 2020",
      location: "Mumbai, India",
      highlights: [
        "Led AI logo recognition portal for BARC India",
        "Mentored junior and mid-level developers",
      ],
      stack: ["Node.js", "Angular", "Redis", "Express", "AWS"],
    },
    {
      company: "JP Morgan Chase (USA)",
      role: "Software Engineer (Contract)",
      period: "May 2017 – Feb 2018",
      location: "Mumbai, India",
      highlights: [
        "Call support portal migration for JP Morgan Chase",
        "QA, maintenance, onboarding new team members",
      ],
      stack: [],
    },
    {
      company: "Freelance",
      role: "Full Stack Developer",
      period: "Mar 2015 – Nov 2018",
      location: "Remote",
      highlights: [
        "Overseas clients: WordPress, payment integration, Cloudflare CDN, SEO",
      ],
      stack: ["Node.js", "Angular", "Redis", "MySQL", "Express", "AWS"],
    },
  ],
  education: [
    {
      degree: "Post Graduation Diploma in Project Management in Information Technology",
      institution: "Canadore College",
      location: "Mississauga, Canada",
      period: "Jan 2023 – Aug 2023",
    },
    {
      degree: "Bachelor of Science in Information Technology",
      institution: "Mumbai University",
      location: "Mumbai, India",
      period: "Jun 2012 – Mar 2015",
    },
  ],
  awards: [
    {
      title: "Gold Award",
      description: "1st prize, web development, inter-college competition, Mumbai",
      year: "2014",
    },
    {
      title: "Certificate",
      description: "Web Designing Course, Proficiency Professional",
      year: "2008",
    },
  ],
};
