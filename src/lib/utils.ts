import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { BASE_PATH } from "@/lib/constants";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function parseStatValue(value: string): number {
  const numeric = Number.parseInt(value.replace(/\D/g, ""), 10);
  return Number.isNaN(numeric) ? 0 : numeric;
}

export function isExternalHref(href: string): boolean {
  return href.startsWith("http") || href.startsWith("mailto:");
}

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}
