import { PANEL_ITEMS } from "@/lib/constants";

export function PanelArea() {
  return (
    <div className="panel-area hidden border-t border-[var(--editor-border)] bg-[var(--editor-sidebar)] lg:block">
      <div className="flex h-[120px] flex-col">
        <div className="flex h-8 items-center gap-4 border-b border-[var(--editor-border)] px-4 font-mono text-[11px] text-text-2">
          <span className="text-text-1">TERMINAL</span>
          <span>PROBLEMS</span>
        </div>
        <div className="flex flex-1 items-start gap-4 px-4 py-3 font-mono text-xs text-text-2">
          {PANEL_ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
