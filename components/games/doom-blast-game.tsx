"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Wave = { id: number; x: number; y: number };
let uid = 0;

export default function DoomBlastGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [waves, setWaves] = useState<Wave[]>([]);
  const [blasts, setBlasts] = useState(0);

  const blast = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = uid++;
    setWaves((w) => [...w, { id, x, y }]);
    setBlasts((b) => b + 1);
    setTimeout(() => setWaves((w) => w.filter((wv) => wv.id !== id)), 1200);
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-green-400">Doom Blast</p>
          <p className="text-sm text-white/40">Click — Doom&apos;s energy wave ripples outward</p>
        </div>
        <span className="font-display text-2xl font-bold text-green-400">⚡ {blasts}</span>
      </div>

      <div ref={areaRef} onClick={blast}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* Iron grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(22,163,74,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(22,163,74,.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />

        <AnimatePresence>
          {waves.map((w) => (
            <motion.div key={w.id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: w.x, top: w.y }}>
              {/* Multiple expanding rings */}
              {[0, 1, 2].map((ring) => (
                <motion.div key={ring}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-green-500"
                  initial={{ width: 0, height: 0, opacity: 0.9 }}
                  animate={{ width: 200 + ring * 60, height: 200 + ring * 60, opacity: 0 }}
                  transition={{ duration: 0.8 + ring * 0.2, delay: ring * 0.1, ease: "easeOut" }}
                  style={{ boxShadow: "0 0 10px rgba(22,163,74,0.5)" }}
                />
              ))}
              {/* Core flash */}
              <motion.div
                className="h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ boxShadow: "0 0 20px #16a34a" }}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">
          Doom answers to no one
        </p>
      </div>
    </div>
  );
}
