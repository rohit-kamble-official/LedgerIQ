import { useMemo } from 'react';

// Applies the active filter set to the full dataset. Kept as a single
// memoized pass so charts/table/KPIs all derive from one filtered array.
export function useFilteredData(rows, filters) {
  return useMemo(() => {
    if (!rows.length) return [];
    const search = filters.search.trim().toUpperCase();
    return rows.filter((r) => {
      if (r.step < filters.stepRange[0] || r.step > filters.stepRange[1]) return false;
      if (!filters.types.has(r.type)) return false;
      if (filters.fraudStatus === 'fraud' && !r.isFraud) return false;
      if (filters.fraudStatus === 'nonfraud' && r.isFraud) return false;
      if (filters.flaggedStatus === 'flagged' && !r.isFlaggedFraud) return false;
      if (filters.flaggedStatus === 'notflagged' && r.isFlaggedFraud) return false;
      if (r.amount > filters.amountRange[1]) return false;
      if (search && !r.nameOrig.includes(search) && !r.nameDest.includes(search)) return false;
      return true;
    });
  }, [rows, filters]);
}
