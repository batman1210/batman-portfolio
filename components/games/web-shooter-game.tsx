"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

type WebLine = { id: number; x1: number; y1: number; x2: number; y2: number };
let uid = 0;

export default function WebShooterGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [webs, setWebs] = useState<WebLine[]>([]);
  const [shots, setShots] = useState(0);

  const shoot = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x2 = e.clientX - rect.left;
    const y2 = e.clientY - rect.top;
    const id = uid++;
    // Shoot from bottom corners alternately
    const fromLeft = shots % 2 === 0;
    const x1 = fromLeft ? 0 : rect.width;
    const y1 = rect.height;
    setWebs((w) => [...w, { id, x1, y1, x2, y2 }]);
    setShots((s) => s + 1);
  }, [shots]);

  const clear = () => setWebs([]);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-red-400">Web Shooter</p>
          <p className="text-sm text-white/40">Click to shoot webs · Build your web</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl font-bold text-red-400">{webs.length}</span>
          <button onClick={clear}
            className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-white/40 transition hover:border-red-400 hover:text-red-400">
            Clear
          </button>
        </div>
      </div>

      <div ref={areaRef} onClick={shoot}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* NYC skyline bg */}
        <div className="absolute inset-x-0 bottom-0 h-20 opacity-10"
          style={{ background: "linear-gradient(to top, #ef4444, transparent)" }} />

        <svg className="absolute inset-0 h-full w-full">
          {webs.map((w) => (
            <motion.line key={w.id}
              x1={w.x1} y1={w.y1} x2={w.x2} y2={w.y2}
              stroke="rgba(239,68,68,0.6)" strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          ))}
        </svg>

        {/* Click target dots */}
        {webs.map((w) => (
          <div key={w.id}
            className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-400"
            style={{ left: w.x2, top: w.y2 }} />
        ))}

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">
          {webs.length === 0 ? "Click anywhere to shoot" : `${webs.length} web${webs.length > 1 ? "s" : ""} shot`}
        </p>
      </div>
    </div>
  );
}
