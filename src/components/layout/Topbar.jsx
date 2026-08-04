import { Menu, SlidersHorizontal, FileDown, Sun, Moon } from 'lucide-react';
import DataSourceMenu from './DataSourceMenu.jsx';

const TITLES = { overview: 'Overview', analytics: 'Analytics', fraud: 'Fraud Risk', transactions: 'Transaction Explorer' };

export default function Topbar({ page, setSidebarOpen, dark, setDark, setFiltersOpen, onExport, dataset }) {
  return (
    <header className="h-16 flex items-center gap-2.5 px-4 sm:px-5 bg-surface/80 backdrop-blur border-b border-app sticky top-0 z-30">
      <button className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-body hover:bg-subtle" onClick={() => setSidebarOpen(true)}>
        <Menu size={18} />
      </button>
      <div className="hidden sm:block">
        <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Dashboard</p>
        <h1 className="text-lg font-extrabold tracking-tight text-heading">{TITLES[page]}</h1>
      </div>
      <div className="flex-1" />
      <DataSourceMenu onLoadFile={dataset.loadFromFile} onResetDemo={dataset.resetToDemo} source={dataset.source} fileName={dataset.fileName} error={dataset.error} />
      <button className="btn-secondary" onClick={() => setFiltersOpen((v) => !v)}>
        <SlidersHorizontal size={14} /> <span className="hidden xs:inline">Filters</span>
      </button>
      <button className="btn-secondary" onClick={onExport}>
        <FileDown size={14} /> <span className="hidden xs:inline">Export CSV</span>
      </button>
      <button className="w-9 h-9 flex items-center justify-center rounded-lg text-body hover:bg-subtle" onClick={() => setDark((d) => !d)} aria-label="Toggle dark mode">
        {dark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </header>
  );
}
