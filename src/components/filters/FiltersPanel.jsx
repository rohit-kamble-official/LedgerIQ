import { RefreshCw, Search } from 'lucide-react';
import { TYPES, TYPE_COLORS } from '../../data/types.js';
import { formatCurrency } from '../../utils/format.js';

export default function FiltersPanel({ filters, setFilters, onReset, maxAmount }) {
  const toggleType = (t) => {
    setFilters((f) => {
      const next = new Set(f.types);
      next.has(t) ? next.delete(t) : next.add(t);
      return { ...f, types: next };
    });
  };

  return (
    <div className="bg-surface border border-app rounded-2xl p-4 flex flex-col gap-4 sticky top-[84px]">
      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Step range ({filters.stepRange[0]}–{filters.stepRange[1]})</label>
        <div className="flex gap-2">
          <input type="range" min={1} max={180} value={filters.stepRange[0]} className="w-full accent-primary"
            onChange={(e) => setFilters((f) => ({ ...f, stepRange: [Math.min(+e.target.value, f.stepRange[1]), f.stepRange[1]] }))} />
          <input type="range" min={1} max={180} value={filters.stepRange[1]} className="w-full accent-primary"
            onChange={(e) => setFilters((f) => ({ ...f, stepRange: [f.stepRange[0], Math.max(+e.target.value, f.stepRange[0])] }))} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Transaction type</label>
        <div className="flex flex-wrap gap-1.5">
          {TYPES.map((t) => {
            const active = filters.types.has(t);
            return (
              <button key={t} onClick={() => toggleType(t)}
                className="text-[11px] font-bold px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: active ? TYPE_COLORS[t] : 'var(--border)',
                  color: active ? TYPE_COLORS[t] : 'var(--text-tertiary)',
                  background: active ? `${TYPE_COLORS[t]}1F` : 'transparent',
                }}>
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Fraud status</label>
        <div className="flex bg-subtle rounded-lg p-[3px] gap-0.5">
          {['all', 'fraud', 'nonfraud'].map((v) => (
            <button key={v} onClick={() => setFilters((f) => ({ ...f, fraudStatus: v }))}
              className={`flex-1 text-[11px] font-semibold py-1.5 rounded-md ${filters.fraudStatus === v ? 'bg-surface text-heading shadow-card' : 'text-body'}`}>
              {v === 'all' ? 'All' : v === 'fraud' ? 'Fraud only' : 'Non-fraud'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Flagged status</label>
        <div className="flex bg-subtle rounded-lg p-[3px] gap-0.5">
          {['all', 'flagged', 'notflagged'].map((v) => (
            <button key={v} onClick={() => setFilters((f) => ({ ...f, flaggedStatus: v }))}
              className={`flex-1 text-[11px] font-semibold py-1.5 rounded-md ${filters.flaggedStatus === v ? 'bg-surface text-heading shadow-card' : 'text-body'}`}>
              {v === 'all' ? 'All' : v === 'flagged' ? 'Flagged' : 'Unflagged'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Amount up to {formatCurrency(filters.amountRange[1])}</label>
        <input type="range" min={0} max={maxAmount || 1} step={1000} value={filters.amountRange[1]} className="w-full accent-primary"
          onChange={(e) => setFilters((f) => ({ ...f, amountRange: [0, +e.target.value] }))} />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-[11.5px] font-bold text-body">Search account</label>
        <div className="flex items-center gap-2 bg-subtle border border-app rounded-lg px-2.5 py-2">
          <Search size={14} className="text-muted" />
          <input type="text" placeholder="nameOrig or nameDest…" value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            className="bg-transparent outline-none text-xs text-heading w-full" />
        </div>
      </div>

      <button onClick={onReset} className="flex items-center justify-center gap-1.5 text-xs font-semibold text-body hover:text-heading py-1">
        <RefreshCw size={13} /> Reset filters
      </button>
    </div>
  );
}
