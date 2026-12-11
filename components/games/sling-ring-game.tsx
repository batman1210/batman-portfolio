"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Point = { x: number; y: number };

function getCircleFromPoints(pts: Point[]) {
  if (pts.length < 8) return null;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const r = pts.reduce((s, p) => s + Math.sqrt((p.x - cx) ** 2 + (p.y - cy) ** 2), 0) / pts.length;
  const spread = Math.max(...xs) - Math.min(...xs);
  const heightSpread = Math.max(...ys) - Math.min(...ys);
  const isCircle = Math.abs(spread - heightSpread) < 50;
  return isCircle && r > 25 ? { cx, cy, r } : null;
}

export default function SlingshotGame() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [points, setPoints] = useState<Point[]>([]);
  const [portals, setPortals] = useState<Array<{ cx: number; cy: number; r: number; id: number }>>([]);
  const portalIdRef = useRef(0);

  const start = (e: React.MouseEvent) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDrawing(true);
    setPoints([{ x: e.clientX - rect.left, y: e.clientY - rect.top }]);
  };

  const move = (e: React.MouseEvent) => {
    if (!drawing) return;
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPoints((p) => [...p, { x: e.clientX - rect.left, y: e.clientY - rect.top }]);
  };

  const end = () => {
    setDrawing(false);
    const circle = getCircleFromPoints(points);
    if (circle) {
      const id = portalIdRef.current++;
      setPortals((p) => [...p, { ...circle, id }]);
      setTimeout(() => setPortals((p) => p.filter((pr) => pr.id !== id)), 3000);
    }
    setPoints([]);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">Sling Ring Portal</p>
        <p className="text-sm text-white/40">Draw a circle with your mouse to open a portal</p>
      </div>

      <div ref={areaRef}
        onMouseDown={start} onMouseMove={move} onMouseUp={end} onMouseLeave={end}
        className="relative h-64 cursor-crosshair overflow-hidden rounded-xl border border-white/[0.06] bg-black/40 select-none">

        {/* Sparkles bg */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div key={i}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
            className="absolute h-1 w-1 rounded-full bg-amber-400"
            style={{ left: `${10 + i * 6}%`, top: `${20 + (i % 3) * 25}%` }} />
        ))}

        {/* Drawing trail */}
        {drawing && points.length > 1 && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full">
            <polyline
              points={points.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none" stroke="rgba(245,158,11,0.8)" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        )}

        {/* Portals */}
        <AnimatePresence>
          {portals.map((portal) => (
            <motion.div key={portal.id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: portal.cx, top: portal.cy }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="rounded-full border-2 border-amber-400"
                style={{
                  width: portal.r * 2,
                  height: portal.r * 2,
                  boxShadow: "0 0 20px #f59e0b, 0 0 60px rgba(245,158,11,0.4), inset 0 0 30px rgba(245,158,11,0.3)",
                  background: "radial-gradient(circle, rgba(99,102,241,0.6) 0%, rgba(245,158,11,0.2) 50%, transparent 70%)",
                }} />
              <p className="mt-1 text-center font-mono text-[10px] text-amber-400">Portal open</p>
            </motion.div>
          ))}
        </AnimatePresence>

        {!drawing && portals.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-mono text-xs text-amber-400/40">Draw a circle to open a portal</p>
          </div>
        )}
      </div>
    </div>
  );
}
