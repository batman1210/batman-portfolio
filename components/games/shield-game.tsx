"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function ShieldGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [bounces, setBounces] = useState(0);
  const [thrown, setThrown] = useState(false);

  // Shield position
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const springX = useSpring(x, { stiffness: 100, damping: 15 });
  const springY = useSpring(y, { stiffness: 100, damping: 15 });

  const velRef = useRef({ vx: 0, vy: 0 });
  const posRef = useRef({ x: 50, y: 50 });
  const rafRef = useRef<number>(0);
  const [active, setActive] = useState(false);

  const startBounce = useCallback(() => {
    if (active) return;
    setThrown(true);
    setActive(true);
    velRef.current = { vx: (Math.random() - 0.5) * 4, vy: -3 };
    posRef.current = { x: 50, y: 80 };

    const tick = () => {
      const { vx, vy } = velRef.current;
      let { x: px, y: py } = posRef.current;
      px += vx; py += vy;
      velRef.current.vy += 0.08; // gravity

      // Wall bounces
      if (px < 5) { px = 5; velRef.current.vx = Math.abs(vx); setBounces((b) => b + 1); }
      if (px > 95) { px = 95; velRef.current.vx = -Math.abs(vx); setBounces((b) => b + 1); }
      if (py < 5) { py = 5; velRef.current.vy = Math.abs(vy); setBounces((b) => b + 1); }
      if (py > 90) {
        px = 50; py = 80;
        velRef.current = { vx: 0, vy: 0 };
        setActive(false);
        setThrown(false);
        return;
      }

      posRef.current = { x: px, y: py };
      x.set(px);
      y.set(py);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [active, x, y]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-blue-400">Shield Throw</p>
          <p className="text-sm text-white/40">Throw Cap&apos;s shield — watch it bounce</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl font-bold text-blue-400">↩ {bounces}</span>
          <button onClick={startBounce} disabled={active}
            className="rounded-full bg-blue-600 px-4 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500 disabled:opacity-30">
            Throw!
          </button>
        </div>
      </div>

      <div ref={areaRef}
        className="relative h-64 overflow-hidden rounded-xl border border-white/[0.06] bg-black/40">

        {/* Stars — fixed positions to avoid prerender Math.random() error */}
        {[[8,12],[22,45],[35,8],[48,67],[60,22],[72,55],[15,80],[88,15],[42,38],[65,72],[80,40],[95,85]].map(([l,t], i) => (
          <div key={i} className="absolute h-px w-px rounded-full bg-white/20"
            style={{ left: `${l}%`, top: `${t}%` }} />
        ))}

        {/* Shield */}
        <motion.div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: springX.get() + "%", top: springY.get() + "%" }}
          animate={{ left: x.get() + "%", top: y.get() + "%" }}
        >
          <motion.div
            animate={thrown ? { rotate: 360 } : { rotate: 0 }}
            transition={thrown ? { duration: 0.3, repeat: Infinity, ease: "linear" } : {}}
            className="flex h-14 w-14 items-center justify-center rounded-full text-2xl"
            style={{
              background: "conic-gradient(#3b82f6 0%, #ef4444 33%, #3b82f6 66%, #ffffff 100%)",
              boxShadow: thrown ? "0 0 20px rgba(59,130,246,0.6)" : "none",
            }}>
            🛡️
          </motion.div>
        </motion.div>

        {!thrown && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-xs text-blue-400/40">I can do this all day</p>
          </div>
        )}
      </div>
    </div>
  );
}
