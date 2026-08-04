import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { formatCompact, formatNumber } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function FraudTrendChart({ data }) {
  return (
    <ResponsiveContainer>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="fraudGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DC2626" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#DC2626" stopOpacity={0.03} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="step" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatNumber(v)} labelFormatter={(l) => `Step ${l}`} />
        <Area type="monotone" dataKey="fraudCount" stroke="#DC2626" strokeWidth={2} fill="url(#fraudGrad)" name="Fraud Cases" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
