import { LayoutDashboard, BarChart3, ShieldAlert, Table as TableIcon } from 'lucide-react';

export const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
  { key: 'fraud', label: 'Fraud Risk', icon: ShieldAlert },
  { key: 'transactions', label: 'Transactions', icon: TableIcon },
];
