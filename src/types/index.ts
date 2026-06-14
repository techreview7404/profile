// src/types/index.ts

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Award {
  title: string;
  description: string;
  year: string;
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  link?: string;
}

export interface Social {
  label: string;
  url: string;
}

export interface Stat {
  label: string;
  value: string;
}
