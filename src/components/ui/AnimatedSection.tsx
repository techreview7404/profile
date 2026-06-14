// src/components/ui/AnimatedSection.tsx
import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { staggerContainer, fadeUp } from "../../lib/motion";

export function AnimatedSection({ className, delay = 0, variant = staggerContainer, children }: { className?: string; delay?: number; variant?: any; children: ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.section
      ref={ref}
      className={className}
      variants={variant}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
    >
      {children}
    </motion.section>
  );
}
