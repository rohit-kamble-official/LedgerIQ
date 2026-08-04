import { TYPES } from '../../data/types.js';

export default function FraudHeatmap({ data, buckets }) {
  return (
    <div className="overflow-x-auto">
      <div className="grid gap-[3px]" style={{ gridTemplateColumns: `70px repeat(${buckets.length}, 1fr)`, minWidth: 560 }}>
        <div />
        {buckets.map((b) => (
          <div key={b.label} className="text-[10px] text-muted text-center font-semibold pb-1">{b.label}</div>
        ))}
        {TYPES.map((t) => (
          <div key={t} style={{ display: 'contents' }}>
            <div className="text-[10.5px] text-body font-bold flex items-center">{t.replace('_', ' ')}</div>
            {buckets.map((b, bi) => {
              const rate = data[`${bi}-${t}`] || 0;
              const intensity = Math.min(1, rate / 0.06);
              const bg = `rgba(220, 38, 38, ${0.06 + intensity * 0.85})`;
              return (
                <div
                  key={b.label + t}
                  className="h-[34px] rounded-md flex items-center justify-center text-[10px] font-bold"
                  style={{ background: rate > 0 ? bg : 'var(--bg-subtle)', color: rate > 0.3 ? '#fff' : '#7f1d1d' }}
                  title={`${t} · ${b.label} · fraud rate ${(rate * 100).toFixed(2)}%`}
                >
                  {rate > 0 ? (rate * 100).toFixed(1) : ''}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
