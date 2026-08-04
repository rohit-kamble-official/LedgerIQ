import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { formatNumber } from '../../utils/format.js';
import { TYPE_COLORS } from '../../data/types.js';
import { chartTooltipStyle } from './ChartCard.jsx';

export default function DistributionDonut({ data }) {
  return (
    <ResponsiveContainer>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey="type" innerRadius="60%" outerRadius="88%" paddingAngle={3}>
          {data.map((d) => <Cell key={d.type} fill={TYPE_COLORS[d.type]} stroke="none" />)}
        </Pie>
        <Tooltip contentStyle={chartTooltipStyle} formatter={(v, n) => [formatNumber(v), n]} />
        <Legend wrapperStyle={{ fontSize: 11 }} layout="vertical" verticalAlign="middle" align="right" />
      </PieChart>
    </ResponsiveContainer>
  );
}
