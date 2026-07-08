import { PlannerDay, PlannerSlot } from "@/types";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Rotation of subject focus areas across the 38-day cycle, weighted by priority
// (DBMS, OS, CN, DS = 5/5; OOPs, COA = 4/5) with GA + revision woven throughout.
const FOCUS_ROTATION: { focus: string; theory: string[]; mcqCount: number }[] = [
  { focus: "Data Structures — Linked Lists & Stacks", theory: ["Singly/doubly linked lists", "Stack applications & infix-postfix"], mcqCount: 60 },
  { focus: "Data Structures — Trees", theory: ["Binary trees & BST operations", "AVL rotations"], mcqCount: 60 },
  { focus: "DBMS — ER & Normalization", theory: ["ER modeling", "Normal forms 1NF–BCNF"], mcqCount: 65 },
  { focus: "Operating Systems — Process Scheduling", theory: ["CPU scheduling algorithms", "Context switching"], mcqCount: 65 },
  { focus: "Computer Networks — OSI/TCP-IP", theory: ["OSI 7 layers", "TCP/IP layer mapping"], mcqCount: 60 },
  { focus: "OOPs — Inheritance & Polymorphism", theory: ["Inheritance types", "Virtual functions"], mcqCount: 55 },
  { focus: "General Ability — Quant Sprint", theory: ["Percentage & profit-loss", "Time-speed-distance"], mcqCount: 50 },
  { focus: "Digital Electronics — Boolean Algebra", theory: ["K-map simplification", "Combinational circuits"], mcqCount: 50 },
  { focus: "COA — CPU & Pipelining", theory: ["Instruction cycle", "Pipeline hazards"], mcqCount: 55 },
  { focus: "DBMS — SQL & Transactions", theory: ["Joins & subqueries", "ACID & concurrency control"], mcqCount: 65 },
  { focus: "Operating Systems — Memory Management", theory: ["Paging & segmentation", "Page replacement algorithms"], mcqCount: 65 },
  { focus: "Computer Networks — Routing & Addressing", theory: ["Subnetting practice", "Routing protocols"], mcqCount: 60 },
  { focus: "Data Structures — Graphs", theory: ["BFS/DFS traversal", "Shortest path algorithms"], mcqCount: 60 },
  { focus: "Reasoning — Puzzles & Series", theory: ["Seating arrangement", "Coding-decoding"], mcqCount: 50 },
  { focus: "Telecom Awareness — BSNL & Generations", theory: ["BSNL/DoT structure", "2G to 5G evolution"], mcqCount: 45 },
  { focus: "OOPs — Templates & Exception Handling", theory: ["Generic programming", "Exception handling"], mcqCount: 50 },
  { focus: "TOC & Compiler Design Basics", theory: ["DFA/NFA construction", "Parsing techniques"], mcqCount: 45 },
  { focus: "DBMS — Indexing & File Organization", theory: ["B-tree/B+ tree indexing", "Hashing techniques"], mcqCount: 55 },
  { focus: "Operating Systems — Deadlocks", theory: ["Deadlock detection", "Banker's algorithm"], mcqCount: 55 },
  { focus: "English + GK Sprint", theory: ["Error spotting practice", "Current affairs review"], mcqCount: 50 },
  { focus: "Algorithms — Dynamic Programming", theory: ["Knapsack & LCS", "Matrix chain multiplication"], mcqCount: 55 },
  { focus: "Microprocessors — 8085/8086", theory: ["Addressing modes", "Instruction set overview"], mcqCount: 45 },
  { focus: "Computer Networks — Transport Layer", theory: ["TCP congestion control", "UDP use cases"], mcqCount: 55 },
  { focus: "Software Engineering Basics", theory: ["SDLC models", "Testing strategies"], mcqCount: 45 },
  { focus: "Full Revision — Stream I", theory: ["C/C++ + DS quick recap", "Weak topic drilling"], mcqCount: 70 },
  { focus: "Full Revision — Stream II", theory: ["DBMS + OS + CN quick recap", "Weak topic drilling"], mcqCount: 70 },
  { focus: "Full Revision — General Ability", theory: ["Quant + Reasoning recap", "GK/Telecom recap"], mcqCount: 60 },
  { focus: "Data Structures — Heaps & Hashing", theory: ["Heap sort & priority queues", "Collision resolution"], mcqCount: 55 },
  { focus: "Algorithms — Greedy & Backtracking", theory: ["Greedy proofs & examples", "N-Queens & subset sum"], mcqCount: 55 },
  { focus: "DBMS — NoSQL & Advanced SQL", theory: ["NoSQL categories", "Nested queries & views"], mcqCount: 50 },
  { focus: "Operating Systems — File Systems", theory: ["File allocation methods", "Directory structures"], mcqCount: 50 },
  { focus: "Computer Networks — Application Layer", theory: ["HTTP/DNS/FTP protocols", "Email protocols"], mcqCount: 50 },
  { focus: "Digital Electronics — Sequential Circuits", theory: ["Flip-flops & counters", "Shift registers"], mcqCount: 45 },
  { focus: "Full-Length Mock Test — Round 1", theory: ["Simulated CBT — 100 Qs, 90 min"], mcqCount: 100 },
  { focus: "Error Analysis + Weak Topic Repair", theory: ["Review Mock 1 mistakes", "Targeted topic revision"], mcqCount: 40 },
  { focus: "Full-Length Mock Test — Round 2", theory: ["Simulated CBT — 100 Qs, 90 min"], mcqCount: 100 },
  { focus: "Final Formula Book Revision", theory: ["Flashcard sprint — all subjects", "Quick formula recall"], mcqCount: 40 },
  { focus: "Exam Eve — Light Revision & Rest", theory: ["Admit card & documents check", "Light flashcard review, early sleep"], mcqCount: 20 },
];

