export type Priority = 1 | 2 | 3 | 4 | 5;

export interface SubTopic {
  id: string;
  title: string;
  completed: boolean;
  bookmarked: boolean;
  notesViewed: boolean;
}

export interface SyllabusTopic {
  id: string;
  title: string;
  priority: Priority;
  subtopics: SubTopic[];
}

export type StreamKey = "streamI" | "streamII" | "generalAbility";

export interface SyllabusStream {
  key: StreamKey;
  label: string;
  description: string;
  topics: SyllabusTopic[];
}

export interface PlannerSlot {
  time: string;
  task: string;
  type: "theory" | "practice" | "revision" | "test" | "break";
}

export interface PlannerDay {
  day: number;
  date: string; // ISO yyyy-mm-dd
  weekday: string;
  focus: string;
  slots: PlannerSlot[];
  milestone?: string;
}

export type MCQSubject =
  | "DS"
  | "OOPs"
  | "DBMS"
  | "OS"
  | "CN"
  | "DE"
  | "MP"
  | "COA"
  | "SE"
  | "TOC"
  | "CD"
  | "WT"
  | "Quant"
  | "Reasoning"
  | "English"
  | "GK"
  | "Telecom";

export interface MCQ {
  id: string;
  subject: MCQSubject;
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface MockAttempt {
  id: string;
  date: string; // ISO
  mode: "practice" | "mock-test";
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  score: number;
  maxScore: number;
  timeTakenSec: number;
  subjectBreakdown: Record<string, { attempted: number; correct: number }>;
}

export interface FlashCard {
  id: string;
  subject: MCQSubject;
  front: string;
  back: string;
}
