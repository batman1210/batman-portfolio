"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Arrow = { id: number; fromX: number; fromY: number; toX: number; toY: number; angle: number };
type Target = { id: number; x: number; y: number; hit: boolean; moving: boolean };
let uid = 0;

export default function ArrowGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [score, setScore] = useState(0);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });
  const [targets] = useState<Target[]>(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: i, x: 20 + i * 20, y: 25 + (i % 2) * 30, hit: false, moving: false,
    }))
  );
  const [hitTargets, setHitTargets] = useState<Set<number>>(new Set());

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const shoot = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const toX = ((e.clientX - rect.left) / rect.width) * 100;
    const toY = ((e.clientY - rect.top) / rect.height) * 100;
    const fromX = 50; const fromY = 95;
    const angle = Math.atan2(toY - fromY, toX - fromX) * (180 / Math.PI);
    const id = uid++;
    setArrows((a) => [...a, { id, fromX, fromY, toX, toY, angle }]);

    // Check hits
    targets.forEach((t) => {
      if (hitTargets.has(t.id)) return;
      const dx = t.x - toX; const dy = t.y - toY;
      if (Math.sqrt(dx * dx + dy * dy) < 9) {
        setHitTargets((h) => new Set([...h, t.id]));
        setScore((s) => s + 1);
      }
    });

    setTimeout(() => setArrows((a) => a.filter((ar) => ar.id !== id)), 500);
  }, [targets, hitTargets]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-violet-400">Arrow Aim</p>
          <p className="text-sm text-white/40">Move to aim · Click to fire</p>
        </div>
        <span className="font-display text-2xl font-bold text-violet-400">{score}/{targets.length}</span>
      </div>

      <div ref={areaRef} onClick={shoot} onMouseMove={onMouseMove}
        className="relative h-64 cursor-none overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* Crosshair */}
        <div className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}>
          <div className="relative h-8 w-8">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-violet-400/80" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-violet-400/80" />
            <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400" />
          </div>
        </div>

        {/* Targets */}
        {targets.map((t) => (
          <motion.div key={t.id}
            animate={hitTargets.has(t.id) ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-violet-400 bg-violet-400/10"
            style={{ left: `${t.x}%`, top: `${t.y}%` }}>
            🎯
          </motion.div>
        ))}

        {/* Arrows in flight */}
        <AnimatePresence>
          {arrows.map((ar) => (
            <motion.div key={ar.id}
              className="pointer-events-none absolute z-10 origin-left text-sm"
              style={{ left: `${ar.fromX}%`, top: `${ar.fromY}%`, rotate: ar.angle }}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: `${(ar.toX - ar.fromX) * 3}px`,
                y: `${(ar.toY - ar.fromY) * 3}px`,
                opacity: 0,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}>
              →
            </motion.div>
          ))}
        </AnimatePresence>

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">Never misses</p>
      </div>
    </div>
  );
}
