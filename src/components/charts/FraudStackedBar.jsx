import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { formatCompact, formatNumber } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function FraudStackedBar({ data }) {
  return (
    <ResponsiveContainer>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="type" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatNumber(v)} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="clean" stackId="a" fill="#16A34A" name="Legitimate" />
        <Bar dataKey="fraud" stackId="a" fill="#DC2626" name="Fraud" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
