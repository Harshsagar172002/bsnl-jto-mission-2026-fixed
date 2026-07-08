"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  Legend,
} from "recharts";
import AppShell from "@/components/AppShell";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import { MockAttempt } from "@/types";
import { useSyllabusProgress } from "@/lib/useSyllabusProgress";
import { syllabusData } from "@/data/syllabus";
import { BarChart3, TrendingUp, Target } from "lucide-react";

export default function AnalyticsPage() {
  const [attempts, setAttempts] = useState<MockAttempt[]>([]);
  const { getTopicPercent, hydrated } = useSyllabusProgress();

  useEffect(() => {
    setAttempts(readStorage<MockAttempt[]>(STORAGE_KEYS.mockAttempts, []));
  }, []);

  const priorityTopics = syllabusData
    .flatMap((s) => s.topics)
    .filter((t) => t.priority >= 4);

  const radarData = priorityTopics.map((t) => ({
    topic: t.title.length > 14 ? t.title.slice(0, 14) + "…" : t.title,
    completion: hydrated ? Math.round(getTopicPercent(t.subtopics)) : 0,
  }));

  const subjectTotals: Record<string, { attempted: number; correct: number }> = {};
  attempts.forEach((a) => {
    Object.entries(a.subjectBreakdown).forEach(([subj, stats]) => {
      if (!subjectTotals[subj]) subjectTotals[subj] = { attempted: 0, correct: 0 };
      subjectTotals[subj].attempted += stats.attempted;
      subjectTotals[subj].correct += stats.correct;
    });
  });

  const barData = Object.entries(subjectTotals).map(([subject, stats]) => ({
    subject,
    accuracy: stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0,
  }));

  const trendData = attempts.map((a, i) => ({
    attempt: `#${i + 1}`,
    score: a.score,
    accuracy: a.attempted > 0 ? Math.round((a.correct / a.attempted) * 100) : 0,
  }));

  const avgAccuracy =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + (a.attempted > 0 ? a.correct / a.attempted : 0), 0) /
            attempts.length *
            100
        )
      : 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-teal" strokeWidth={2} />
          <h1 className="font-display text-2xl font-bold text-text">Performance Analytics</h1>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="Mock Tests Taken" value={String(attempts.length)} icon={Target} />
          <StatCard label="Avg Accuracy" value={`${avgAccuracy}%`} icon={TrendingUp} />
          <StatCard
            label="Best Score"
            value={attempts.length ? String(Math.max(...attempts.map((a) => a.score))) : "—"}
            icon={TrendingUp}
          />
          <StatCard
            label="Priority Topics Tracked"
            value={String(priorityTopics.length)}
            icon={Target}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass rounded-2xl p-5">
            <h3 className="mb-4 font-display text-sm font-bold text-text">
              Priority Topic Coverage (P4-P5)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="topic" tick={{ fill: "var(--text-dim)", fontSize: 10 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fill: "var(--text-faint)", fontSize: 9 }} />
                <Radar
                  dataKey="completion"
                  stroke="var(--teal)"
                  fill="var(--teal)"
                  fillOpacity={0.25}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--panel)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass rounded-2xl p-5">
            <h3 className="mb-4 font-display text-sm font-bold text-text">
              Subject-wise Accuracy (Mock Tests)
            </h3>
            {barData.length === 0 ? (
              <div className="flex h-[300px] items-center justify-center text-sm text-text-dim">
                Take a mock test to see subject-wise accuracy here.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="subject" tick={{ fill: "var(--text-dim)", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--text-dim)", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "var(--panel)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="accuracy" fill="var(--teal)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h3 className="mb-4 font-display text-sm font-bold text-text">Score Trend Across Attempts</h3>
          {trendData.length === 0 ? (
            <div className="flex h-[260px] items-center justify-center text-sm text-text-dim">
              No mock attempts yet — your trend line will appear after your first test.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="attempt" tick={{ fill: "var(--text-dim)", fontSize: 11 }} />
                <YAxis tick={{ fill: "var(--text-dim)", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--panel)",
                    border: "1px solid var(--border-strong)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="score" stroke="var(--teal)" strokeWidth={2} />
                <Line type="monotone" dataKey="accuracy" stroke="var(--gold)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </AppShell>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Target;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <Icon className="mb-2 h-4 w-4 text-teal" strokeWidth={2} />
      <p className="font-display text-xl font-bold text-text">{value}</p>
      <p className="text-[11px] text-text-dim">{label}</p>
    </div>
  );
}
