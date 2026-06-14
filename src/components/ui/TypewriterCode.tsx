// src/components/ui/TypewriterCode.tsx
import { useEffect, useState } from "react";

export function TypewriterCode({ code }: { code: string }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + code[i]);
      i++;
      if (i >= code.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [code]);
  return <pre className="font-mono text-sm bg-[var(--bg-surface)] p-4 rounded-lg border border-[var(--border)] shadow-inner whitespace-pre-wrap">{displayed}</pre>;
}
