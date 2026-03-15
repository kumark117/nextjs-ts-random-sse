"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type StreamPoint = {
  value: number;
  timestamp: number;
  seq: number;
};

export type StreamStatus = "idle" | "connecting" | "connected" | "error" | "stopped";

type UseRandomStreamOptions = {
  intervalMs: number;
  bufferSize?: number;
};

export function useRandomStream(options: UseRandomStreamOptions) {
  const { intervalMs, bufferSize = 200 } = options;

  const [points, setPoints] = useState<StreamPoint[]>([]);
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const sourceRef = useRef<EventSource | null>(null);
  const activeIntervalRef = useRef(intervalMs);

  const stats = useMemo(() => {
    if (points.length === 0) {
      return {
        count: 0,
        min: null as number | null,
        max: null as number | null,
        avg: null as number | null,
      };
    }
    let min = points[0]!.value;
    let max = points[0]!.value;
    let sum = 0;
    for (const p of points) {
      if (p.value < min) min = p.value;
      if (p.value > max) max = p.value;
      sum += p.value;
    }
    const avg = sum / points.length;
    return {
      count: points.length,
      min,
      max,
      avg,
    };
  }, [points]);

  const cleanup = useCallback(() => {
    if (sourceRef.current) {
      sourceRef.current.close();
      sourceRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    setPoints([]);
    setError(null);
  }, []);

  const start = useCallback(
    (nextInterval?: number) => {
      const effectiveInterval = nextInterval ?? intervalMs;
      activeIntervalRef.current = effectiveInterval;
      cleanup();
      setStatus("connecting");
      setError(null);

      const url = `/api/stream?interval=${encodeURIComponent(
        effectiveInterval,
      )}`;
      const source = new EventSource(url);
      sourceRef.current = source;

      source.onopen = () => {
        setStatus("connected");
      };

      source.onerror = () => {
        setStatus("error");
        setError("Connection error");
      };

      source.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data) as {
            value: number;
            timestamp: number;
            seq: number;
          };
          setPoints((prev) => {
            const next = [...prev, parsed];
            if (next.length > bufferSize) {
              return next.slice(next.length - bufferSize);
            }
            return next;
          });
        } catch {
          // ignore malformed events
        }
      };
    },
    [bufferSize, cleanup, intervalMs],
  );

  const stop = useCallback(() => {
    cleanup();
    setStatus("stopped");
  }, [cleanup]);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    points,
    stats,
    status,
    error,
    start,
    stop,
    reset,
    activeInterval: activeIntervalRef.current,
  };
}

