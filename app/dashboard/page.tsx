"use client";

import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import { CircularProgress } from "@/components/ProgressCard";
import WeakTopicsCard from "@/components/WeakTopicsCard";
import TodayChecklist from "@/components/TodayChecklist";
import StudyTimer from "@/components/StudyTimer";
import { useSyllabusProgress } from "@/lib/useSyllabusProgress";
import { plannerData } from "@/data/planner";
import { getCountdown, getMissionDayNumber, formatDateLong } from "@/lib/dates";
import { syllabusData } from "@/data/syllabus";
import { ArrowRight, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { getStreamPercent, getWeakTopics, hydrated } = useSyllabusProgress();
  const countdown = getCountdown();
  const missionDay = getMissionDayNumber();
  const todayPlan = plannerData[Math.min(missionDay - 1, plannerData.length - 1)];

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Mission strip hero */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass-strong relative overflow-hidden rounded-2xl px-6 py-7 lg:px-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-coral/5 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-teal">
                Mission Day {missionDay} of 38
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-text lg:text-3xl">
                Welcome back, Harsh.
              </h1>
              <p className="mt-1.5 text-sm text-text-dim">
                BSNL JTO (DR) Exam · {formatDateLong("2026-08-15")} · New Delhi Center · CSE Track
              </p>
            </div>

            <div className="flex items-end gap-1.5">
              {[
                { v: countdown.days, l: "Days" },
                { v: countdown.hours, l: "Hrs" },
                { v: countdown.minutes, l: "Min" },
                { v: countdown.seconds, l: "Sec" },
              ].map((u, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="flex flex-col items-center rounded-xl border border-coral/25 bg-coral-dim px-3.5 py-2.5">
                    <span className="font-mono tabular text-2xl font-bold text-coral lg:text-3xl">
                      {String(u.v).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-coral/70">
                      {u.l}
                    </span>
                  </div>
                  {i < 3 && <span className="pb-4 text-coral/30">:</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="circuit-divider relative my-5" />

          <div className="relative flex flex-wrap gap-x-8 gap-y-3">
            {syllabusData.map((stream) => (
              <div key={stream.key} className="min-w-[160px] flex-1">
                <LinearRail
                  label={stream.label}
                  percent={hydrated ? getStreamPercent(stream) : 0}
                />
              </div>
            ))}
          </div>
        </motion.section>

        {/* Widget grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-teal" strokeWidth={2} />
                  <h3 className="font-display text-sm font-bold text-text">
                    Overall Syllabus Completion
                  </h3>
                </div>
                <Link
                  href="/syllabus"
                  className="flex items-center gap-1 text-xs text-teal hover:underline"
                >
                  View syllabus <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="flex flex-wrap justify-around gap-6 py-2">
                {syllabusData.map((stream) => (
                  <CircularProgress
                    key={stream.key}
                    value={hydrated ? getStreamPercent(stream) : 0}
                    label={stream.label.replace("Engineering ", "")}
                    color={
                      stream.key === "streamI"
                        ? "var(--teal)"
                        : stream.key === "streamII"
                        ? "var(--gold)"
                        : "var(--coral)"
                    }
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <WeakTopicsCard topics={hydrated ? getWeakTopics() : []} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="glass rounded-2xl p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-teal" strokeWidth={2} />
                  <h3 className="font-display text-sm font-bold text-text">
                    Day {missionDay} Focus — {todayPlan.focus}
                  </h3>
                </div>
                <Link
                  href="/planner"
                  className="flex items-center gap-1 text-xs text-teal hover:underline"
                >
                  Full planner <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              {todayPlan.milestone && (
                <span className="mb-2 inline-block rounded-md bg-gold/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-gold border border-gold/25">
                  {todayPlan.milestone}
                </span>
              )}
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <StudyTimer goalHours={5} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <TodayChecklist day={todayPlan} />
            </motion.div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function LinearRail({ label, percent }: { label: string; percent: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="text-text-dim">{label}</span>
        <span className="font-mono font-semibold text-text">{Math.round(percent)}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-panel-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal to-teal/50 transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
