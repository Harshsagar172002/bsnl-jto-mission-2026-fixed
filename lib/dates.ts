import { EXAM_DATE, MISSION_START_DATE } from "@/data/planner";

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isPast: boolean;
}

export function getCountdown(target: Date = EXAM_DATE, now: Date = new Date()): Countdown {
  const totalMs = target.getTime() - now.getTime();
  const isPast = totalMs <= 0;
  const abs = Math.abs(totalMs);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);
  const seconds = Math.floor((abs / 1000) % 60);

  return { days, hours, minutes, seconds, totalMs, isPast };
}

export function getMissionDayNumber(now: Date = new Date()): number {
  const diffMs = now.getTime() - MISSION_START_DATE.getTime();
  const dayNum = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  if (dayNum < 1) return 1;
  if (dayNum > 38) return 38;
  return dayNum;
}

export function formatDateLong(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDateShort(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
