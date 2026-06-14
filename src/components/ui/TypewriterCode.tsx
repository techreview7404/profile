"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface TypewriterCodeProps {
  code: string | string[];
  className?: string;
  showCursor?: boolean;
}

export function TypewriterCode({
  code,
  className,
  showCursor = false,
}: TypewriterCodeProps) {
  const content = Array.isArray(code) ? code.join("\n") : code;
  const reduceMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(reduceMotion ? content : "");

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(content);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayed(content.slice(0, index));
      if (index >= content.length) {
        window.clearInterval(timer);
      }
    }, 16);

    return () => window.clearInterval(timer);
  }, [content, reduceMotion]);

  return (
    <pre className={cn("font-mono text-sm leading-6 text-text-2", className)}>
      <code>
        {displayed}
        {showCursor ? <span className="cursor text-[var(--syn-type)]">|</span> : null}
      </code>
    </pre>
  );
}

function cn(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}
