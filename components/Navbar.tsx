"use client";

import { useEffect, useState } from "react";
import { Menu, Flame } from "lucide-react";
import { getCountdown } from "@/lib/dates";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";

export default function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [countdown, setCountdown] = useState(() => getCountdown());
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const tick = () => setCountdown(getCountdown());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const data = readStorage<{ count: number }>(STORAGE_KEYS.streak, { count: 0 });
    setStreak(data.count);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex items-center gap-4 border-b border-border glass-strong px-4 py-3 lg:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-md p-1.5 text-text-dim hover:bg-panel-2 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-2">
        <span className="hidden sm:inline text-xs uppercase tracking-widest text-text-dim">
          T-minus
        </span>
        <div className="flex items-center gap-1 rounded-lg border border-coral/25 bg-coral-dim px-3 py-1.5">
          <span className="font-mono tabular text-lg font-bold leading-none text-coral">
            {String(countdown.days).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] leading-none text-coral/70">D</span>
          <span className="mx-1 text-coral/30">:</span>
          <span className="font-mono tabular text-lg font-bold leading-none text-coral">
            {String(countdown.hours).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] leading-none text-coral/70">H</span>
          <span className="mx-1 text-coral/30">:</span>
          <span className="font-mono tabular text-lg font-bold leading-none text-coral">
            {String(countdown.minutes).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] leading-none text-coral/70">M</span>
        </div>
        <span className="hidden md:inline text-xs text-text-dim">to BSNL JTO 2026</span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-lg border border-gold/20 bg-gold/10 px-3 py-1.5">
          <Flame className="h-4 w-4 text-gold" strokeWidth={2} />
          <span className="font-mono text-sm font-semibold text-gold">{streak}</span>
          <span className="hidden sm:inline text-xs text-text-dim">day streak</span>
        </div>
      </div>
    </header>
  );
}
