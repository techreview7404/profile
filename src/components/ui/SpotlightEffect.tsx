// src/components/ui/SpotlightEffect.tsx
export function SpotlightEffect() {
  return <div className="fixed inset-0 pointer-events-none z-0" style={{ background: "radial-gradient(circle at 50% 50%, var(--accent) 0%, transparent 70%)", opacity: 0.12 }} />;
}
