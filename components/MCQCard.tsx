"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import { MCQ } from "@/types";

interface MCQCardProps {
  question: MCQ;
  index: number;
  total: number;
  selected: number | null;
  revealed: boolean;
  onSelect: (optionIndex: number) => void;
}

const DIFFICULTY_COLOR: Record<MCQ["difficulty"], string> = {
  Easy: "var(--teal)",
  Medium: "var(--gold)",
  Hard: "var(--coral)",
};

export default function MCQCard({ question, index, total, selected, revealed, onSelect }: MCQCardProps) {
  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-text-dim">
          Question {index + 1} / {total}
        </span>
        <span className="rounded-md bg-panel-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-text-dim">
          {question.subject}
        </span>
        <span
          className="rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold"
          style={{
            color: DIFFICULTY_COLOR[question.difficulty],
            background: `color-mix(in srgb, ${DIFFICULTY_COLOR[question.difficulty]} 15%, transparent)`,
          }}
        >
          {question.difficulty}
        </span>
      </div>

      <p className="mb-5 text-base font-medium leading-relaxed text-text">{question.question}</p>

      <div className="space-y-2.5">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctIndex;
          const isSelected = i === selected;

          let stateClass = "border-border hover:border-teal/30 hover:bg-panel-2/40";
          let icon = null;

          if (revealed) {
            if (isCorrect) {
              stateClass = "border-teal/40 bg-teal-dim";
              icon = <CheckCircle2 className="h-4 w-4 text-teal shrink-0" strokeWidth={2} />;
            } else if (isSelected && !isCorrect) {
              stateClass = "border-coral/40 bg-coral-dim";
              icon = <XCircle className="h-4 w-4 text-coral shrink-0" strokeWidth={2} />;
            } else {
              stateClass = "border-border opacity-50";
            }
          } else if (isSelected) {
            stateClass = "border-teal/40 bg-teal-dim";
          }

          return (
            <button
              key={i}
              onClick={() => !revealed && onSelect(i)}
              disabled={revealed}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${stateClass}`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[10px] text-text-dim">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="truncate text-text">{option}</span>
              </span>
              {icon}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 flex gap-2.5 rounded-xl border border-gold/20 bg-gold/5 px-4 py-3">
              <Lightbulb className="h-4 w-4 shrink-0 text-gold mt-0.5" strokeWidth={2} />
              <p className="text-sm text-text-dim">{question.explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
