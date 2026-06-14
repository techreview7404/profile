interface LineNumbersProps {
  count: number;
}

export function LineNumbers({ count }: LineNumbersProps) {
  return (
    <div className="line-numbers hidden w-[var(--line-num-width)] flex-col border-r border-[var(--editor-border)] bg-[var(--editor-sidebar)] py-4 pr-3 text-right font-mono text-xs leading-7 text-text-3 md:flex">
      {Array.from({ length: count }, (_, index) => (
        <span key={index + 1}>{index + 1}</span>
      ))}
    </div>
  );
}
