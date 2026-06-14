export function MiniMap() {
  return (
    <aside className="minimap hidden w-[var(--minimap-width)] border-l border-[var(--editor-border)] bg-[var(--editor-sidebar)] px-3 py-6 lg:block">
      <div className="space-y-1.5 opacity-80">
        {Array.from({ length: 36 }, (_, index) => (
          <div
            key={index}
            className="rounded-sm"
            style={{
              height: index % 6 === 0 ? "6px" : "3px",
              background:
                index % 5 === 0
                  ? "var(--syn-keyword)"
                  : index % 4 === 0
                    ? "var(--syn-type)"
                    : index % 3 === 0
                      ? "var(--syn-string)"
                      : "rgba(212,212,212,0.15)",
            }}
          />
        ))}
      </div>
    </aside>
  );
}
