interface BreadcrumbProps {
  items: string[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="font-mono text-[11px] text-[var(--syn-type)]">
      {items.join(" > ")}
    </div>
  );
}
