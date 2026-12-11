"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Bolt = { id: number; x: number; segments: number[] };
let uid = 0;

function generateBolt(segments = 10): number[] {
  const pts: number[] = [0];
  for (let i = 1; i < segments; i++) {
    pts.push(pts[i - 1] + (Math.random() - 0.5) * 40);
  }
  return pts;
}

export default function LightningGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [bolts, setBolts] = useState<Bolt[]>([]);
  const [strikes, setStrikes] = useState(0);

  const strike = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const id = uid++;
    setBolts((b) => [...b, { id, x, segments: generateBolt(12) }]);
    setStrikes((s) => s + 1);
    setTimeout(() => setBolts((b) => b.filter((bl) => bl.id !== id)), 600);
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">Lightning Strike</p>
          <p className="text-sm text-white/40">Click to call the thunder</p>
        </div>
        <span className="font-display text-2xl font-bold text-blue-400">⚡ {strikes}</span>
      </div>

      <div ref={areaRef} onClick={strike}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* Stars bg — fixed positions */}
        {[[5,12],[12,45],[20,8],[28,55],[35,22],[42,38],[50,18],[58,48],[65,28],[73,52],[82,15],[88,42],[93,35],[18,72],[60,65]].map(([l,t],i) => (
          <div key={i} className="absolute h-px w-px rounded-full bg-white/30"
            style={{ left: `${l}%`, top: `${t}%` }} />
        ))}

        <AnimatePresence>
          {bolts.map((bolt) => (
            <motion.svg key={bolt.id}
              className="pointer-events-none absolute inset-0 h-full w-full"
              initial={{ opacity: 1 }} animate={{ opacity: [1, 0.8, 1, 0] }}
              transition={{ duration: 0.5 }}>
              {/* Glow */}
              <polyline
                points={bolt.segments.map((x, i) =>
                  `${(bolt.x / 100) * 100 + x}%,${(i / (bolt.segments.length - 1)) * 100}%`
                ).join(" ")}
                fill="none" stroke="rgba(96,165,250,0.3)" strokeWidth="8" strokeLinecap="round"
              />
              {/* Core */}
              <polyline
                points={bolt.segments.map((x, i) =>
                  `${(bolt.x / 100) * 100 + x}%,${(i / (bolt.segments.length - 1)) * 100}%`
                ).join(" ")}
                fill="none" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round"
              />
              {/* Bright core */}
              <polyline
                points={bolt.segments.map((x, i) =>
                  `${(bolt.x / 100) * 100 + x}%,${(i / (bolt.segments.length - 1)) * 100}%`
                ).join(" ")}
                fill="none" stroke="white" strokeWidth="0.5" strokeLinecap="round"
              />
              {/* Impact circle */}
              <circle
                cx={`${bolt.x + (bolt.segments[bolt.segments.length - 1] ?? 0)}%`}
                cy="98%" r="12" fill="none" stroke="#60a5fa" strokeWidth="2" opacity="0.8"
              />
            </motion.svg>
          ))}
        </AnimatePresence>

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">Click to strike</p>
      </div>
    </div>
  );
}
