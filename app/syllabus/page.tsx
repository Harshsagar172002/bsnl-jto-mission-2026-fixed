"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppShell from "@/components/AppShell";
import { LinearProgress } from "@/components/ProgressCard";
import { syllabusData } from "@/data/syllabus";
import { useSyllabusProgress } from "@/lib/useSyllabusProgress";
import { ChevronDown, CheckCircle2, Circle, Bookmark, ListTree } from "lucide-react";

const STREAM_COLORS: Record<string, string> = {
  streamI: "var(--teal)",
  streamII: "var(--gold)",
  generalAbility: "var(--coral)",
};

export default function SyllabusPage() {
  const { progress, hydrated, toggleCompleted, toggleBookmark, getStreamPercent, getTopicPercent } =
    useSyllabusProgress();
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({});

  const toggleOpen = (id: string) => {
    setOpenTopics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center gap-2">
          <ListTree className="h-5 w-5 text-teal" strokeWidth={2} />
          <h1 className="font-display text-2xl font-bold text-text">Syllabus Tracker</h1>
        </div>
        <p className="text-sm text-text-dim -mt-4">
          CSE Track + General Ability. Tap a topic to expand subtopics, check off what&apos;s done, and bookmark anything to revisit.
        </p>

        {syllabusData.map((stream, streamIdx) => (
          <motion.section
            key={stream.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: streamIdx * 0.05 }}
            className="glass rounded-2xl p-5"
          >
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-text">{stream.label}</h2>
                <p className="text-xs text-text-dim">{stream.description}</p>
              </div>
              <div className="w-full sm:w-48">
                <LinearProgress
                  value={hydrated ? getStreamPercent(stream) : 0}
                  color={STREAM_COLORS[stream.key]}
                />
              </div>
            </div>

            <div className="circuit-divider my-4" />

            <div className="space-y-2">
              {stream.topics.map((topic) => {
                const isOpen = !!openTopics[topic.id];
                const topicPct = hydrated ? getTopicPercent(topic.subtopics) : 0;
                return (
                  <div
                    key={topic.id}
                    className="rounded-xl border border-border bg-panel-2/40 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleOpen(topic.id)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left"
                    >
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="h-4 w-4 text-text-dim" />
                      </motion.span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-text">{topic.title}</span>
                          <span
                            className="shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold"
                            style={{
                              color: STREAM_COLORS[stream.key],
                              background: `color-mix(in srgb, ${STREAM_COLORS[stream.key]} 15%, transparent)`,
                            }}
                          >
                            P{topic.priority}
                          </span>
                        </span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-2 sm:flex">
                        <div className="w-24">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-panel">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${topicPct}%`,
                                background: STREAM_COLORS[stream.key],
                              }}
                            />
                          </div>
                        </div>
                        <span className="font-mono text-xs text-text-dim w-9 text-right">
                          {Math.round(topicPct)}%
                        </span>
                      </span>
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
                          <ul className="space-y-0.5 px-4 pb-3">
                            {topic.subtopics.map((sub) => {
                              const done = !!progress.completed[sub.id];
                              const bookmarked = !!progress.bookmarked[sub.id];
                              return (
                                <li
                                  key={sub.id}
                                  className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-panel/60"
                                >
                                  <button
                                    onClick={() => toggleCompleted(sub.id)}
                                    aria-label={done ? "Mark incomplete" : "Mark complete"}
                                    className="shrink-0"
                                  >
                                    {done ? (
                                      <CheckCircle2 className="h-4 w-4 text-teal" strokeWidth={2} />
                                    ) : (
                                      <Circle className="h-4 w-4 text-text-faint" strokeWidth={2} />
                                    )}
                                  </button>
                                  <span
                                    className={`min-w-0 flex-1 truncate text-sm ${
                                      done ? "text-text-faint line-through" : "text-text"
                                    }`}
                                  >
                                    {sub.title}
                                  </span>
                                  <button
                                    onClick={() => toggleBookmark(sub.id)}
                                    aria-label={bookmarked ? "Remove bookmark" : "Bookmark"}
                                    className="shrink-0"
                                  >
                                    <Bookmark
                                      className={`h-3.5 w-3.5 ${
                                        bookmarked ? "fill-gold text-gold" : "text-text-faint"
                                      }`}
                                      strokeWidth={2}
                                    />
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>
    </AppShell>
  );
}
