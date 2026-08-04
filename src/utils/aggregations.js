// Pure aggregation helpers. Every chart/KPI in the app is built from these,
// never from raw row iteration in the render path, so large datasets stay fast.
import { TYPES } from '../data/types.js';

export function computeKPIs(rows) {
  const n = rows.length;
  let totalAmount = 0, fraudCount = 0, fraudAmount = 0, flaggedCount = 0;
  const byType = {};
  TYPES.forEach((t) => (byType[t] = { count: 0, amount: 0 }));
  for (const r of rows) {
    totalAmount += r.amount;
    if (r.isFraud) { fraudCount++; fraudAmount += r.amount; }
    if (r.isFlaggedFraud) flaggedCount++;
    if (byType[r.type]) { byType[r.type].count++; byType[r.type].amount += r.amount; }
  }
  return {
    total: n,
    totalAmount,
    fraudCount,
    fraudAmount,
    fraudRate: n ? (fraudCount / n) * 100 : 0,
    flaggedCount,
    avgAmount: n ? totalAmount / n : 0,
    byType,
  };
}

export function aggregateByStep(rows, stepMin, stepMax) {
  const map = new Map();
  for (let s = stepMin; s <= stepMax; s++) map.set(s, { step: s, count: 0, amount: 0, fraudCount: 0, sumOld: 0, sumNew: 0 });
  for (const r of rows) {
    const e = map.get(r.step);
    if (!e) continue;
    e.count++; e.amount += r.amount; e.fraudCount += r.isFraud;
    e.sumOld += r.oldbalanceOrg; e.sumNew += r.newbalanceOrig;
  }
  return Array.from(map.values());
}

export function balanceTrendFromSteps(byStep) {
  return byStep.map((e) => ({
    step: e.step,
    avgOld: e.count ? e.sumOld / e.count : 0,
    avgNew: e.count ? e.sumNew / e.count : 0,
  }));
}

export function aggregateByType(kpis) {
  return TYPES.map((t) => ({ type: t, count: kpis.byType[t]?.count || 0, amount: kpis.byType[t]?.amount || 0 }));
}

export function fraudByType(rows) {
  const map = {};
  TYPES.forEach((t) => (map[t] = { type: t, clean: 0, fraud: 0 }));
  for (const r of rows) {
    if (!map[r.type]) continue;
    if (r.isFraud) map[r.type].fraud++; else map[r.type].clean++;
  }
  return TYPES.map((t) => map[t]);
}

export function amountHistogram(rows) {
  const edges = [0, 1000, 10000, 50000, 100000, 250000, 500000, 1000000, Infinity];
  const labels = ['0-1K', '1-10K', '10-50K', '50-100K', '100-250K', '250-500K', '500K-1M', '1M+'];
  const bins = labels.map((l) => ({ label: l, count: 0 }));
  for (const r of rows) {
    for (let i = 0; i < edges.length - 1; i++) {
      if (r.amount >= edges[i] && r.amount < edges[i + 1]) { bins[i].count++; break; }
    }
  }
  return bins;
}

export function scatterSample(rows, maxPoints = 500) {
  if (!rows.length) return [];
  const step = Math.max(1, Math.floor(rows.length / maxPoints));
  const out = [];
  for (let i = 0; i < rows.length; i += step) out.push(rows[i]);
  return out;
}

export function buildHeatmapBuckets(stepMin, stepMax, bucketSize = 15) {
  const buckets = [];
  for (let s = stepMin; s <= stepMax; s += bucketSize) {
    buckets.push({ label: `${s}-${Math.min(stepMax, s + bucketSize - 1)}`, start: s, end: Math.min(stepMax, s + bucketSize - 1) });
  }
  return buckets;
}

export function fraudHeatmapRates(rows, buckets) {
  const counts = {}, frauds = {};
  for (const r of rows) {
    const bi = buckets.findIndex((b) => r.step >= b.start && r.step <= b.end);
    if (bi === -1) continue;
    const key = `${bi}-${r.type}`;
    counts[key] = (counts[key] || 0) + 1;
    if (r.isFraud) frauds[key] = (frauds[key] || 0) + 1;
  }
  const rates = {};
  Object.keys(counts).forEach((k) => (rates[k] = (frauds[k] || 0) / counts[k]));
  return rates;
}

export function topFraudTransactions(rows, limit = 8) {
  return rows.filter((r) => r.isFraud).sort((a, b) => b.amount - a.amount).slice(0, limit);
}

export function suspiciousTypesRanked(fraudByTypeArr) {
  return fraudByTypeArr.filter((t) => t.fraud > 0).sort((a, b) => b.fraud - a.fraud);
}

export function computeRiskScore(kpis, topFraud) {
  const rateComponent = Math.min(50, kpis.fraudRate * 12);
  const highValueFraud = topFraud.filter((r) => r.amount > 300000).length;
  const hvComponent = Math.min(30, highValueFraud * 4);
  const flaggedComponent = Math.min(20, kpis.total ? (kpis.flaggedCount / Math.max(1, kpis.fraudCount)) * 20 : 0);
  return Math.round(rateComponent + hvComponent + flaggedComponent);
}

export function exportRowsToCSV(rows, filename = 'transactions_export.csv') {
  const header = ['step', 'type', 'amount', 'nameOrig', 'oldbalanceOrg', 'newbalanceOrig', 'nameDest', 'oldbalanceDest', 'newbalanceDest', 'isFraud', 'isFlaggedFraud'];
  const lines = [header.join(',')];
  for (const r of rows) lines.push(header.map((h) => r[h]).join(','));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
