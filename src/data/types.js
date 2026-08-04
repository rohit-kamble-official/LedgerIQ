import { Wallet, Banknote, CreditCard, Send, ArrowLeftRight } from 'lucide-react';

export const TYPES = ['CASH_IN', 'CASH_OUT', 'DEBIT', 'PAYMENT', 'TRANSFER'];

export const TYPE_COLORS = {
  CASH_IN: '#16A34A',
  CASH_OUT: '#2563EB',
  DEBIT: '#F59E0B',
  PAYMENT: '#7C3AED',
  TRANSFER: '#DC2626',
};

export const TYPE_ICONS = {
  CASH_IN: Wallet,
  CASH_OUT: Banknote,
  DEBIT: CreditCard,
  PAYMENT: Send,
  TRANSFER: ArrowLeftRight,
};

// Canonical PaySim column set. Any uploaded file is normalized to this shape.
export const REQUIRED_COLUMNS = [
  'step', 'type', 'amount', 'nameOrig', 'oldbalanceOrg', 'newbalanceOrig',
  'nameDest', 'oldbalanceDest', 'newbalanceDest', 'isFraud', 'isFlaggedFraud',
];
