"use client";

import { useEffect, useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { PlannerDay } from "@/types";

interface ChecklistState {
  date: string;
  checked: Record<number, boolean>;
}

export default function TodayChecklist({ day }: { day: PlannerDay }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const stored = readStorage<ChecklistState | null>(STORAGE_KEYS.todayChecklist, null);
    if (stored && stored.date === day.date) {
      setChecked(stored.checked);
    } else {
      setChecked({});
    }
  }, [day.date]);

  const toggle = (idx: number) => {
    setChecked((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      writeStorage<ChecklistState>(STORAGE_KEYS.todayChecklist, { date: day.date, checked: next });
      return next;
    });
  };

  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold text-text">Today&apos;s Target</h3>
        <span className="font-mono text-xs text-text-dim">
          {doneCount}/{day.slots.length}
        </span>
      </div>
      <ul className="space-y-2">
        {day.slots.map((slot, idx) => {
          const isChecked = !!checked[idx];
          return (
            <li key={idx}>
              <button
                onClick={() => toggle(idx)}
                className="flex w-full items-start gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-panel-2/50"
              >
                <span className="mt-0.5 shrink-0">
                  <AnimatePresence mode="wait" initial={false}>
                    {isChecked ? (
                      <motion.span
                        key="checked"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                      >
                        <CheckSquare className="h-4 w-4 text-teal" strokeWidth={2} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="unchecked"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                      >
                        <Square className="h-4 w-4 text-text-faint" strokeWidth={2} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] text-text-dim">{slot.time}</span>
                  <span
                    className={`block text-sm ${
                      isChecked ? "text-text-faint line-through" : "text-text"
                    }`}
                  >
                    {slot.task}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
