import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Skeleton from './Skeleton.jsx';

const TONE_CLASSES = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  type: 'bg-secondary/10 text-secondary',
};

export default function KpiCard({ icon: Icon, label, value, delta, tone = 'primary', sub, loading }) {
  if (loading) {
    return (
      <div className="bg-surface border border-app rounded-2xl p-4 shadow-card">
        <Skeleton className="w-9 h-9 rounded-xl mb-3" />
        <Skeleton className="w-20 h-3 rounded mb-2" />
        <Skeleton className="w-28 h-6 rounded" />
      </div>
    );
  }
  const positive = delta >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="bg-surface border border-app rounded-2xl p-4 shadow-card hover:shadow-cardHover"
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 ${TONE_CLASSES[tone] || TONE_CLASSES.primary}`}>
        <Icon size={18} />
      </div>
      <p className="text-xs font-semibold text-muted mb-1 capitalize">{label}</p>
      <div className="flex items-baseline gap-2 flex-wrap">
        <span className="text-xl font-extrabold tracking-tight text-heading">{value}</span>
        {delta !== undefined && (
          <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-1.5 py-0.5 rounded-md ${positive ? 'text-success bg-success/10' : 'text-danger bg-danger/10'}`}>
            {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      {sub && <p className="text-[11px] text-muted mt-1">{sub}</p>}
    </motion.div>
  );
}
