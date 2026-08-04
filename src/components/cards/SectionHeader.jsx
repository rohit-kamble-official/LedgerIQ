export default function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-4 flex-wrap gap-3">
      <div>
        {eyebrow && <p className="text-[11px] font-bold uppercase tracking-wide text-muted mb-0.5">{eyebrow}</p>}
        <h2 className="text-lg font-extrabold tracking-tight text-heading">{title}</h2>
      </div>
      {action}
    </div>
  );
}
