"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ITEMS = [
  "React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion",
  "Three.js", "WebGL", "Node.js", "Figma", "GSAP",
  "PostgreSQL", "Redis", "Docker", "AWS", "GraphQL",
  "Rust", "Go", "Python", "Swift", "Kotlin",
];

export default function SnapGame() {
  const [snapped, setSnapped] = useState(false);
  const [dusted, setDusted] = useState<Set<number>>(new Set());
  const [snapping, setSnapping] = useState(false);

  const doSnap = () => {
    if (snapping) return;
    setSnapping(true);
    // Randomly pick half the items to dust
    const half = new Set<number>();
    const indices = [...Array(ITEMS.length).keys()].sort(() => Math.random() - 0.5);
    indices.slice(0, Math.floor(ITEMS.length / 2)).forEach((i) => half.add(i));
    setDusted(half);
    setSnapped(true);
    setSnapping(false);
  };

  const unsnap = () => {
    setSnapped(false);
    setDusted(new Set());
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-purple-400">The Snap</p>
          <p className="text-sm text-white/40">Perfectly balanced, as all things should be</p>
        </div>
        {snapped ? (
          <button onClick={unsnap}
            className="rounded-full border border-purple-400/40 px-4 py-1.5 font-mono text-xs text-purple-400 transition hover:bg-purple-400/10">
            Time Stone ↩
          </button>
        ) : (
          <button onClick={doSnap}
            className="rounded-full bg-purple-600 px-4 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-purple-500">
            🫰 Snap
          </button>
        )}
      </div>

      <div className="relative min-h-48 rounded-xl border border-white/[0.06] bg-black/40 p-5">
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {ITEMS.map((item, i) => (
              <AnimatePresence key={item}>
                {!dusted.has(i) ? (
                  <motion.span
                    layout
                    initial={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0, y: -20, filter: "blur(8px)" }}
                    transition={{ duration: 0.6, delay: i * 0.03 }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/70"
                  >
                    {item}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            ))}
          </AnimatePresence>
        </div>

        {snapped && dusted.size > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-4 font-mono text-xs text-purple-400/60"
          >
            {dusted.size} technologies dusted. Dread it. Run from it. Destiny arrives all the same.
          </motion.p>
        )}

        {!snapped && (
          <p className="absolute bottom-3 right-4 font-mono text-[10px] text-white/20">
            Press Snap to halve the universe
          </p>
        )}
      </div>
    </div>
  );
}
