"use client";

import { AlertTriangle } from "lucide-react";
import Link from "next/link";

interface WeakTopic {
  streamLabel: string;
  topicTitle: string;
  priority: number;
  percent: number;
}

export default function WeakTopicsCard({ topics }: { topics: WeakTopic[] }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-coral" strokeWidth={2} />
        <h3 className="font-display text-sm font-bold text-text">Weak Topics — Needs Attention</h3>
      </div>
      {topics.length === 0 ? (
        <p className="text-sm text-text-dim">
          No high-priority gaps right now — every priority-4+ topic is at least half done. Keep it up.
        </p>
      ) : (
        <div className="space-y-2.5">
          {topics.slice(0, 5).map((t, i) => (
            <Link
              key={i}
              href="/syllabus"
              className="flex items-center justify-between rounded-lg border border-coral/15 bg-coral-dim px-3 py-2.5 transition-colors hover:border-coral/30"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text">{t.topicTitle}</p>
                <p className="text-[11px] text-text-dim">{t.streamLabel}</p>
              </div>
              <div className="ml-3 flex shrink-0 items-center gap-2">
                <span className="rounded-md bg-coral/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-coral">
                  P{t.priority}
                </span>
                <span className="font-mono text-xs text-text-dim">{Math.round(t.percent)}%</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
