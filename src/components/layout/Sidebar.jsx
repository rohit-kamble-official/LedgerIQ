import { X, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS } from './navItems.js';
import { formatNumber } from '../../utils/format.js';

export default function Sidebar({ page, setPage, open, setOpen, rowCount, source, fileName }) {
  const datasetLabel = source === 'upload' ? fileName : source === 'public' ? 'public/data' : 'Demo sample';
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-[39] lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 bottom-0 left-0 w-[250px] bg-surface border-r border-app flex flex-col p-4 z-40 transition-transform
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center gap-2.5 pb-5 px-1">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="font-extrabold text-[15px] tracking-tight text-heading">Ledger<span className="text-primary">IQ</span></p>
            <p className="text-[11px] text-muted">Fraud Intelligence</p>
          </div>
          <button className="ml-auto w-8 h-8 flex items-center justify-center rounded-lg text-body hover:bg-subtle lg:hidden" onClick={() => setOpen(false)}>
            <X size={16} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map((item) => (
            <button key={item.key} onClick={() => { setPage(item.key); setOpen(false); }}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-[13.5px] font-semibold text-left transition-colors
                ${page === item.key ? 'bg-primary/10 text-primary' : 'text-body hover:bg-subtle hover:text-heading'}`}>
              <item.icon size={17} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="bg-subtle border border-app rounded-xl p-3">
          <p className="text-[11px] uppercase tracking-wide font-bold text-muted mb-1">Dataset</p>
          <p className="text-sm font-semibold text-heading">{datasetLabel}</p>
          <p className="text-xs text-body mt-0.5">{formatNumber(rowCount)} rows loaded</p>
        </div>
      </aside>
    </>
  );
}
