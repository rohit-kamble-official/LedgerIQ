// Demo/fallback dataset generator — used only until a real file is loaded.
// Deterministic (seeded) so the demo looks the same across reloads.
import { TYPES } from '../data/types.js';

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TOTAL_SOURCE_ROWS = 1048576;

export function generateDemoDataset(n = 9000) {
  const rand = mulberry32(1337);
  const rows = [];
  const origPool = Array.from({ length: 2200 }, (_, i) => 'C' + (100000000 + i));
  const merchPool = Array.from({ length: 600 }, (_, i) => 'M' + (100000000 + i));
  const custDestPool = Array.from({ length: 1800 }, (_, i) => 'C' + (200000000 + i));
  const typeWeights = [['CASH_IN', 0.22], ['CASH_OUT', 0.35], ['DEBIT', 0.015], ['PAYMENT', 0.335], ['TRANSFER', 0.08]];

  function pickType() {
    const r = rand(); let acc = 0;
    for (const [t, w] of typeWeights) { acc += w; if (r <= acc) return t; }
    return 'PAYMENT';
  }

  for (let i = 0; i < n; i++) {
    const dayCycle = Math.sin((i / n) * Math.PI * 6) * 0.3 + 1;
    const step = Math.max(1, Math.min(180, Math.floor(rand() * 180 * dayCycle) + 1));
    const type = pickType();
    const base = Math.pow(10, 1 + rand() * 5.3);
    const amount = Math.round(base * (0.5 + rand()));
    const nameOrig = origPool[Math.floor(rand() * origPool.length)];
    const nameDest = (type === 'CASH_OUT' || type === 'PAYMENT')
      ? merchPool[Math.floor(rand() * merchPool.length)]
      : custDestPool[Math.floor(rand() * custDestPool.length)];

    const oldbalanceOrg = Math.round(amount * (0.8 + rand() * 3));
    let newbalanceOrig = Math.max(0, oldbalanceOrg - amount);
    const oldbalanceDest = Math.round(amount * (rand() * 2));
    let newbalanceDest = oldbalanceDest + amount;

    let isFraud = 0;
    if ((type === 'TRANSFER' || type === 'CASH_OUT') && rand() < 0.018) {
      isFraud = 1;
      newbalanceOrig = 0;
    }
    let isFlaggedFraud = 0;
    if (isFraud && type === 'TRANSFER' && amount > 200000 && rand() < 0.3) isFlaggedFraud = 1;

    rows.push({ id: i, step, type, amount, nameOrig, oldbalanceOrg, newbalanceOrig, nameDest, oldbalanceDest, newbalanceDest, isFraud, isFlaggedFraud });
  }
  return rows;
}
