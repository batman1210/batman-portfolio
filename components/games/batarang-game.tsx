"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Batarang = { id: number; x: number; y: number; tx: number; ty: number };
type Target = { id: number; x: number; y: number; hit: boolean };

let uid = 0;

export default function BatarangGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [batarangs, setBatarangs] = useState<Batarang[]>([]);
  const [targets, setTargets] = useState<Target[]>(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 15 + i * 17,
      y: 20 + (i % 2) * 30,
      hit: false,
    }))
  );
  const [score, setScore] = useState(0);

  const handleClick = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const tx = ((e.clientX - rect.left) / rect.width) * 100;
    const ty = ((e.clientY - rect.top) / rect.height) * 100;
    const id = uid++;
    setBatarangs((b) => [...b, { id, x: 50, y: 85, tx, ty }]);

    // Check hit
    setTargets((prev) =>
      prev.map((t) => {
        if (t.hit) return t;
        const dx = t.x - tx;
        const dy = t.y - ty;
        if (Math.sqrt(dx * dx + dy * dy) < 8) {
          setScore((s) => s + 1);
          return { ...t, hit: true };
        }
        return t;
      })
    );

    setTimeout(() => setBatarangs((b) => b.filter((br) => br.id !== id)), 800);
  }, []);

  const reset = () => {
    setTargets(
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        x: 15 + i * 17,
        y: 20 + (i % 2) * 30,
        hit: false,
      }))
    );
    setScore(0);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-yellow-400">Batarang Throw</p>
          <p className="text-sm text-white/40">Click to throw — hit all 5 targets</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl font-bold text-yellow-400">{score}/5</span>
          <button onClick={reset}
            className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-white/40 transition hover:border-yellow-400 hover:text-yellow-400">
            Reset
          </button>
        </div>
      </div>

      <div ref={areaRef} onClick={handleClick}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">
        {/* Gotham city silhouette bg */}
        <div className="absolute inset-x-0 bottom-0 h-16 opacity-10"
          style={{ background: "linear-gradient(to top, #f7c608, transparent)" }} />

        {/* Targets */}
        {targets.map((t) => (
          <motion.div key={t.id}
            animate={t.hit ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-yellow-400 bg-yellow-400/10"
            style={{ left: `${t.x}%`, top: `${t.y}%` }}>
            <span className="text-lg">🦇</span>
          </motion.div>
        ))}

        {/* Batarangs */}
        <AnimatePresence>
          {batarangs.map((b) => (
            <motion.div key={b.id}
              className="pointer-events-none absolute z-10 text-xl"
              initial={{ left: `${b.x}%`, top: `${b.y}%`, rotate: 0, scale: 1 }}
              animate={{ left: `${b.tx}%`, top: `${b.ty}%`, rotate: 720, scale: 0.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}>
              🦇
            </motion.div>
          ))}
        </AnimatePresence>

        {score === 5 && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
            <p className="font-display text-3xl font-bold text-yellow-400">Gotham is safe! 🦇</p>
            <button onClick={(e) => { e.stopPropagation(); reset(); }}
              className="mt-4 rounded-full bg-yellow-400 px-6 py-2 text-sm font-semibold text-black">
              Again?
            </button>
          </motion.div>
        )}

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">Click anywhere to throw</p>
      </div>
    </div>
  );
}
