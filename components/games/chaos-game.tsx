"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

const WORDS = [
  "React", "Next.js", "TypeScript", "Framer Motion",
  "Three.js", "WebGL", "Node.js", "Tailwind",
  "GSAP", "Figma", "Docker", "GraphQL",
];

export default function ChaosGame() {
  const [chaos, setChaos] = useState(false);
  const [hexed, setHexed] = useState<Set<number>>(new Set());
  const [intensity, setIntensity] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const castHex = () => {
    setChaos(true);
    setIntensity(1);
    // Progressively hex more items
    let count = 0;
    intervalRef.current = setInterval(() => {
      count++;
      setHexed((h) => {
        const next = new Set(h);
        const unhexed = WORDS.map((_, i) => i).filter((i) => !next.has(i));
        if (unhexed.length === 0) { clearInterval(intervalRef.current!); return next; }
        next.add(unhexed[Math.floor(Math.random() * unhexed.length)]);
        return next;
      });
      setIntensity(count / WORDS.length);
      if (count >= WORDS.length) clearInterval(intervalRef.current!);
    }, 200);
  };

  const breakHex = () => {
    setChaos(false);
    setHexed(new Set());
    setIntensity(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-rose-400">Chaos Hex</p>
          <p className="text-sm text-white/40">Cast a hex on the entire tech stack</p>
        </div>
        <button
          onClick={chaos ? breakHex : castHex}
          className="rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition"
          style={{
            background: chaos ? "rgba(244,63,94,0.2)" : "#f43f5e",
            color: chaos ? "#f43f5e" : "white",
            borderWidth: 1,
            borderColor: "#f43f5e",
          }}>
          {chaos ? "✦ Break hex" : "✦ Cast hex"}
        </button>
      </div>

      <div className="relative min-h-48 rounded-xl border border-white/[0.06] bg-black/40 p-5">
        {/* Chaos energy bg */}
        {chaos && (
          <motion.div className="pointer-events-none absolute inset-0 rounded-xl"
            animate={{ opacity: [0, intensity * 0.3, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(244,63,94,0.3), transparent)" }} />
        )}

        <div className="flex flex-wrap gap-2">
          {WORDS.map((word, i) => (
            <motion.span key={word}
              animate={hexed.has(i) ? {
                y: [0, -8, 4, -4, 0],
                rotate: [0, -5, 5, -3, 0],
                scale: [1, 1.1, 0.95, 1.05, 1],
              } : { y: 0, rotate: 0, scale: 1 }}
              transition={hexed.has(i) ? { duration: 0.6, repeat: Infinity, repeatDelay: Math.random() * 0.5 } : {}}
              className="rounded-full border px-3 py-1.5 font-mono text-xs transition-colors duration-300"
              style={{
                borderColor: hexed.has(i) ? "rgba(244,63,94,0.5)" : "rgba(255,255,255,0.08)",
                color: hexed.has(i) ? "#f43f5e" : "rgba(255,255,255,0.4)",
                textShadow: hexed.has(i) ? "0 0 8px rgba(244,63,94,0.8)" : "none",
              }}>
              {word}
            </motion.span>
          ))}
        </div>

        <p className="mt-4 font-mono text-[10px] text-white/20">
          {chaos ? `${hexed.size}/${WORDS.length} technologies hexed` : "Everything is calm... for now"}
        </p>
      </div>
    </div>
  );
}
