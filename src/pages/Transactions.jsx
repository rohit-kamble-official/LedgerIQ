import { motion } from 'framer-motion';
import { SlidersHorizontal, Download } from 'lucide-react';
import Skeleton from '../components/cards/Skeleton.jsx';
import TransactionsTable from '../components/table/TransactionsTable.jsx';
import { formatNumber } from '../utils/format.js';

export default function Transactions({ loading, rows, sortConfig, onSort, onExport, setFiltersOpen }) {
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted mb-0.5">Explorer</p>
          <h2 className="text-lg font-extrabold tracking-tight text-heading">{formatNumber(rows.length)} transactions</h2>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={() => setFiltersOpen((v) => !v)}>
            <SlidersHorizontal size={14} /> Filters
          </button>
          <button className="btn-primary" onClick={onExport}>
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>
      {loading ? <Skeleton className="w-full" style={{ height: 460 }} /> : (
        <TransactionsTable rows={rows} sortConfig={sortConfig} onSort={onSort} />
      )}
      <p className="text-muted text-xs mt-3">
        Rendering is virtualized with react-window — only visible rows are mounted, regardless of dataset size.
      </p>
    </motion.div>
  );
}
