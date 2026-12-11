"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import BatarangGame from "@/components/games/batarang-game";

const HeroStatue = dynamic(() => import("@/components/three/hero-statue"), { ssr: false });
const ease = [0.22, 1, 0.36, 1] as const;

export default function BatmanExtras() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
      <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ ease }}
        className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
        The Batcave
      </motion.p>
      <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ delay: 0.1, ease }}
        className="mb-16 font-display text-4xl font-bold tracking-tight md:text-5xl">
        Statue & <span className="text-stroke">Arsenal</span>
      </motion.h2>

      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent/60">3D Statue — Drag to rotate</p>
          <HeroStatue slug="batman" accentColor="#f7c608" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-accent/60">Mini Game</p>
          <BatarangGame />
        </motion.div>
      </div>
    </section>
  );
}
