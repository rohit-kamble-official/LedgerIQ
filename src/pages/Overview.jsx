import { motion } from 'framer-motion';
import { Activity, DollarSign, ShieldAlert, Flag, TrendingUp, ShieldCheck, Wallet, Banknote, ArrowLeftRight, CreditCard, Send } from 'lucide-react';
import KpiCard from '../components/cards/KpiCard.jsx';
import SectionHeader from '../components/cards/SectionHeader.jsx';
import EmptyState from '../components/cards/EmptyState.jsx';
import Skeleton from '../components/cards/Skeleton.jsx';
import Badge from '../components/cards/Badge.jsx';
import ChartCard from '../components/charts/ChartCard.jsx';
import StepLineChart from '../components/charts/StepLineChart.jsx';
import AmountAreaChart from '../components/charts/AmountAreaChart.jsx';
import { TYPES, TYPE_COLORS } from '../data/types.js';
import { formatNumber, formatCurrency, formatFullCurrency } from '../utils/format.js';
import { TOTAL_SOURCE_ROWS } from '../utils/dataGenerator.js';

const VOLUME_ICON = { CASH_IN: Wallet, CASH_OUT: Banknote, TRANSFER: ArrowLeftRight, DEBIT: CreditCard, PAYMENT: Send };

export default function Overview({ loading, kpis, byStep, recentActivity, totalSourceRows }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-7">
        <KpiCard loading={loading} icon={Activity} tone="primary" label="Total Transactions" value={formatNumber(kpis.total)} sub={`of ${formatNumber(totalSourceRows || TOTAL_SOURCE_ROWS)} in source dataset`} />
        <KpiCard loading={loading} icon={DollarSign} tone="secondary" label="Total Amount" value={formatCurrency(kpis.totalAmount)} />
        <KpiCard loading={loading} icon={ShieldAlert} tone="danger" label="Fraud Transactions" value={formatNumber(kpis.fraudCount)} sub={`${kpis.fraudRate.toFixed(2)}% fraud rate`} />
        <KpiCard loading={loading} icon={Flag} tone="warning" label="Flagged Fraud" value={formatNumber(kpis.flaggedCount)} />
        <KpiCard loading={loading} icon={TrendingUp} tone="success" label="Average Amount" value={formatCurrency(kpis.avgAmount)} />
        <KpiCard loading={loading} icon={ShieldCheck} tone="primary" label="Fraud Rate" value={`${kpis.fraudRate.toFixed(2)}%`} />
      </div>

      <SectionHeader eyebrow="By type" title="Volume breakdown" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8">
        {TYPES.map((t) => {
          const Icon = VOLUME_ICON[t];
          return <KpiCard key={t} loading={loading} icon={Icon} tone="type" label={t.replace('_', ' ')} value={formatCurrency(kpis.byType[t]?.amount)} sub={`${formatNumber(kpis.byType[t]?.count)} txns`} />;
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <ChartCard title="Transactions over time" subtitle="Volume of transactions per step">
          {loading ? <Skeleton className="w-full h-full" /> : byStep.length ? <StepLineChart data={byStep} /> : <EmptyState />}
        </ChartCard>
        <ChartCard title="Transaction amount trend" subtitle="Total value moved per step">
          {loading ? <Skeleton className="w-full h-full" /> : byStep.length ? <AmountAreaChart data={byStep} /> : <EmptyState />}
        </ChartCard>
      </div>

      <SectionHeader eyebrow="Live feed" title="Recent activity" />
      <div className="flex flex-col gap-2">
        {loading ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="w-full h-12" />) :
          recentActivity.length ? recentActivity.map((r) => (
            <div key={r.id} className="flex items-center gap-2.5 bg-surface border border-app rounded-xl px-3.5 py-2.5">
              <span className="type-pill" style={{ '--pill-color': TYPE_COLORS[r.type] }}>{r.type}</span>
              <span className="text-body text-xs">Step {r.step}</span>
              <span className="font-mono text-heading font-semibold text-sm ml-auto">{formatFullCurrency(r.amount)}</span>
              {r.isFraud ? <Badge tone="danger">Fraud</Badge> : <Badge tone="success">Clean</Badge>}
            </div>
          )) : <EmptyState />}
      </div>
    </motion.div>
  );
}
