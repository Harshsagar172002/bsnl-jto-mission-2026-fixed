"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppShell from "@/components/AppShell";
import { flashcardData } from "@/data/flashcards";
import { MCQSubject } from "@/types";
import { BookOpenCheck, RotateCw, ChevronLeft, ChevronRight } from "lucide-react";

const SUBJECTS: (MCQSubject | "All")[] = [
  "All",
  "DS",
  "DBMS",
  "OS",
  "CN",
  "COA",
  "OOPs",
  "Telecom",
  "TOC",
  "Quant",
  "DE",
];

export default function FormulaBookPage() {
  const [subject, setSubject] = useState<MCQSubject | "All">("All");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(
    () => (subject === "All" ? flashcardData : flashcardData.filter((f) => f.subject === subject)),
    [subject]
  );

  const card = filtered[index % filtered.length];

  const changeSubject = (s: MCQSubject | "All") => {
    setSubject(s);
    setIndex(0);
    setFlipped(false);
  };

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % filtered.length);
  };
  const prev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + filtered.length) % filtered.length);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-teal" strokeWidth={2} />
          <h1 className="font-display text-2xl font-bold text-text">Formula Book & Flashcards</h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              onClick={() => changeSubject(s)}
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

        {card ? (
          <div>
            <div
              className="relative mx-auto h-72 w-full cursor-pointer [perspective:1200px]"
              onClick={() => setFlipped((f) => !f)}
            >
              <motion.div
                className="relative h-full w-full [transform-style:preserve-3d]"
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Front */}
                <div className="glass-strong absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-8 text-center [backface-visibility:hidden]">
                  <span className="mb-3 rounded-md bg-teal-dim px-2 py-0.5 font-mono text-[10px] font-bold text-teal">
                    {card.subject}
                  </span>
                  <p className="font-display text-lg font-bold text-text">{card.front}</p>
                  <span className="mt-4 text-xs text-text-faint">Tap to flip</span>
                </div>
                {/* Back */}
                <div
                  className="glass-strong absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-teal/30 p-8 text-center [backface-visibility:hidden]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <p className="text-sm leading-relaxed text-text">{card.back}</p>
                  <span className="mt-4 text-xs text-text-faint">Tap to flip back</span>
                </div>
              </motion.div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-dim hover:text-text"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setFlipped((f) => !f)}
                className="flex items-center gap-1.5 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-bg"
              >
                <RotateCw className="h-4 w-4" /> Flip
              </button>
              <button
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-dim hover:text-text"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-center font-mono text-xs text-text-dim">
              {(index % filtered.length) + 1} / {filtered.length}
            </p>
          </div>
        ) : (
          <div className="glass rounded-2xl p-8 text-center text-text-dim">
            No flashcards for this subject yet.
          </div>
        )}
      </div>
    </AppShell>
  );
}
