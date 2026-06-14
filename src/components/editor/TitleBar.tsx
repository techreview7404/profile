export function TitleBar() {
  return (
    <div className="title-bar hidden h-7 items-center justify-between border-b border-[var(--editor-border)] bg-[var(--editor-surface)] px-3 text-[11px] text-text-2 lg:flex">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
      </div>
      <div className="font-mono text-[10px] text-text-1">portfolio — Manish Sharma</div>
      <div className="w-14" />
    </div>
  );
}
