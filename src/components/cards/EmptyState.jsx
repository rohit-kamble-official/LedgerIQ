import { Search } from 'lucide-react';

export default function EmptyState({ label = 'No transactions match your filters', hint = 'Try widening the step range or clearing a filter.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-2">
      <div className="w-11 h-11 rounded-xl bg-subtle flex items-center justify-center text-muted">
        <Search size={20} />
      </div>
      <p className="text-heading font-semibold text-sm">{label}</p>
      <p className="text-muted text-xs max-w-xs">{hint}</p>
    </div>
  );
}
