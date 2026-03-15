import type { StreamPoint } from "../../hooks/useRandomStream";

type Props = {
  points: StreamPoint[];
};

export function RandomStreamChart({ points }: Props) {
  const width = 600;
  const height = 240;
  const padding = 16;

  const visible = points.slice(-120);

  const path =
    visible.length === 0
      ? ""
      : visible
          .map((p, index) => {
            const x =
              padding +
              ((width - padding * 2) * index) /
                Math.max(visible.length - 1, 1);
            const normalized = Math.max(0, Math.min(100, p.value));
            const y =
              height - padding - ((height - padding * 2) * normalized) / 100;
            return `${index === 0 ? "M" : "L"} ${x} ${y}`;
          })
          .join(" ");

  return (
    <div className="h-full rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 shadow-xl">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-50">
            Real-time random number chart
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Streaming values in the 0–100 range. This view updates live with
            SSE.
          </p>
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-400">
          Showing last {visible.length || 0} points
        </div>
      </div>

      <div className="relative mt-1 flex h-64 items-center justify-center overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
        {visible.length === 0 ? (
          <p className="text-sm text-slate-500">
            Start the stream to see live data.
          </p>
        ) : (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-full w-full text-sky-400"
          >
            <defs>
              <linearGradient
                id="fillGradient"
                x1="0"
                x2="0"
                y1="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* grid lines */}
            {[0, 25, 50, 75, 100].map((value) => {
              const y =
                height -
                padding -
                ((height - padding * 2) * value) / 100;
              return (
                <g key={value}>
                  <line
                    x1={padding}
                    x2={width - padding}
                    y1={y}
                    y2={y}
                    stroke="#1e293b"
                    strokeWidth={0.5}
                    strokeDasharray="4 4"
                  />
                  <text
                    x={padding - 4}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {value}
                  </text>
                </g>
              );
            })}

            {/* line */}
            <path d={path} fill="none" stroke="#38bdf8" strokeWidth={2} />

            {/* area under the line */}
            {path && (
              <path
                d={`${path} L ${
                  padding +
                  ((width - padding * 2) *
                    Math.max(visible.length - 1, 0)) /
                    Math.max(visible.length - 1, 1)
                } ${height - padding} L ${padding} ${
                  height - padding
                } Z`}
                fill="url(#fillGradient)"
                opacity={0.9}
              />
            )}
          </svg>
        )}
      </div>
    </div>
  );
}

