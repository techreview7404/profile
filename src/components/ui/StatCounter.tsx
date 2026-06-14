"use client";

import { useEffect, useMemo, useState } from "react";

import { parseStatValue } from "@/lib/utils";

interface StatCounterProps {
  value: string;
}

export function StatCounter({ value }: StatCounterProps) {
  const target = useMemo(() => parseStatValue(value), [value]);
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (target === 0) {
      return;
    }

    let frame = 0;
    const totalFrames = 36;
    const start = 0;

    const tick = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + (target - start) * eased);
      setCount(next);

      if (frame < totalFrames) {
        window.requestAnimationFrame(tick);
      }
    };

    const raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}
