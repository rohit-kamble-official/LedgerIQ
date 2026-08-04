import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { formatCompact, formatNumber } from '../../utils/format.js';
import { TYPE_COLORS } from '../../data/types.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function TypeBarChart({ data }) {
  return (
    <ResponsiveContainer>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="type" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatNumber(v)} />
        <Bar dataKey="count" radius={[8, 8, 0, 0]}>
          {data.map((d) => <Cell key={d.type} fill={TYPE_COLORS[d.type]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
