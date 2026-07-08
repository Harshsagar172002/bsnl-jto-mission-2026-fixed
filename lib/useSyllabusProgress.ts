"use client";

import { useEffect, useState, useCallback } from "react";
import { syllabusData } from "@/data/syllabus";
import { SyllabusStream, StreamKey } from "@/types";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";

export type ProgressMap = Record<string, boolean>; // subtopic id -> completed
export type BookmarkMap = Record<string, boolean>;

interface StoredProgress {
  completed: ProgressMap;
  bookmarked: BookmarkMap;
}

const DEFAULT_PROGRESS: StoredProgress = { completed: {}, bookmarked: {} };

// Seed defaults matching the dashboard spec: 35% Stream I, 28% Stream II, 42% GA
function seedDefaults(): StoredProgress {
  const completed: ProgressMap = {};
  const targets: Record<StreamKey, number> = {
    streamI: 0.35,
    streamII: 0.28,
    generalAbility: 0.42,
  };

  syllabusData.forEach((stream) => {
    const allSubtopics = stream.topics.flatMap((t) => t.subtopics);
    const targetCount = Math.round(allSubtopics.length * targets[stream.key]);
    allSubtopics.slice(0, targetCount).forEach((s) => {
      completed[s.id] = true;
    });
  });

  return { completed, bookmarked: {} };
}

export function useSyllabusProgress() {
  const [progress, setProgress] = useState<StoredProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const existing = readStorage<StoredProgress | null>(STORAGE_KEYS.syllabusProgress, null);
    if (existing) {
      setProgress(existing);
    } else {
      const seeded = seedDefaults();
      setProgress(seeded);
      writeStorage(STORAGE_KEYS.syllabusProgress, seeded);
    }
    setHydrated(true);
  }, []);

  const toggleCompleted = useCallback((subtopicId: string) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        completed: { ...prev.completed, [subtopicId]: !prev.completed[subtopicId] },
      };
      writeStorage(STORAGE_KEYS.syllabusProgress, next);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((subtopicId: string) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        bookmarked: { ...prev.bookmarked, [subtopicId]: !prev.bookmarked[subtopicId] },
      };
      writeStorage(STORAGE_KEYS.syllabusProgress, next);
      return next;
    });
  }, []);

  const getStreamPercent = useCallback(
    (stream: SyllabusStream) => {
      const allSubtopics = stream.topics.flatMap((t) => t.subtopics);
      if (allSubtopics.length === 0) return 0;
      const done = allSubtopics.filter((s) => progress.completed[s.id]).length;
      return (done / allSubtopics.length) * 100;
    },
    [progress]
  );

  const getTopicPercent = useCallback(
    (subtopics: { id: string }[]) => {
      if (subtopics.length === 0) return 0;
      const done = subtopics.filter((s) => progress.completed[s.id]).length;
      return (done / subtopics.length) * 100;
    },
    [progress]
  );

  const getOverallPercent = useCallback(() => {
    const all = syllabusData.flatMap((s) => s.topics.flatMap((t) => t.subtopics));
    if (all.length === 0) return 0;
    const done = all.filter((s) => progress.completed[s.id]).length;
    return (done / all.length) * 100;
  }, [progress]);

  const getWeakTopics = useCallback(() => {
    // Priority topics (4-5) with less than 50% completion
    const weak: { streamLabel: string; topicTitle: string; priority: number; percent: number }[] = [];
    syllabusData.forEach((stream) => {
      stream.topics.forEach((topic) => {
        if (topic.priority >= 4) {
          const pct = getTopicPercent(topic.subtopics);
          if (pct < 50) {
            weak.push({
              streamLabel: stream.label,
              topicTitle: topic.title,
              priority: topic.priority,
              percent: pct,
            });
          }
        }
      });
    });
    return weak.sort((a, b) => b.priority - a.priority || a.percent - b.percent);
  }, [getTopicPercent]);

  return {
    progress,
    hydrated,
    toggleCompleted,
    toggleBookmark,
    getStreamPercent,
    getTopicPercent,
    getOverallPercent,
    getWeakTopics,
  };
}
