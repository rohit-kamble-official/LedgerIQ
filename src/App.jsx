import { useState, useMemo, useCallback, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';
import BottomNav from './components/layout/BottomNav.jsx';
import FiltersPanel from './components/filters/FiltersPanel.jsx';
import Overview from './pages/Overview.jsx';
import Analytics from './pages/Analytics.jsx';
import FraudRisk from './pages/FraudRisk.jsx';
import Transactions from './pages/Transactions.jsx';

import { useDataset } from './hooks/useDataset.js';
import { useFilteredData } from './hooks/useFilteredData.js';
import { TYPES } from './data/types.js';
import { TOTAL_SOURCE_ROWS } from './utils/dataGenerator.js';
import {
  computeKPIs, aggregateByStep, balanceTrendFromSteps, aggregateByType,
  fraudByType as fraudByTypeFn, amountHistogram, scatterSample as scatterSampleFn,
  buildHeatmapBuckets, fraudHeatmapRates, topFraudTransactions, suspiciousTypesRanked,
  computeRiskScore, exportRowsToCSV,
} from './utils/aggregations.js';

const DEFAULT_FILTERS = (maxAmount = 2500000) => ({
  stepRange: [1, 180],
  types: new Set(TYPES),
  fraudStatus: 'all',
  flaggedStatus: 'all',
  amountRange: [0, maxAmount],
  search: '',
});

export default function App() {
  const dataset = useDataset();
  const [page, setPage] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'step', dir: 'asc' });
  const [filters, setFilters] = useState(DEFAULT_FILTERS());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  // Re-derive sensible default filter bounds whenever a new dataset loads
  // (uploaded file may have a very different step/amount range than the demo).
  useEffect(() => {
    if (!dataset.rows.length) return;
    let minStep = Infinity, maxStep = -Infinity, maxAmt = 0;
    for (const r of dataset.rows) {
      if (r.step < minStep) minStep = r.step;
      if (r.step > maxStep) maxStep = r.step;
      if (r.amount > maxAmt) maxAmt = r.amount;
    }
    setFilters({
      stepRange: [minStep, maxStep],
      types: new Set(TYPES),
      fraudStatus: 'all',
      flaggedStatus: 'all',
      amountRange: [0, maxAmt || 2500000],
      search: '',
    });
  }, [dataset.source, dataset.fileName]); // eslint-disable-line react-hooks/exhaustive-deps

  const maxAmount = useMemo(() => dataset.rows.reduce((m, r) => Math.max(m, r.amount), 0) || 2500000, [dataset.rows]);
  const filteredData = useFilteredData(dataset.rows, filters);

  const sortedData = useMemo(() => {
    const arr = [...filteredData];
    const { key, dir } = sortConfig;
    arr.sort((a, b) => {
      let av = a[key], bv = b[key];
      if (typeof av === 'string') { av = av.toLowerCase(); bv = bv.toLowerCase(); }
      if (av < bv) return dir === 'asc' ? -1 : 1;
      if (av > bv) return dir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [filteredData, sortConfig]);

  const onSort = useCallback((key) => {
    setSortConfig((c) => ({ key, dir: c.key === key && c.dir === 'asc' ? 'desc' : 'asc' }));
  }, []);

  const kpis = useMemo(() => computeKPIs(filteredData), [filteredData]);
  const byStep = useMemo(() => aggregateByStep(filteredData, filters.stepRange[0], filters.stepRange[1]), [filteredData, filters.stepRange]);
  const balanceTrend = useMemo(() => balanceTrendFromSteps(byStep), [byStep]);
  const byTypeArr = useMemo(() => aggregateByType(kpis), [kpis]);
  const fraudByType = useMemo(() => fraudByTypeFn(filteredData), [filteredData]);
  const histogram = useMemo(() => amountHistogram(filteredData), [filteredData]);
  const scatter = useMemo(() => scatterSampleFn(filteredData, 500), [filteredData]);
  const heatmapBuckets = useMemo(() => buildHeatmapBuckets(filters.stepRange[0], filters.stepRange[1]), [filters.stepRange]);
  const heatmapData = useMemo(() => fraudHeatmapRates(filteredData, heatmapBuckets), [filteredData, heatmapBuckets]);
  const topFraud = useMemo(() => topFraudTransactions(filteredData, 8), [filteredData]);
  const suspiciousTypes = useMemo(() => suspiciousTypesRanked(fraudByType), [fraudByType]);
  const recentActivity = useMemo(() => [...filteredData].sort((a, b) => b.step - a.step).slice(0, 8), [filteredData]);
  const riskScore = useMemo(() => computeRiskScore(kpis, topFraud), [kpis, topFraud]);
  const riskTone = riskScore >= 60 ? 'danger' : riskScore >= 30 ? 'warning' : 'success';

  const resetFilters = () => setFilters(DEFAULT_FILTERS(maxAmount));
  const handleExport = useCallback(() => exportRowsToCSV(sortedData), [sortedData]);

  return (
    <div className="min-h-screen flex bg-app text-heading font-sans">
      <Sidebar page={page} setPage={setPage} open={sidebarOpen} setOpen={setSidebarOpen}
        rowCount={dataset.rows.length} source={dataset.source} fileName={dataset.fileName} />

      <div className="flex-1 lg:ml-[250px] flex flex-col min-h-screen">
        <Topbar page={page} setSidebarOpen={setSidebarOpen} dark={dark} setDark={setDark}
          setFiltersOpen={setFiltersOpen} onExport={handleExport} dataset={dataset} />

        <div className="flex-1 flex pb-16 lg:pb-0">
          {filtersOpen && (
            <div className="w-full sm:w-[280px] flex-shrink-0 p-3.5 sm:p-5">
              <FiltersPanel filters={filters} setFilters={setFilters} onReset={resetFilters} maxAmount={maxAmount} />
            </div>
          )}

          <main className="flex-1 p-3.5 sm:p-5 max-w-[1400px]">
            {page === 'overview' && (
              <Overview loading={dataset.loading} kpis={kpis} byStep={byStep} recentActivity={recentActivity} totalSourceRows={dataset.source === 'demo' ? TOTAL_SOURCE_ROWS : dataset.rows.length} />
            )}
            {page === 'analytics' && (
              <Analytics loading={dataset.loading} byTypeArr={byTypeArr} fraudByType={fraudByType} histogram={histogram}
                balanceTrend={balanceTrend} scatterSample={scatter} heatmapData={heatmapData} heatmapBuckets={heatmapBuckets} />
            )}
            {page === 'fraud' && (
              <FraudRisk loading={dataset.loading} kpis={kpis} byStep={byStep} suspiciousTypes={suspiciousTypes}
                topFraud={topFraud} riskScore={riskScore} riskTone={riskTone} />
            )}
            {page === 'transactions' && (
              <Transactions loading={dataset.loading} rows={sortedData} sortConfig={sortConfig} onSort={onSort}
                onExport={handleExport} setFiltersOpen={setFiltersOpen} />
            )}
          </main>
        </div>
      </div>

      <BottomNav page={page} setPage={setPage} />
    </div>
  );
}
