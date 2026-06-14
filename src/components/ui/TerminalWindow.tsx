// src/components/ui/TerminalWindow.tsx
export function TerminalWindow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-lg shadow-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-3 h-3 bg-red-500 rounded-full" />
        <span className="w-3 h-3 bg-yellow-400 rounded-full" />
        <span className="w-3 h-3 bg-green-500 rounded-full" />
        <span className="ml-4 font-mono text-xs text-[var(--text-2)]">{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}
