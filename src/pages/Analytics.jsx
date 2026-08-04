import { motion } from 'framer-motion';
import ChartCard from '../components/charts/ChartCard.jsx';
import Skeleton from '../components/cards/Skeleton.jsx';
import TypeBarChart from '../components/charts/TypeBarChart.jsx';
import DistributionDonut from '../components/charts/DistributionDonut.jsx';
import FraudStackedBar from '../components/charts/FraudStackedBar.jsx';
import AmountHistogram from '../components/charts/AmountHistogram.jsx';
import BalanceTrendChart from '../components/charts/BalanceTrendChart.jsx';
import AmountScatter from '../components/charts/AmountScatter.jsx';
import FraudHeatmap from '../components/charts/FraudHeatmap.jsx';

export default function Analytics({ loading, byTypeArr, fraudByType, histogram, balanceTrend, scatterSample, heatmapData, heatmapBuckets }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
      className="grid md:grid-cols-2 gap-4">
      <ChartCard title="Transactions by type" subtitle="Count per transaction category">
        {loading ? <Skeleton className="w-full h-full" /> : <TypeBarChart data={byTypeArr} />}
      </ChartCard>
      <ChartCard title="Transaction distribution" subtitle="Share of volume by type">
        {loading ? <Skeleton className="w-full h-full" /> : <DistributionDonut data={byTypeArr} />}
      </ChartCard>
      <ChartCard title="Fraud vs legitimate" subtitle="Stacked comparison per type">
        {loading ? <Skeleton className="w-full h-full" /> : <FraudStackedBar data={fraudByType} />}
      </ChartCard>
      <ChartCard title="Amount histogram" subtitle="Distribution of transaction sizes">
        {loading ? <Skeleton className="w-full h-full" /> : <AmountHistogram data={histogram} />}
      </ChartCard>
      <ChartCard title="Balance trend" subtitle="Average origin balance before / after" className="md:col-span-2">
        {loading ? <Skeleton className="w-full h-full" /> : <BalanceTrendChart data={balanceTrend} />}
      </ChartCard>
      <ChartCard title="Amount vs origin balance" subtitle="Scatter, fraud highlighted" className="md:col-span-2">
        {loading ? <Skeleton className="w-full h-full" /> : <AmountScatter data={scatterSample} />}
      </ChartCard>
      <ChartCard title="Fraud density heatmap" subtitle="Fraud rate (%) by step window and type" className="md:col-span-2" height={240}>
        {loading ? <Skeleton className="w-full h-full" /> : <FraudHeatmap data={heatmapData} buckets={heatmapBuckets} />}
      </ChartCard>
    </motion.div>
  );
}
