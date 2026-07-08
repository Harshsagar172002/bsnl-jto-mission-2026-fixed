"use client";

export type QuestionState = "not-visited" | "not-answered" | "answered" | "marked" | "answered-marked";

const STATE_STYLE: Record<QuestionState, string> = {
  "not-visited": "bg-panel-2 text-text-dim border border-border",
  "not-answered": "bg-coral text-white",
  answered: "bg-teal text-bg",
  marked: "bg-gold text-bg",
  "answered-marked": "bg-gold text-bg ring-2 ring-teal ring-offset-1 ring-offset-panel",
};

export default function QuestionPalette({
  states,
  current,
  onJump,
}: {
  states: QuestionState[];
  current: number;
  onJump: (index: number) => void;
}) {
  const counts = states.reduce(
    (acc, s) => {
      acc[s] = (acc[s] ?? 0) + 1;
      return acc;
    },
    {} as Record<QuestionState, number>
  );

  return (
    <div className="glass rounded-2xl p-4">
      <h3 className="mb-3 font-display text-sm font-bold text-text">Question Palette</h3>
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {states.map((state, i) => (
          <button
            key={i}
            onClick={() => onJump(i)}
            className={`flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs font-semibold transition-transform hover:scale-105 ${
              STATE_STYLE[state]
            } ${current === i ? "outline outline-2 outline-offset-1 outline-text" : ""}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-1.5 text-[11px] text-text-dim">
        <LegendRow color="bg-teal" label="Answered" count={counts.answered ?? 0} />
        <LegendRow color="bg-coral" label="Not answered" count={counts["not-answered"] ?? 0} />
        <LegendRow color="bg-gold" label="Marked for review" count={counts.marked ?? 0} />
        <LegendRow color="bg-panel-2 border border-border" label="Not visited" count={counts["not-visited"] ?? 0} />
      </div>
    </div>
  );
}

function LegendRow({ color, label, count }: { color: string; label: string; count: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded ${color}`} />
      <span className="flex-1">{label}</span>
      <span className="font-mono">{count}</span>
    </div>
  );
}
