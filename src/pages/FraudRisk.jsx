import { motion } from 'framer-motion';
import { ShieldAlert, DollarSign, TrendingUp, Flag, AlertTriangle } from 'lucide-react';
import KpiCard from '../components/cards/KpiCard.jsx';
import SectionHeader from '../components/cards/SectionHeader.jsx';
import EmptyState from '../components/cards/EmptyState.jsx';
import Skeleton from '../components/cards/Skeleton.jsx';
import Badge from '../components/cards/Badge.jsx';
import ChartCard from '../components/charts/ChartCard.jsx';
import FraudTrendChart from '../components/charts/FraudTrendChart.jsx';
import { TYPE_COLORS } from '../data/types.js';
import { formatNumber, formatCurrency, formatFullCurrency } from '../utils/format.js';

const RISK_TONE_BAR = { danger: 'bg-danger', warning: 'bg-warning', success: 'bg-success' };
const RISK_TONE_TEXT = { danger: 'text-danger', warning: 'text-warning', success: 'text-success' };

export default function FraudRisk({ loading, kpis, byStep, suspiciousTypes, topFraud, riskScore, riskTone }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-8">
        <KpiCard loading={loading} icon={ShieldAlert} tone="danger" label="Fraud Count" value={formatNumber(kpis.fraudCount)} />
        <KpiCard loading={loading} icon={DollarSign} tone="danger" label="Fraud Amount" value={formatCurrency(kpis.fraudAmount)} />
        <KpiCard loading={loading} icon={TrendingUp} tone="warning" label="Fraud Rate" value={`${kpis.fraudRate.toFixed(2)}%`} />
        <KpiCard loading={loading} icon={Flag} tone="warning" label="Flagged Fraud" value={formatNumber(kpis.flaggedCount)} />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="bg-surface border border-app rounded-2xl p-4 sm:p-5 shadow-card">
          <SectionHeader title="Fraud risk score" />
          <div className="h-3 rounded-full bg-subtle overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-500 ${RISK_TONE_BAR[riskTone]}`} style={{ width: `${riskScore}%` }} />
          </div>
          <div className="flex items-baseline justify-between mt-2.5">
            <span className={`text-3xl font-extrabold ${RISK_TONE_TEXT[riskTone]}`}>{riskScore}<span className="text-sm text-muted font-normal">/100</span></span>
            <Badge tone={riskTone}>{riskTone === 'danger' ? 'High risk' : riskTone === 'warning' ? 'Elevated' : 'Stable'}</Badge>
          </div>
          <p className="text-body text-xs mt-3 leading-relaxed">
            Composite of fraud rate, high-value fraudulent transfers, and the proportion of fraud
            cases caught by the flagging rule within the current filter scope.
          </p>
        </div>
        <ChartCard title="Fraud trend" subtitle="Fraud cases detected per step">
          {loading ? <Skeleton className="w-full h-full" /> : <FraudTrendChart data={byStep} />}
        </ChartCard>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-surface border border-app rounded-2xl p-4 sm:p-5 shadow-card">
          <SectionHeader title="Suspicious transaction types" />
          <div className="flex flex-col gap-3">
            {suspiciousTypes.length ? suspiciousTypes.map((t) => (
              <div key={t.type} className="flex items-center gap-2.5">
                <span className="type-pill" style={{ '--pill-color': TYPE_COLORS[t.type] }}>{t.type}</span>
                <div className="flex-1 h-2 rounded-full bg-subtle overflow-hidden">
                  <div className="h-full bg-danger rounded-full" style={{ width: `${(t.fraud / (suspiciousTypes[0].fraud || 1)) * 100}%` }} />
                </div>
                <span className="font-mono text-heading text-sm font-semibold">{formatNumber(t.fraud)}</span>
              </div>
            )) : <EmptyState label="No fraud in current filter" hint="Widen filters to see suspicious activity." />}
          </div>
        </div>

        <div className="bg-surface border border-app rounded-2xl p-4 sm:p-5 shadow-card">
          <SectionHeader title="High-value fraudulent transfers" />
          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
            {topFraud.length ? topFraud.map((r) => (
              <div key={r.id} className="flex items-center gap-2.5 bg-subtle rounded-lg px-3 py-2">
                <AlertTriangle size={14} className="text-danger shrink-0" />
                <span className="text-body text-xs">Step {r.step}</span>
                <span className="font-mono text-muted text-xs truncate">{r.nameOrig} → {r.nameDest}</span>
                <span className="font-mono text-heading font-semibold text-sm ml-auto">{formatFullCurrency(r.amount)}</span>
              </div>
            )) : <EmptyState label="No high-value fraud found" />}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
