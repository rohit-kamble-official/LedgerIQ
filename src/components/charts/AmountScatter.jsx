import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { formatCompact, formatCurrency } from '../../utils/format.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function AmountScatter({ data }) {
  const clean = data.filter((d) => !d.isFraud);
  const fraud = data.filter((d) => d.isFraud);
  return (
    <ResponsiveContainer>
      <ScatterChart margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis type="number" dataKey="oldbalanceOrg" name="Origin Balance" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} tickFormatter={formatCompact} tickLine={false} axisLine={{ stroke: 'var(--border)' }} />
        <YAxis type="number" dataKey="amount" name="Amount" tick={{ fontSize: 10, fill: 'var(--text-tertiary)' }} tickFormatter={formatCompact} tickLine={false} axisLine={false} />
        <Tooltip contentStyle={chartTooltipStyle} cursor={{ strokeDasharray: '3 3' }} formatter={(v) => formatCurrency(v)} />
        <Scatter data={clean} fill="#94A3B8" fillOpacity={0.5} name="Legitimate" />
        <Scatter data={fraud} fill="#DC2626" name="Fraud" shape="cross" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
