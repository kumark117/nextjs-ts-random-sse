"use client";

import { useState } from "react";
import { useRandomStream } from "../hooks/useRandomStream";
import { RandomStreamControls } from "./components/RandomStreamControls";
import { RandomStreamStats } from "./components/RandomStreamStats";
import { RandomStreamChart } from "./components/RandomStreamChart";
import { RandomStreamList } from "./components/RandomStreamList";

type ViewMode = "chart" | "list";

export function RandomStreamClient() {
  const [view, setView] = useState<ViewMode>("chart");
  const {
    points,
    stats,
    status,
    error,
    start,
    stop,
    reset,
    activeInterval,
  } = useRandomStream({ intervalMs: 1000, bufferSize: 240 });

  const handleReset = () => {
    reset();
  };

  const handleStart = (interval: number) => {
    start(interval);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <header className="mb-2 flex flex-col gap-2 border-b border-slate-800 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Real-time Random Number Streamer
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            SSE-powered stream of random values with configurable frequency and
            dual visualizations.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 ${
              status === "connected"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : status === "error"
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
                  : status === "connecting"
                    ? "border-amber-400/40 bg-amber-400/10 text-amber-200"
                    : "border-slate-600/40 bg-slate-800/80 text-slate-300"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="capitalize">{status}</span>
          </span>
          <span className="hidden sm:inline text-slate-600">•</span>
          <span className="hidden sm:inline">
            Interval:{" "}
            <span className="font-mono text-slate-200">
              {activeInterval}ms
            </span>
          </span>
        </div>
      </header>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-100">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
        <div className="space-y-4">
          <RandomStreamControls
            status={status}
            activeInterval={activeInterval}
            onStart={handleStart}
            onStop={stop}
            onReset={handleReset}
          />
          <RandomStreamStats points={points} stats={stats} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="inline-flex self-start rounded-full border border-slate-800 bg-slate-900/80 p-1 text-xs text-slate-300">
            <button
              type="button"
              onClick={() => setView("chart")}
              className={`rounded-full px-3 py-1.5 ${
                view === "chart"
                  ? "bg-sky-500 text-slate-950 shadow-sm"
                  : "hover:bg-slate-800"
              }`}
            >
              Chart view
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`rounded-full px-3 py-1.5 ${
                view === "list"
                  ? "bg-sky-500 text-slate-950 shadow-sm"
                  : "hover:bg-slate-800"
              }`}
            >
              List view
            </button>
          </div>

          <div className="flex-1">
            {view === "chart" ? (
              <RandomStreamChart points={points} />
            ) : (
              <RandomStreamList points={points} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

