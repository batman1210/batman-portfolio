"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Blast = { id: number; x: number; y: number };
let uid = 0;

export default function RepulsorGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [blasts, setBlasts] = useState<Blast[]>([]);
  const [power, setPower] = useState(100);
  const [charging, setCharging] = useState(false);

  const fire = useCallback((e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect || power < 10) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = uid++;
    setBlasts((b) => [...b, { id, x, y }]);
    setPower((p) => Math.max(0, p - 15));
    setTimeout(() => setBlasts((b) => b.filter((bl) => bl.id !== id)), 1000);
  }, [power]);

  // Recharge on hold
  const startCharge = () => {
    setCharging(true);
    const interval = setInterval(() => {
      setPower((p) => {
        if (p >= 100) { clearInterval(interval); setCharging(false); return 100; }
        return Math.min(100, p + 5);
      });
    }, 100);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-red-400">Repulsor Blast</p>
          <p className="text-sm text-white/40">Click to fire · Hold to recharge</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-white/40">POWER</span>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
            <motion.div animate={{ width: `${power}%` }} transition={{ duration: 0.2 }}
              className="h-full rounded-full"
              style={{ background: power > 50 ? "#3b82f6" : power > 20 ? "#f59e0b" : "#ef4444" }} />
          </div>
        </div>
      </div>

      <div ref={areaRef} onClick={fire} onMouseDown={startCharge}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40 select-none">

        {/* HUD grid */}
        <div className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(rgba(59,130,246,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }} />

        {/* Repulsor blasts */}
        <AnimatePresence>
          {blasts.map((b) => (
            <motion.div key={b.id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: b.x, top: b.y }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: [0, 1.5, 3], opacity: [1, 0.8, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}>
              <div className="h-20 w-20 rounded-full border-2 border-blue-400"
                style={{ boxShadow: "0 0 30px #60a5fa, 0 0 60px #3b82f6" }} />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Recharge indicator */}
        {charging && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-xs uppercase tracking-widest text-blue-400 opacity-60">
              Charging...
            </p>
          </motion.div>
        )}

        {power === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-sm text-red-400">Hold to recharge</p>
          </div>
        )}
        <p className="absolute bottom-2 right-3 font-mono text-[10px] text-white/20">Click to blast · Hold to recharge</p>
      </div>
    </div>
  );
}
