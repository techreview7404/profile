// src/components/ui/StatCounter.tsx
import { useEffect, useRef, useState } from "react";

export function StatCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    let start = 0;
    const end = value;
    const increment = end / (duration * 60);
    function update() {
      start += increment;
      if (start < end) {
        setCount(Math.round(start));
        ref.current = setTimeout(update, 1000 / 60);
      } else {
        setCount(end);
      }
    }
    update();
    return () => ref.current && clearTimeout(ref.current);
  }, [value, duration]);
  return <span>{count}</span>;
}
