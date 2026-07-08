"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import { syllabusData } from "@/data/syllabus";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import { NotebookText, Save, Search } from "lucide-react";

type NotesState = Record<string, string>; // topicId -> markdown text

const SEED_NOTES: NotesState = {
  ds: `# Data Structures — Quick Notes

- **Array**: O(1) access, O(n) insert/delete (except end)
- **Linked List**: O(1) insert/delete at head, O(n) search
- **BST**: average O(log n), worst O(n) if unbalanced — use AVL/Red-Black for guarantees
- **Heap**: build in O(n), extract-min/max in O(log n)

## Common gotchas
- Heap build is O(n), *not* O(n log n) — a classic trap in GATE-style MCQs.
- Circular queue avoids the "false full" problem of a simple array queue.`,
  dbms: `# DBMS — Normalization Cheat Sheet

1. **1NF** — atomic values, no repeating groups
2. **2NF** — 1NF + no partial dependency on a composite key
3. **3NF** — 2NF + no transitive dependency
4. **BCNF** — every determinant is a candidate key

## ACID
- **A**tomicity — all or nothing
- **C**onsistency — valid state to valid state
- **I**solation — concurrent transactions don't interfere
- **D**urability — committed data survives crashes`,
  os: `# Operating Systems — Scheduling & Memory

## CPU Scheduling
| Algorithm | Preemptive? | Starvation risk |
|---|---|---|
| FCFS | No | Low |
| SJF | Optional | High (long jobs) |
| Round Robin | Yes | Low |
| Priority | Optional | High (low priority) |

## Page Replacement
- **FIFO** — simple, suffers Belady's Anomaly
- **LRU** — good approximation of optimal, needs extra bookkeeping
- **Optimal** — theoretical best, not implementable in practice`,
  telecom: `# Telecom Awareness — BSNL Essentials

- BSNL incorporated **1 Oct 2000**, took over DTS + DTO operations
- Regulator: **TRAI** (Telecom Regulatory Authority of India)
- Policy body: **DoT** (Department of Telecommunications)
- Generations: 1G (analog voice) → 2G (digital, GPRS/EDGE) → 3G (mobile data) → 4G (LTE, all-IP) → 5G (low latency, high throughput)`,
};

export default function NotesPage() {
  const allTopics = useMemo(
    () => syllabusData.flatMap((s) => s.topics.map((t) => ({ ...t, streamLabel: s.label }))),
    []
  );

  const [notes, setNotes] = useState<NotesState>({});
  const [activeTopic, setActiveTopic] = useState<string>("ds");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = readStorage<NotesState | null>(STORAGE_KEYS.notesState, null);
    setNotes(stored ?? SEED_NOTES);
  }, []);

  const filteredTopics = allTopics.filter((t) =>
    t.title.toLowerCase().includes(query.toLowerCase())
  );

  const activeContent = notes[activeTopic] ?? "";

  const handleChange = (value: string) => {
    setNotes((prev) => {
      const next = { ...prev, [activeTopic]: value };
      return next;
    });
    setSaved(false);
  };

  const handleSave = () => {
    writeStorage(STORAGE_KEYS.notesState, notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center gap-2">
          <NotebookText className="h-5 w-5 text-teal" strokeWidth={2} />
          <h1 className="font-display text-2xl font-bold text-text">Notes</h1>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          <div className="glass rounded-2xl p-3">
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5">
              <Search className="h-3.5 w-3.5 text-text-dim" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics..."
                className="w-full bg-transparent text-xs text-text placeholder:text-text-faint outline-none"
              />
            </div>
            <div className="max-h-[60vh] space-y-0.5 overflow-y-auto">
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setActiveTopic(topic.id)}
                  className={`block w-full truncate rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    activeTopic === topic.id
                      ? "bg-teal-dim text-teal font-medium"
                      : "text-text-dim hover:bg-panel-2/60 hover:text-text"
                  }`}
                >
                  {topic.title}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeTopic}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="glass rounded-2xl p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-text">
                {allTopics.find((t) => t.id === activeTopic)?.title ?? "Notes"}
              </h2>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 rounded-lg bg-teal px-3 py-1.5 text-xs font-semibold text-bg"
              >
                <Save className="h-3.5 w-3.5" /> {saved ? "Saved ✓" : "Save"}
              </button>
            </div>
            <textarea
              value={activeContent}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Write your notes in Markdown for this topic..."
              className="h-[50vh] w-full resize-none rounded-xl border border-border bg-panel-2/40 p-4 font-mono text-sm text-text outline-none focus:border-teal/40"
            />
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}
