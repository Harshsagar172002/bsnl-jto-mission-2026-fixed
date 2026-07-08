"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListTree,
  CalendarDays,
  NotebookText,
  ListChecks,
  Timer,
  BookOpenCheck,
  BarChart3,
  Radio,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/planner", label: "Study Planner", icon: CalendarDays },
  { href: "/syllabus", label: "Syllabus", icon: ListTree },
  { href: "/notes", label: "Notes", icon: NotebookText },
  { href: "/mcq", label: "MCQ Practice", icon: ListChecks },
  { href: "/mock-test", label: "Mock Test", icon: Timer },
  { href: "/formula-book", label: "Formula Book", icon: BookOpenCheck },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 border border-teal/30">
          <Radio className="h-5 w-5 text-teal" strokeWidth={2} />
        </div>
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-wide text-text">BSNL JTO</span>
          <span className="font-mono text-[10px] tracking-widest text-teal">MISSION 2026</span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto rounded-md p-1.5 text-text-dim hover:bg-panel-2 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="circuit-divider mx-4" />

      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "text-text"
                  : "text-text-dim hover:text-text hover:bg-panel-2/60"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-lg bg-teal-dim border border-teal/25"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 ${active ? "text-teal" : ""}`}
                strokeWidth={2}
              />
              <span className="relative z-10 font-medium">{item.label}</span>
              {active && (
                <span className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-teal shadow-[0_0_6px_var(--teal)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="circuit-divider mx-4" />

      <div className="px-5 py-4">
        <div className="flex items-center gap-2.5 rounded-lg glass px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-teal to-teal/40 font-display text-xs font-bold text-bg">
            H
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold text-text">Harsh</span>
            <span className="text-[10px] text-text-dim">SC · B.Tech · New Delhi</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border glass-strong">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute left-0 top-0 h-full w-72 glass-strong border-r border-border"
          >
            {content}
          </motion.aside>
        </div>
      )}
    </>
  );
}