function buildDaySlots(dayIndex: number, focusItem: typeof FOCUS_ROTATION[number]): PlannerSlot[] {
  const isMockDay = focusItem.focus.includes("Mock Test");
  const isRestDay = focusItem.focus.includes("Exam Eve");

  if (isMockDay) {
    return [
      { time: "10:00 AM", task: focusItem.theory[0], type: "test" },
      { time: "12:00 PM", task: "Detailed answer review & solution reading", type: "revision" },
      { time: "2:00 PM", task: "Log mistakes into weak-topic tracker", type: "revision" },
      { time: "4:00 PM", task: "Light topic reading based on errors found", type: "theory" },
      { time: "7:00 PM", task: "Rest / light physical activity", type: "break" },
      { time: "9:00 PM", task: "Subject-wise score breakdown analysis", type: "revision" },
    ];
  }

  if (isRestDay) {
    return [
      { time: "10:00 AM", task: focusItem.theory[0], type: "revision" },
      { time: "12:00 PM", task: "Pack exam essentials & verify exam city/center", type: "break" },
      { time: "3:00 PM", task: focusItem.theory[1] ?? "Flashcard review — formula book", type: "revision" },
      { time: "6:00 PM", task: "No new topics — light walk, relax", type: "break" },
      { time: "8:00 PM", task: "Early dinner & sleep by 10 PM", type: "break" },
    ];
  }

  return [
    { time: "2:00 PM", task: focusItem.theory[0], type: "theory" },
    { time: "3:00 PM", task: focusItem.theory[1] ?? focusItem.theory[0], type: "theory" },
    { time: "4:00 PM", task: `${focusItem.mcqCount} MCQs Practice — ${focusItem.focus.split("—")[0].trim()}`, type: "practice" },
    { time: "6:00 PM", task: "Break / physical activity", type: "break" },
    { time: "7:00 PM", task: "General Ability — Quant/Reasoning/English rotation", type: "practice" },
    { time: "9:00 PM", task: "Current affairs & telecom awareness reading", type: "theory" },
    { time: "11:00 PM", task: "Daily Revision & Mini Test", type: "revision" },
  ];
}

function generatePlanner(): PlannerDay[] {
  const startDate = new Date(2026, 6, 9); // July 9, 2026 (month is 0-indexed)
  const days: PlannerDay[] = [];

  for (let i = 0; i < 38; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const focusItem = FOCUS_ROTATION[i % FOCUS_ROTATION.length];

    const iso = date.toISOString().split("T")[0];
    const weekday = WEEKDAYS[date.getDay()];

    let milestone: string | undefined;
    if (i === 0) milestone = "Mission Start";
    if (focusItem.focus.includes("Mock Test")) milestone = "Full-Length CBT Simulation";
    if (i === 37) milestone = "Exam Day Eve — BSNL JTO 2026";

    days.push({
      day: i + 1,
      date: iso,
      weekday,
      focus: focusItem.focus,
      slots: buildDaySlots(i, focusItem),
      milestone,
    });
  }

  return days;
}

export const plannerData: PlannerDay[] = generatePlanner();

export const EXAM_DATE = new Date(2026, 7, 15); // August 15, 2026
export const MISSION_START_DATE = new Date(2026, 6, 9); // July 9, 2026
