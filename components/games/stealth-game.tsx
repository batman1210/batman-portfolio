"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type TrailPoint = { x: number; y: number; id: number };
let uid = 0;

export default function StealthGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [active, setActive] = useState(false);
  const [mode, setMode] = useState<"track" | "stealth">("track");

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const onMove = (e: MouseEvent) => {
      if (!active) return;
      const rect = area.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = uid++;
      setTrail((t) => [...t.slice(-25), { x, y, id }]);
    };
    area.addEventListener("mousemove", onMove, { passive: true });
    return () => area.removeEventListener("mousemove", onMove);
  }, [active]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">Stealth Mode</p>
          <p className="text-sm text-white/40">Move inside — your trail gives you away</p>
        </div>
        <button
          onClick={() => { setMode((m) => m === "track" ? "stealth" : "track"); setTrail([]); }}
          className="rounded-full border border-rose-500/30 px-4 py-1.5 font-mono text-xs text-rose-400 transition hover:bg-rose-500/10">
          {mode === "track" ? "Go Stealth" : "Track Mode"}
        </button>
      </div>

      <div ref={areaRef}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => { setActive(false); setTimeout(() => setTrail([]), 1500); }}
        className="relative h-64 overflow-hidden rounded-xl border border-white/[0.06] bg-black/40"
        style={{ cursor: mode === "stealth" ? "none" : "default" }}>

        {/* Dark spy bg */}
        <div className="absolute inset-0 opacity-10"
          style={{ background: "radial-gradient(circle at 50% 50%, #e11d48, transparent 70%)" }} />

        {mode === "track" ? (
          /* Trail dots */
          trail.map((pt, i) => (
            <motion.div key={pt.id}
              className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500"
              style={{ left: pt.x, top: pt.y, opacity: (i / trail.length) * 0.9 }}
              initial={{ scale: 1 }} animate={{ scale: 0 }}
              transition={{ duration: 1, delay: 0.2 }} />
          ))
        ) : (
          /* Stealth — just show last point with glow */
          trail.length > 0 && (
            <motion.div
              className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400"
              style={{ left: trail[trail.length - 1].x, top: trail[trail.length - 1].y }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          )
        )}

        {!active && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-xs text-rose-400/40">
              {mode === "stealth" ? "No one can see you... almost" : "Move to leave a trail"}
            </p>
          </div>
        )}

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">
          {mode === "stealth" ? "No footprints. No trace." : `${trail.length} trace points`}
        </p>
      </div>
    </div>
  );
}
