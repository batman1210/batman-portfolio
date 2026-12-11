"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const ITEMS = [
  { label: "Button", color: "#ef4444" },
  { label: "Card", color: "#22c55e" },
  { label: "Modal", color: "#3b82f6" },
  { label: "Badge", color: "#f59e0b" },
  { label: "Input", color: "#a855f7" },
  { label: "Tooltip", color: "#ec4899" },
];

export default function SizeShiftGame() {
  const [scales, setScales] = useState<Record<number, number>>({});
  const [mode, setMode] = useState<"shrink" | "grow">("shrink");
  const [clicks, setClicks] = useState(0);

  const handleClick = (i: number) => {
    setClicks((c) => c + 1);
    setScales((prev) => {
      const current = prev[i] ?? 1;
      const next = mode === "shrink"
        ? current > 0.2 ? current - 0.2 : 2.0
        : current < 2.5 ? current + 0.3 : 0.3;
      return { ...prev, [i]: Math.round(next * 10) / 10 };
    });
  };

  const reset = () => { setScales({}); setClicks(0); };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-red-400">Size Shift</p>
          <p className="text-sm text-white/40">Click components to shift their size</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setMode(mode === "shrink" ? "grow" : "shrink")}
            className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-white/40 transition hover:border-red-400 hover:text-red-400">
            {mode === "shrink" ? "🔽 Shrink" : "🔼 Grow"}
          </button>
          <button onClick={reset}
            className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-xs text-white/40 transition hover:border-white/40">
            Reset
          </button>
        </div>
      </div>

      <div className="relative min-h-48 rounded-xl border border-white/[0.06] bg-black/40 p-6">
        <div className="flex flex-wrap items-center gap-4">
          {ITEMS.map((item, i) => (
            <motion.button key={item.label}
              onClick={() => handleClick(i)}
              animate={{ scale: scales[i] ?? 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="rounded-lg border px-4 py-2 font-mono text-sm transition-colors"
              style={{
                borderColor: `${item.color}40`,
                color: item.color,
                background: `${item.color}10`,
              }}>
              {item.label}
              {scales[i] && scales[i] !== 1 && (
                <span className="ml-1 text-[10px] opacity-60">×{scales[i]}</span>
              )}
            </motion.button>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] text-white/20">
          {clicks === 0 ? "Click any component" : `${clicks} size ${clicks === 1 ? "shift" : "shifts"} performed`}
        </p>
      </div>
    </div>
  );
}
