export default function ChartCard({ title, subtitle, children, height = 260, className = '' }) {
  return (
    <div className={`bg-surface border border-app rounded-2xl p-4 sm:p-5 shadow-card ${className}`}>
      <div className="mb-3">
        <h3 className="text-sm font-bold text-heading">{title}</h3>
        {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
      </div>
      <div style={{ width: '100%', height }}>{children}</div>
    </div>
  );
}

export const chartTooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 10,
  fontSize: 12,
  color: 'var(--text-primary)',
  boxShadow: '0 8px 24px rgba(15,23,42,0.12)',
};
