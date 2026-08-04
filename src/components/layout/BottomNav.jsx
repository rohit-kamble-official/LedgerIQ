import { NAV_ITEMS } from './navItems.js';

export default function BottomNav({ page, setPage }) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface border-t border-app flex z-[35]">
      {NAV_ITEMS.map((item) => (
        <button key={item.key} onClick={() => setPage(item.key)}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${page === item.key ? 'text-primary' : 'text-muted'}`}>
          <item.icon size={19} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
