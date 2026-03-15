import type { StreamPoint } from "../../hooks/useRandomStream";

type Props = {
  points: StreamPoint[];
  stats: {
    count: number;
    min: number | null;
    max: number | null;
    avg: number | null;
  };
};

export function RandomStreamStats({ points, stats }: Props) {
  const latest = points[points.length - 1] ?? null;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg">
      <h2 className="text-lg font-semibold text-slate-50">Live stats</h2>
      <p className="mt-1 text-sm text-slate-400">
        Snapshot of the current in-memory stream window.
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <StatItem label="Count" value={stats.count} />
        <StatItem
          label="Min"
          value={stats.min !== null ? stats.min.toFixed(2) : "—"}
        />
        <StatItem
          label="Max"
          value={stats.max !== null ? stats.max.toFixed(2) : "—"}
        />
        <StatItem
          label="Average"
          value={stats.avg !== null ? stats.avg.toFixed(2) : "—"}
        />
      </div>

      <div className="mt-4 rounded-lg bg-slate-900 px-3 py-2 text-xs text-slate-300">
        <div className="flex items-center justify-between">
          <span className="font-medium text-slate-200">Latest value</span>
          <span className="font-mono text-sky-300">
            {latest ? latest.value.toFixed(4) : "—"}
          </span>
        </div>
        {latest && (
          <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
            <span>Seq #{latest.seq}</span>
            <span>{new Date(latest.timestamp).toLocaleTimeString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg bg-slate-900 px-3 py-2">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-100">{value}</p>
    </div>
  );
}

