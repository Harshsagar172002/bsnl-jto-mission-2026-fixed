"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, RotateCcw, Clock3 } from "lucide-react";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";

const POMODORO_SEC = 25 * 60;

interface HoursLog {
  date: string;
  seconds: number;
}

function todayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export default function StudyTimer({ goalHours = 5 }: { goalHours?: number }) {
  const [mode, setMode] = useState<"pomodoro" | "stopwatch">("pomodoro");
  const [remaining, setRemaining] = useState(POMODORO_SEC);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [todaySeconds, setTodaySeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const log = readStorage<HoursLog>(STORAGE_KEYS.studyHoursLog, { date: todayIso(), seconds: 0 });
    if (log.date === todayIso()) {
      setTodaySeconds(log.seconds);
    } else {
      setTodaySeconds(0);
      writeStorage<HoursLog>(STORAGE_KEYS.studyHoursLog, { date: todayIso(), seconds: 0 });
    }
  }, []);

  const persistSeconds = useCallback((deltaSec: number) => {
    setTodaySeconds((prev) => {
      const next = prev + deltaSec;
      writeStorage<HoursLog>(STORAGE_KEYS.studyHoursLog, { date: todayIso(), seconds: next });
      return next;
    });
  }, []);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      if (mode === "pomodoro") {
        setRemaining((prev) => {
          if (prev <= 1) {
            setRunning(false);
            persistSeconds(POMODORO_SEC);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setElapsed((prev) => prev + 1);
      }
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, mode, persistSeconds]);

  const handleReset = () => {
    setRunning(false);
    if (mode === "stopwatch" && elapsed > 0) {
      persistSeconds(elapsed);
    }
    setRemaining(POMODORO_SEC);
    setElapsed(0);
  };

  const handleToggle = () => {
    setRunning((r) => !r);
  };

  const displaySec = mode === "pomodoro" ? remaining : elapsed;
  const mm = String(Math.floor(displaySec / 60)).padStart(2, "0");
  const ss = String(displaySec % 60).padStart(2, "0");

  const goalSeconds = goalHours * 3600;
  const goalPct = Math.min(100, (todaySeconds / goalSeconds) * 100);

  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-teal" strokeWidth={2} />
          <h3 className="font-display text-sm font-bold text-text">Study Timer</h3>
        </div>
        <div className="flex rounded-lg border border-border p-0.5 text-[11px]">
          <button
            onClick={() => {
              setMode("pomodoro");
              setRunning(false);
            }}
            className={`rounded-md px-2 py-1 font-medium transition-colors ${
              mode === "pomodoro" ? "bg-teal-dim text-teal" : "text-text-dim"
            }`}
          >
            Pomodoro
          </button>
          <button
            onClick={() => {
              setMode("stopwatch");
              setRunning(false);
            }}
            className={`rounded-md px-2 py-1 font-medium transition-colors ${
              mode === "stopwatch" ? "bg-teal-dim text-teal" : "text-text-dim"
            }`}
          >
            Stopwatch
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center py-2">
        <span className="font-mono tabular text-4xl font-bold text-text">
          {mm}:{ss}
        </span>
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={handleToggle}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-teal text-bg transition-transform hover:scale-105 active:scale-95"
            aria-label={running ? "Pause" : "Start"}
          >
            {running ? <Pause className="h-5 w-5" fill="currentColor" /> : <Play className="h-5 w-5 ml-0.5" fill="currentColor" />}
          </button>
          <button
            onClick={handleReset}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-dim transition-colors hover:text-text"
            aria-label="Reset"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-text-dim">Today&apos;s study goal</span>
          <span className="font-mono text-text">
            {(todaySeconds / 3600).toFixed(1)}h / {goalHours}h
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-panel-2">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal to-teal/60 transition-all duration-700"
            style={{ width: `${goalPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
