"use client";

import { useState } from "react";
import type { StreamStatus } from "../../hooks/useRandomStream";

type Props = {
  status: StreamStatus;
  activeInterval: number;
  onStart: (intervalMs: number) => void;
  onStop: () => void;
  onReset: () => void;
};

export function RandomStreamControls({
  status,
  activeInterval,
  onStart,
  onStop,
  onReset,
}: Props) {
  const [input, setInput] = useState(String(activeInterval ?? 1000));

  const isRunning = status === "connected" || status === "connecting";

  const handleStart = () => {
    const value = Number(input);
    if (!Number.isFinite(value) || value <= 0) {
      return;
    }
    onStart(value);
  };

  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg">
      <div>
        <h2 className="text-lg font-semibold text-slate-50">
          Stream controls
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Configure the interval and manage the real-time random stream.
        </p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-200">
          Interval (ms)
        </label>
        <input
          type="number"
          min={50}
          max={10000}
          step={50}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none ring-offset-slate-950 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
        />
        <p className="text-xs text-slate-500">
          Current active interval:{" "}
          <span className="font-mono text-slate-200">{activeInterval}ms</span>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleStart}
          className="flex-1 rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 shadow hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isRunning}
        >
          Start
        </button>
        <button
          type="button"
          onClick={onStop}
          className="flex-1 rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={!isRunning}
        >
          Stop
        </button>
        <button
          type="button"
          onClick={onReset}
          className="flex-1 rounded-md border border-rose-600/70 bg-rose-600/10 px-3 py-2 text-sm font-medium text-rose-100 hover:bg-rose-600/20"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>
          Status:{" "}
          <span
            className={`font-medium ${
              status === "connected"
                ? "text-emerald-400"
                : status === "connecting"
                  ? "text-amber-300"
                  : status === "error"
                    ? "text-rose-400"
                    : status === "stopped"
                      ? "text-slate-300"
                      : "text-slate-400"
            }`}
          >
            {status}
          </span>
        </span>
      </div>
    </div>
  );
}

