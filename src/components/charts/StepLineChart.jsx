import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { formatCompact, formatNumber } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function StepLineChart({ data }) {
  return (
    <ResponsiveContainer>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="step" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatNumber(v)} labelFormatter={(l) => `Step ${l}`} />
        <Line type="monotone" dataKey="count" stroke="#2563EB" strokeWidth={2.5} dot={false} name="Transactions" />
      </LineChart>
    </ResponsiveContainer>
  );
}
