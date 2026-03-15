import type { StreamPoint } from "../../hooks/useRandomStream";

type Props = {
  points: StreamPoint[];
};

export function RandomStreamList({ points }: Props) {
  const visible = [...points].slice(-200).reverse();

  return (
    <div className="h-full rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-xl">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">
            Live value list
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Latest random values received from the SSE stream.
          </p>
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-400">
          Showing last {visible.length || 0} values
        </div>
      </div>

      <div className="mt-1 h-64 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950">
        {visible.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Start the stream to see values.
          </div>
        ) : (
          <table className="min-w-full border-separate border-spacing-y-px text-xs">
            <thead className="sticky top-0 bg-slate-950/90 backdrop-blur">
              <tr className="text-left text-slate-400">
                <th className="px-3 py-2 font-medium">Seq</th>
                <th className="px-3 py-2 font-medium">Value</th>
                <th className="px-3 py-2 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p, idx) => (
                <tr
                  key={p.seq}
                  className={`${
                    idx === 0
                      ? "bg-sky-500/10"
                      : "bg-slate-900/60 hover:bg-slate-800/80"
                  } text-slate-100`}
                >
                  <td className="px-3 py-1.5 font-mono text-[11px] text-slate-300">
                    {p.seq}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-[11px] text-sky-300">
                    {p.value.toFixed(4)}
                  </td>
                  <td className="px-3 py-1.5 text-[11px] text-slate-400">
                    {new Date(p.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

