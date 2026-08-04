import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { formatCompact, formatCurrency } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function BalanceTrendChart({ data }) {
  return (
    <ResponsiveContainer>
      <ComposedChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="step" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatCurrency(v)} labelFormatter={(l) => `Step ${l}`} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="avgOld" stroke="#94A3B8" strokeWidth={2} dot={false} name="Avg Opening Balance" />
        <Line type="monotone" dataKey="avgNew" stroke="#2563EB" strokeWidth={2} dot={false} name="Avg Closing Balance" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
