"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppShell from "@/components/AppShell";
import { plannerData } from "@/data/planner";
import { formatDateLong, formatDateShort, getMissionDayNumber } from "@/lib/dates";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import {
  CalendarDays,
  ChevronDown,
  BookOpen,
  Dumbbell,
  RotateCcw as RevisionIcon,
  ClipboardCheck,
  Coffee,
  Flag,
} from "lucide-react";
import { PlannerSlot } from "@/types";

const TYPE_META: Record<PlannerSlot["type"], { icon: typeof BookOpen; color: string }> = {
  theory: { icon: BookOpen, color: "var(--teal)" },
  practice: { icon: Dumbbell, color: "var(--gold)" },
  revision: { icon: RevisionIcon, color: "var(--coral)" },
  test: { icon: ClipboardCheck, color: "var(--coral)" },
  break: { icon: Coffee, color: "var(--text-dim)" },
};

export default function PlannerPage() {
  const missionDay = getMissionDayNumber();
  const [openDay, setOpenDay] = useState<number>(missionDay);
  const [completedDays, setCompletedDays] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const stored = readStorage<Record<number, boolean>>(STORAGE_KEYS.plannerCompleted, {});
    setCompletedDays(stored);
  }, []);

  const markDayDone = (day: number) => {
    setCompletedDays((prev) => {
      const next = { ...prev, [day]: !prev[day] };
      writeStorage(STORAGE_KEYS.plannerCompleted, next);
      return next;
    });
  };

  const totalDone = Object.values(completedDays).filter(Boolean).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-teal" strokeWidth={2} />
            <h1 className="font-display text-2xl font-bold text-text">38-Day Study Planner</h1>
          </div>
          <div className="glass rounded-lg px-3 py-1.5 font-mono text-xs text-text-dim">
            <span className="text-teal font-semibold">{totalDone}</span> / 38 days completed
          </div>
        </div>
        <p className="text-sm text-text-dim -mt-4">
          July 9 → August 15, 2026. Today is Mission Day {missionDay}.
        </p>

        <div className="space-y-3">
          {plannerData.map((day) => {
            const isOpen = openDay === day.day;
            const isToday = day.day === missionDay;
            const isPast = day.day < missionDay;
            const isDone = !!completedDays[day.day];

            return (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(day.day * 0.01, 0.3) }}
                className={`overflow-hidden rounded-2xl border ${
                  isToday ? "border-teal/40 glass-strong" : "border-border glass"
                }`}
              >
                <button
                  onClick={() => setOpenDay(isOpen ? -1 : day.day)}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:gap-4"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isToday
                        ? "bg-teal text-bg"
                        : isDone
                        ? "bg-teal-dim text-teal"
                        : "bg-panel-2 text-text-dim"
                    }`}
                  >
                    <span className="text-[9px] leading-none opacity-70">DAY</span>
                    <span className="leading-none">{day.day}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-text truncate">{day.focus}</span>
                      {isToday && (
                        <span className="shrink-0 rounded-full bg-teal/15 px-2 py-0.5 font-mono text-[9px] font-bold text-teal">
                          TODAY
                        </span>
                      )}
                      {day.milestone && (
                        <span className="shrink-0 flex items-center gap-1 rounded-full bg-gold/10 px-2 py-0.5 font-mono text-[9px] font-bold text-gold">
                          <Flag className="h-2.5 w-2.5" /> {day.milestone}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-text-dim">
                      {day.weekday}, {formatDateShort(day.date)}
                      {isPast && !isDone && " · missed check-in"}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="h-4 w-4 text-text-dim" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border px-4 py-4">
                        <p className="mb-3 text-xs text-text-dim">{formatDateLong(day.date)}</p>
                        <ol className="space-y-2.5">
                          {day.slots.map((slot, idx) => {
                            const meta = TYPE_META[slot.type];
                            const Icon = meta.icon;
                            return (
                              <li key={idx} className="flex items-start gap-3">
                                <span
                                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                                  style={{
                                    background: `color-mix(in srgb, ${meta.color} 15%, transparent)`,
                                  }}
                                >
                                  <Icon className="h-3.5 w-3.5" style={{ color: meta.color }} strokeWidth={2} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-mono text-[10px] text-text-dim">
                                    {slot.time}
                                  </span>
                                  <span className="text-sm text-text">{slot.task}</span>
                                </span>
                              </li>
                            );
                          })}
                        </ol>
                        <button
                          onClick={() => markDayDone(day.day)}
                          className={`mt-4 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isDone
                              ? "bg-teal-dim text-teal border border-teal/30"
                              : "bg-panel-2 text-text-dim border border-border hover:text-text"
                          }`}
                        >
                          {isDone ? "✓ Day marked complete" : "Mark day complete"}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
