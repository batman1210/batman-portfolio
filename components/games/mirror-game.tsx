"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type Pos = { x: number; y: number };

export default function MirrorGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState<Pos[]>([
    { x: 50, y: 50 }, { x: 50, y: 50 }, { x: 50, y: 50 }, { x: 50, y: 50 },
  ]);
  const [active, setActive] = useState(false);
  const historyRef = useRef<Pos[]>([]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;

    const onMove = (e: MouseEvent) => {
      const rect = area.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      historyRef.current = [...historyRef.current.slice(-60), { x, y }];
      const h = historyRef.current;
      const len = h.length;
      setPositions([
        h[len - 1] ?? { x: 50, y: 50 },
        h[Math.max(0, len - 15)] ?? { x: 50, y: 50 },
        h[Math.max(0, len - 30)] ?? { x: 50, y: 50 },
        h[Math.max(0, len - 45)] ?? { x: 50, y: 50 },
      ]);
    };

    area.addEventListener("mousemove", onMove);
    area.addEventListener("mouseenter", () => setActive(true));
    area.addEventListener("mouseleave", () => setActive(false));
    return () => { area.removeEventListener("mousemove", onMove); };
  }, []);

  const illusionColors = ["#22c55e", "#16a34a", "#15803d", "#166534"];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-green-400">Mirror Illusion</p>
        <p className="text-sm text-white/40">Move your cursor inside — Loki multiplies</p>
      </div>

      <div ref={areaRef}
        className="relative h-64 overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* Green mist bg */}
        <div className="absolute inset-0 opacity-10"
          style={{ background: "radial-gradient(circle at 50% 50%, #22c55e, transparent 70%)" }} />

        {/* Mirror copies — rendered back to front */}
        {[...positions].reverse().map((pos, i) => {
          const idx = positions.length - 1 - i;
          return (
            <motion.div key={idx}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              animate={{ opacity: active ? (idx === 0 ? 1 : 0.4 - idx * 0.08) : 0 }}
              transition={{ duration: 0.1 }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border text-xl"
                style={{
                  borderColor: illusionColors[idx],
                  boxShadow: `0 0 ${12 - idx * 2}px ${illusionColors[idx]}`,
                  opacity: 1 - idx * 0.2,
                }}>
                🟩
              </div>
            </motion.div>
          );
        })}

        {!active && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-xs text-green-400/50">Move cursor here</p>
          </div>
        )}
        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">
          You can never tell which is the real Loki
        </p>
      </div>
    </div>
  );
}
