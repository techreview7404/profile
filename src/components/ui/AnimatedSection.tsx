"use client";

import type { ReactNode } from "react";

import { motion, useInView, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRef } from "react";

import { fadeUp } from "@/lib/motion";

interface AnimatedSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  variants?: Variants;
}

export function AnimatedSection({
  id,
  className,
  children,
  variants = fadeUp,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      variants={variants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? undefined : inView ? "visible" : "hidden"}
    >
      {children}
    </motion.section>
  );
}
