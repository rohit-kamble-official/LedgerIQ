import { useCallback } from 'react';
import { FixedSizeList as List } from 'react-window';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { TYPE_COLORS } from '../../data/types.js';
import { formatCurrency, formatFullCurrency } from '../../utils/format.js';
import Badge from '../cards/Badge.jsx';
import EmptyState from '../cards/EmptyState.jsx';

const ROW_HEIGHT = 42;
const TABLE_HEIGHT = 460;

const COLUMNS = [
  { key: 'step', label: 'Step', width: 56 },
  { key: 'type', label: 'Type', width: 100 },
  { key: 'amount', label: 'Amount', width: 110 },
  { key: 'nameOrig', label: 'Origin', width: 110 },
  { key: 'oldbalanceOrg', label: 'Old Bal (Orig)', width: 110 },
  { key: 'newbalanceOrig', label: 'New Bal (Orig)', width: 110 },
  { key: 'nameDest', label: 'Destination', width: 110 },
  { key: 'oldbalanceDest', label: 'Old Bal (Dest)', width: 110 },
  { key: 'newbalanceDest', label: 'New Bal (Dest)', width: 110 },
  { key: 'isFraud', label: 'Fraud', width: 80 },
  { key: 'isFlaggedFraud', label: 'Flagged', width: 80 },
];
const TABLE_MIN_WIDTH = COLUMNS.reduce((sum, c) => sum + c.width, 0);

// Row renderer handed to react-window — only rows scrolled into view are
// ever mounted, so this stays fast even with a 1M+ row dataset.
function Row({ index, style, data }) {
  const r = data[index];
  return (
    <div className="flex items-center border-b border-app hover:bg-subtle" style={{ ...style, minWidth: TABLE_MIN_WIDTH }}>
      <div className="px-3 text-xs text-heading" style={{ width: 56 }}>{r.step}</div>
      <div className="px-3" style={{ width: 100 }}>
        <span className="type-pill" style={{ '--pill-color': TYPE_COLORS[r.type] }}>{r.type}</span>
      </div>
      <div className="px-3 font-mono text-xs text-heading truncate" style={{ width: 110 }}>{formatFullCurrency(r.amount)}</div>
      <div className="px-3 font-mono text-xs text-muted truncate" style={{ width: 110 }}>{r.nameOrig}</div>
      <div className="px-3 font-mono text-xs text-heading truncate" style={{ width: 110 }}>{formatCurrency(r.oldbalanceOrg)}</div>
      <div className="px-3 font-mono text-xs text-heading truncate" style={{ width: 110 }}>{formatCurrency(r.newbalanceOrig)}</div>
      <div className="px-3 font-mono text-xs text-muted truncate" style={{ width: 110 }}>{r.nameDest}</div>
      <div className="px-3 font-mono text-xs text-heading truncate" style={{ width: 110 }}>{formatCurrency(r.oldbalanceDest)}</div>
      <div className="px-3 font-mono text-xs text-heading truncate" style={{ width: 110 }}>{formatCurrency(r.newbalanceDest)}</div>
      <div className="px-3" style={{ width: 80 }}>{r.isFraud ? <Badge tone="danger">Fraud</Badge> : <Badge tone="success">Clean</Badge>}</div>
      <div className="px-3" style={{ width: 80 }}>{r.isFlaggedFraud ? <Badge tone="warning">Flagged</Badge> : <span className="text-muted">—</span>}</div>
    </div>
  );
}

export default function TransactionsTable({ rows, sortConfig, onSort }) {
  const renderRow = useCallback((props) => <Row {...props} data={rows} />, [rows]);

  if (!rows.length) return <EmptyState />;

  return (
    <div className="bg-surface border border-app rounded-2xl overflow-hidden">
      <div className="flex bg-subtle border-b border-app overflow-x-auto" style={{ minWidth: TABLE_MIN_WIDTH }}>
        {COLUMNS.map((c) => (
          <button key={c.key} onClick={() => onSort(c.key)}
            className="flex-shrink-0 px-3 py-2.5 text-[11px] font-bold text-body text-left flex items-center gap-1"
            style={{ width: c.width }}>
            {c.label}
            {sortConfig.key === c.key ? (sortConfig.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : null}
          </button>
        ))}
      </div>
      <List
        height={TABLE_HEIGHT}
        itemCount={rows.length}
        itemSize={ROW_HEIGHT}
        width="100%"
        overscanCount={8}
      >
        {renderRow}
      </List>
    </div>
  );
}
