import { FlashCard } from "@/types";

export const flashcardData: FlashCard[] = [
  { id: "f1", subject: "DS", front: "Time complexity: BST search (balanced)", back: "O(log n) — average and worst case for a balanced tree." },
  { id: "f2", subject: "DS", front: "Heap build time from array", back: "O(n) using bottom-up heapify, not O(n log n)." },
  { id: "f3", subject: "DBMS", front: "3NF condition", back: "No transitive dependency of non-key attributes on the primary key, given the relation is already in 2NF." },
  { id: "f4", subject: "DBMS", front: "ACID stands for", back: "Atomicity, Consistency, Isolation, Durability." },
  { id: "f5", subject: "OS", front: "Belady's Anomaly occurs in", back: "FIFO page replacement — more frames can cause more page faults." },
  { id: "f6", subject: "OS", front: "Banker's Algorithm purpose", back: "Avoids deadlock by only granting resource requests that leave the system in a safe state." },
  { id: "f7", subject: "CN", front: "TCP vs UDP", back: "TCP: connection-oriented, reliable, ordered. UDP: connectionless, faster, no delivery guarantee." },
  { id: "f8", subject: "CN", front: "/26 subnet usable hosts", back: "2^6 - 2 = 62 usable hosts (6 host bits, minus network & broadcast)." },
  { id: "f9", subject: "COA", front: "Structural hazard", back: "Occurs when two pipeline stages need the same hardware resource at the same time." },
  { id: "f10", subject: "OOPs", front: "Virtual function purpose", back: "Enables runtime polymorphism via vtable-based dynamic dispatch." },
  { id: "f11", subject: "Telecom", front: "BSNL incorporation year", back: "October 1, 2000 — took over DTS and DTO operations." },
  { id: "f12", subject: "Telecom", front: "2G key feature", back: "Introduced GPRS/EDGE for packet-switched mobile data over digital voice networks." },
  { id: "f13", subject: "TOC", front: "a^n b^n language class", back: "Context-free, not regular — cannot be recognized by any DFA (requires counting/memory)." },
  { id: "f14", subject: "Quant", front: "Profit % after markup + discount", back: "SP = MP × (1 - discount%). Profit% = (SP - CP)/CP × 100." },
  { id: "f15", subject: "DE", front: "NOT gate from NAND", back: "Tie both inputs of a single NAND gate together." },
];
