"use client";

// Generic, SSR-safe localStorage helpers used across the app.

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export const STORAGE_KEYS = {
  syllabusProgress: "bsnl-jto:syllabus-progress",
  todayChecklist: "bsnl-jto:today-checklist",
  studyHoursLog: "bsnl-jto:study-hours-log",
  streak: "bsnl-jto:streak",
  mockAttempts: "bsnl-jto:mock-attempts",
  flashcardProgress: "bsnl-jto:flashcard-progress",
  plannerCompleted: "bsnl-jto:planner-completed",
  notesState: "bsnl-jto:notes-state",
} as const;
