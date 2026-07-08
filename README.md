# BSNL JTO Mission 2026 — Harsh's Exam Command Center

A premium, dark-mode-first exam preparation dashboard, study planner, and mock test engine for the BSNL Junior Telecom Officer (DR) Exam — CSE track + General Ability.

Target exam date: **August 15, 2026** · Candidate: **Harsh** (SC, B.Tech AKTU, New Delhi center)

## Features

- **Dashboard** — live countdown to exam day, mission-day tracker, syllabus completion rings, weak-topic warnings, today's checklist, and a Pomodoro/stopwatch study timer
- **Study Planner** — full 38-day day-by-day schedule (July 9 → Aug 15, 2026) with expandable time slots and completion tracking
- **Syllabus Tracker** — interactive tree view across Stream I (C/C++, OOPs, DS, Algorithms), Stream II (DBMS, OS, CN, Digital Electronics, Microprocessors, COA, Software Eng, TOC, Compiler Design, Web Tech), and General Ability (Quant, Reasoning, English, GK, Telecom) — with per-subtopic complete/bookmark toggles
- **Notes** — Markdown notes editor per syllabus topic, autosaved to your browser
- **MCQ Practice** — untimed, subject-filterable question bank with instant feedback and explanations
- **Mock Test** — full CBT simulation: 20 questions, 30-minute timer, question palette (answered / marked / not visited), BSNL-style negative marking, auto-submit, and a results screen with subject-wise breakdown
- **Formula Book** — flip-card flashcards organized by subject
- **Analytics** — radar chart of priority-topic coverage, subject-wise accuracy bar chart, and score trend line across mock attempts (Recharts)

All progress (syllabus completion, notes, checklist, streak, study hours, mock test history) is stored in your browser's `localStorage` — nothing leaves your machine, and there's no backend or login.

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (animation)
- Recharts (analytics charts)
- lucide-react (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects straight to `/dashboard`.

### Production build

```bash
npm run build
npm run start
```

## Project Structure

```
app/
  dashboard/       Comprehensive state dashboard
  syllabus/         Interactive tree-view trackers
  planner/          38-day calendar schedule
  notes/            Markdown notes per topic
  mcq/              Untimed MCQ practice engine
  mock-test/        Full CBT simulation mode
  analytics/        Performance & weakness charts
  formula-book/     Flashcards / cheat sheets
components/          Sidebar, Navbar, ProgressCard, StudyTimer, MCQCard, QuestionPalette, etc.
data/                syllabus.ts, planner.ts, mcqs.ts, flashcards.ts
lib/                 localStorage helpers, date/countdown utils, syllabus-progress hook
types/               Shared TypeScript interfaces
```

## Customizing

- **Syllabus content / priorities** — edit `data/syllabus.ts`
- **Daily planner targets** — edit the `FOCUS_ROTATION` array in `data/planner.ts` (the 38 dates are generated automatically from `MISSION_START_DATE`)
- **MCQ bank** — add more questions to `data/mcqs.ts` (each needs a unique `id`)
- **Flashcards** — add to `data/flashcards.ts`
- **Exam date / mission start** — change `EXAM_DATE` and `MISSION_START_DATE` in `data/planner.ts`
- **Colors / fonts** — CSS variables live at the top of `app/globals.css` (teal `--teal`, coral `--coral`, gold `--gold` accents on a near-black `--bg`)

## Notes on fonts

This build uses system font stacks (no Google Fonts network call) so it builds reliably in any environment, including offline/sandboxed ones. If you want the originally-planned Space Grotesk / Inter / JetBrains Mono pairing and have network access to Google Fonts, swap the `font-family` values in `app/globals.css` and reintroduce `next/font/google` in `app/layout.tsx`.
