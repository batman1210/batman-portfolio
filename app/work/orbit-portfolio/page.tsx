"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import WorkBack from "@/components/work-back";
import WorkHero from "@/components/work-hero";

type Particle = { x: number; y: number; vx: number; vy: number };

export default function OrbitPortfolio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [density, setDensity] = useState(90);
  const densityRef = useRef(density);
  densityRef.current = density;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };
    let particles: Particle[] = [];

    const seed = () => {
      const count = densityRef.current;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      }));
    };
    seed();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      seed();
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        // Gentle attraction toward cursor
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          p.vx += (dx / dist) * 0.02;
          p.vy += (dy / dist) * 0.02;
        }
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(129,140,248,0.9)";
        ctx.fill();
      }
      // Constellation lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.strokeStyle = `rgba(99,102,241,${(1 - d / 110) * 0.35})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, []);

  // Re-seed when the slider changes
  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, [density]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030312] text-white">
      <canvas ref={canvasRef} className="fixed inset-0" />
      <WorkBack />
      <WorkHero image="/images/batman/bat-3.jpg" caseNumber="04" />

      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-xs uppercase tracking-[0.4em] text-indigo-300"
        >
          Orbit — a living canvas
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-[14vw] font-bold leading-none tracking-tighter md:text-[9vw]"
        >
          ORBIT
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-md text-white/60"
        >
          Move your mouse — the constellation follows. Every particle is real,
          rendered on a canvas at 60fps.
        </motion.p>
      </div>

      {/* Working density control */}
      <div className="fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/15 bg-black/50 px-6 py-3 backdrop-blur-md">
        <label htmlFor="density" className="font-mono text-xs text-white/60">
          Particles: {density}
        </label>
        <input
          id="density"
          type="range"
          min={30}
          max={160}
          step={10}
          value={density}
          onChange={(e) => setDensity(Number(e.target.value))}
          className="w-40 accent-indigo-400"
        />
      </div>
    </main>
  );
}
