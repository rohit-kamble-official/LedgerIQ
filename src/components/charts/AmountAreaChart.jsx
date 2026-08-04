import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { formatCompact, formatCurrency } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function AmountAreaChart({ data }) {
  return (
    <ResponsiveContainer>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="amtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="step" tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickLine={false} axisLine={false} tickFormatter={formatCompact} />
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v) => formatCurrency(v)} labelFormatter={(l) => `Step ${l}`} />
        <Area type="monotone" dataKey="amount" stroke="#7C3AED" strokeWidth={2} fill="url(#amtGrad)" name="Volume" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
