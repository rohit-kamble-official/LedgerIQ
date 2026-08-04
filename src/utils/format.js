export function formatCompact(num) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  const sign = num < 0 ? '-' : '';
  const n = Math.abs(num);
  if (n >= 1e9) return sign + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return sign + (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return sign + (n / 1e3).toFixed(1) + 'K';
  return sign + n.toFixed(0);
}

export function formatCurrency(num) {
  return '$' + formatCompact(num);
}

export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(Math.round(num || 0));
}

export function formatFullCurrency(num) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num || 0);
}
