"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import MCQCard from "@/components/MCQCard";
import { mcqData } from "@/data/mcqs";
import { MCQSubject } from "@/types";
import { ListChecks, ChevronLeft, ChevronRight, Shuffle } from "lucide-react";

const SUBJECTS: (MCQSubject | "All")[] = [
  "All",
  "DS",
  "OOPs",
  "DBMS",
  "OS",
  "CN",
  "DE",
  "MP",
  "COA",
  "SE",
  "TOC",
  "CD",
  "WT",
  "Quant",
  "Reasoning",
  "English",
  "GK",
  "Telecom",
];

export default function MCQPracticePage() {
  const [subject, setSubject] = useState<MCQSubject | "All">("All");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);

  const filtered = useMemo(() => {
    return subject === "All" ? mcqData : mcqData.filter((q) => q.subject === subject);
  }, [subject]);

  const current = filtered[index % filtered.length];
  const selected = current ? answers[current.id] ?? null : null;
  const revealed = selected !== null;

  const handleSelect = (optionIndex: number) => {
    if (!current || revealed) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optionIndex }));
    setAttemptedCount((c) => c + 1);
    if (optionIndex === current.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const goNext = () => setIndex((i) => (i + 1) % filtered.length);
  const goPrev = () => setIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const shuffle = () => setIndex(Math.floor(Math.random() * filtered.length));

  const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-teal" strokeWidth={2} />
            <h1 className="font-display text-2xl font-bold text-text">MCQ Practice</h1>
          </div>
          <div className="glass rounded-lg px-3 py-1.5 font-mono text-xs text-text-dim">
            Session accuracy: <span className="text-teal font-semibold">{accuracy}%</span> (
            {correctCount}/{attemptedCount})
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setSubject(s);
                setIndex(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                subject === s
                  ? "bg-teal text-bg"
                  : "border border-border text-text-dim hover:text-text"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {current ? (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
          >
            <MCQCard
              question={current}
              index={index}
              total={filtered.length}
              selected={selected}
              revealed={revealed}
              onSelect={handleSelect}
            />
          </motion.div>
        ) : (
          <div className="glass rounded-2xl p-8 text-center text-text-dim">
            No questions available for this subject yet.
          </div>
        )}

        <div className="flex items-center justify-between">
          <button
            onClick={goPrev}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-dim transition-colors hover:text-text"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>
          <button
            onClick={shuffle}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-dim transition-colors hover:text-text"
          >
            <Shuffle className="h-4 w-4" /> Shuffle
          </button>
          <button
            onClick={goNext}
            className="flex items-center gap-1.5 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-95"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </AppShell>
  );
}
