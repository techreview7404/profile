import { Breadcrumb } from "@/components/editor/Breadcrumb";

interface SectionHeaderProps {
  filename: string;
  sectionName: string;
  heading: string;
  copy?: string;
}

export function SectionHeader({
  filename,
  sectionName,
  heading,
  copy,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 space-y-3 md:mb-12">
      <div className="space-y-1 font-mono text-[13px] text-[var(--syn-comment)]">
        <p>/* ─────────────────────────── */</p>
        <Breadcrumb items={[filename, sectionName]} />
        <p>/* ─────────────────────────── */</p>
      </div>
      <h2 className="section-heading">{heading}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}
