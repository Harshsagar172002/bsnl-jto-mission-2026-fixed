"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import QuestionPalette, { QuestionState } from "@/components/QuestionPalette";
import { mcqData } from "@/data/mcqs";
import { MCQ, MockAttempt } from "@/types";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { Timer, Flag, CheckCircle2, Circle, RotateCcw } from "lucide-react";

const TEST_DURATION_SEC = 30 * 60; // 30 minute CBT simulation
const TEST_SIZE = 20;

function buildTestSet(): MCQ[] {
  const shuffled = [...mcqData].sort(() => Math.random() - 0.5);
  const picked = shuffled.slice(0, Math.min(TEST_SIZE, shuffled.length));
  // repeat if bank smaller than TEST_SIZE, still cap for demo integrity
  return picked;
}

type Phase = "intro" | "running" | "submitted";

export default function MockTestPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [testSet, setTestSet] = useState<MCQ[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [remaining, setRemaining] = useState(TEST_DURATION_SEC);
  const [result, setResult] = useState<MockAttempt | null>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    if (phase !== "running") return;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startTest = () => {
    const set = buildTestSet();
    setTestSet(set);
    setCurrent(0);
    setAnswers({});
    setMarked({});
    setVisited({ [set[0]?.id]: true });
    setRemaining(TEST_DURATION_SEC);
    startTimeRef.current = Date.now();
    setPhase("running");
  };

  const goTo = (idx: number) => {
    setCurrent(idx);
    const q = testSet[idx];
    if (q) setVisited((prev) => ({ ...prev, [q.id]: true }));
  };

  const selectAnswer = (optionIdx: number) => {
    const q = testSet[current];
    if (!q) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
  };

  const toggleMark = () => {
    const q = testSet[current];
    if (!q) return;
    setMarked((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
  };

  const clearResponse = () => {
    const q = testSet[current];
    if (!q) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[q.id];
      return next;
    });
  };

  function handleSubmit() {
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
    let correct = 0;
    let incorrect = 0;
    const subjectBreakdown: Record<string, { attempted: number; correct: number }> = {};

    testSet.forEach((q) => {
      const ans = answers[q.id];
      if (!subjectBreakdown[q.subject]) subjectBreakdown[q.subject] = { attempted: 0, correct: 0 };
      if (ans !== undefined) {
        subjectBreakdown[q.subject].attempted += 1;
        if (ans === q.correctIndex) {
          correct += 1;
          subjectBreakdown[q.subject].correct += 1;
        } else {
          incorrect += 1;
        }
      }
    });

    const attempted = correct + incorrect;
    const skipped = testSet.length - attempted;
    // BSNL-style: +1 correct, -1/3 negative marking
    const score = Math.max(0, correct - incorrect / 3);

    const attempt: MockAttempt = {
      id: `mock-${Date.now()}`,
      date: new Date().toISOString(),
      mode: "mock-test",
      totalQuestions: testSet.length,
      attempted,
      correct,
      incorrect,
      skipped,
      score: Math.round(score * 100) / 100,
      maxScore: testSet.length,
      timeTakenSec: timeTaken,
      subjectBreakdown,
    };

    const existing = readStorage<MockAttempt[]>(STORAGE_KEYS.mockAttempts, []);
    writeStorage(STORAGE_KEYS.mockAttempts, [...existing, attempt]);

    setResult(attempt);
    setPhase("submitted");
  }

  const states: QuestionState[] = useMemo(() => {
    return testSet.map((q) => {
      const isAnswered = answers[q.id] !== undefined;
      const isMarked = !!marked[q.id];
      const isVisited = !!visited[q.id];
      if (isAnswered && isMarked) return "answered-marked";
      if (isMarked) return "marked";
      if (isAnswered) return "answered";
      if (isVisited) return "not-answered";
      return "not-visited";
    });
  }, [testSet, answers, marked, visited]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const q = testSet[current];

  if (phase === "intro") {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl">
          <div className="glass-strong rounded-2xl p-8 text-center">
            <Timer className="mx-auto mb-4 h-10 w-10 text-teal" strokeWidth={1.5} />
            <h1 className="font-display text-2xl font-bold text-text">Full CBT Simulation Mode</h1>
            <p className="mt-2 text-sm text-text-dim">
              {TEST_SIZE} questions · {TEST_DURATION_SEC / 60} minutes · BSNL-style marking (+1 correct, −⅓ negative)
            </p>
            <ul className="mt-5 space-y-2 text-left text-sm text-text-dim">
              <li>• Navigate freely using the question palette</li>
              <li>• Mark questions for review, clear responses, or jump to any question</li>
              <li>• Auto-submits when the timer hits zero</li>
              <li>• Full subject-wise breakdown available after submission</li>
            </ul>
            <button
              onClick={startTest}
              className="mt-6 rounded-lg bg-teal px-6 py-2.5 font-semibold text-bg transition-transform hover:scale-[1.02] active:scale-95"
            >
              Start Mock Test
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  if (phase === "submitted" && result) {
    return (
      <AppShell>
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="glass-strong rounded-2xl p-8 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-teal" strokeWidth={1.5} />
            <h1 className="font-display text-2xl font-bold text-text">Test Submitted</h1>
            <p className="mt-1 text-sm text-text-dim">Here&apos;s how you did</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Score" value={`${result.score}/${result.maxScore}`} color="var(--teal)" />
              <Stat label="Correct" value={String(result.correct)} color="var(--teal)" />
              <Stat label="Incorrect" value={String(result.incorrect)} color="var(--coral)" />
              <Stat label="Skipped" value={String(result.skipped)} color="var(--text-dim)" />
            </div>

            <div className="mt-6 text-left">
              <h3 className="mb-2 font-display text-sm font-bold text-text">Subject-wise Breakdown</h3>
              <div className="space-y-2">
                {Object.entries(result.subjectBreakdown).map(([subject, stats]) => (
                  <div
                    key={subject}
                    className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                  >
                    <span className="font-mono text-xs text-text-dim">{subject}</span>
                    <span className="text-text">
                      {stats.correct}/{stats.attempted} correct
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setPhase("intro")}
              className="mt-6 flex items-center gap-2 mx-auto rounded-lg border border-border px-4 py-2 text-sm text-text-dim transition-colors hover:text-text"
            >
              <RotateCcw className="h-4 w-4" /> Take another mock test
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  if (!q) return null;

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-xl font-bold text-text">Mock Test — In Progress</h1>
          <div className="flex items-center gap-2 rounded-lg border border-coral/30 bg-coral-dim px-3 py-1.5">
            <Timer className="h-4 w-4 text-coral" strokeWidth={2} />
            <span className="font-mono tabular text-lg font-bold text-coral">
              {mm}:{ss}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="glass rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-text-dim">
                Question {current + 1} / {testSet.length}
              </span>
              <span className="rounded-md bg-panel-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-text-dim">
                {q.subject}
              </span>
            </div>
            <p className="mb-5 text-base font-medium leading-relaxed text-text">{q.question}</p>
            <div className="space-y-2.5">
              {q.options.map((opt, i) => {
                const isSelected = answers[q.id] === i;
                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(i)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      isSelected
                        ? "border-teal/40 bg-teal-dim"
                        : "border-border hover:border-teal/30 hover:bg-panel-2/40"
                    }`}
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border font-mono text-[10px] text-text-dim">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-text">{opt}</span>
                    {isSelected ? (
                      <CheckCircle2 className="ml-auto h-4 w-4 text-teal" />
                    ) : (
                      <Circle className="ml-auto h-4 w-4 text-transparent" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button
                onClick={() => goTo(Math.max(0, current - 1))}
                disabled={current === 0}
                className="rounded-lg border border-border px-3 py-2 text-sm text-text-dim disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={clearResponse}
                className="rounded-lg border border-border px-3 py-2 text-sm text-text-dim hover:text-text"
              >
                Clear response
              </button>
              <button
                onClick={toggleMark}
                className="flex items-center gap-1.5 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-sm text-gold"
              >
                <Flag className="h-3.5 w-3.5" /> {marked[q.id] ? "Unmark" : "Mark for review"}
              </button>
              <button
                onClick={() =>
                  current === testSet.length - 1 ? handleSubmit() : goTo(current + 1)
                }
                className="ml-auto rounded-lg bg-teal px-5 py-2 text-sm font-semibold text-bg"
              >
                {current === testSet.length - 1 ? "Submit Test" : "Save & Next"}
              </button>
            </div>
          </motion.div>

          <div className="space-y-4">
            <QuestionPalette states={states} current={current} onJump={goTo} />
            <button
              onClick={handleSubmit}
              className="w-full rounded-lg border border-coral/30 bg-coral-dim px-4 py-2.5 text-sm font-semibold text-coral"
            >
              Submit Test Now
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-panel-2/40 p-3">
      <p className="font-mono text-lg font-bold" style={{ color }}>
        {value}
      </p>
      <p className="text-[11px] text-text-dim">{label}</p>
    </div>
  );
}
