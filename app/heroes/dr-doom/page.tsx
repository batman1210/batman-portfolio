"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import DoomBlastGame from "@/components/games/doom-blast-game";

const ease = [0.22, 1, 0.36, 1] as const;

export default function DrDoomWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #020805 0%, #030f05 50%, #080604 100%)" }}>
      <HeroBack accentColor="#16a34a" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-5%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(22,163,74,0.10)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(234,179,8,0.08)", animationDelay: "-8s" } as React.CSSProperties} />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-green-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          Latveria — Doom&apos;s Domain
        </motion.p>

        {["DOCTOR", "DOOM"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#16a34a" } : { WebkitTextStroke: "1px rgba(234,179,8,0.5)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          Doom does not explain himself. The code speaks, and it always wins.
          Victor Von Doom — ruler of Latveria, master of science and sorcery,
          and the most opinionated architect you&apos;ll ever meet.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8">
          <a href="#about" className="rounded-full bg-green-700 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-green-600">
            Bow before Doom
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            <span style={{ color: "#16a34a" }}>Doom</span> tolerates no bugs,{" "}
            <span className="text-white/30">no tech debt, and no pull requests without tests.</span>
          </motion.blockquote>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">Doom Corp © {new Date().getFullYear()} — Latveria runs on Next.js</p>
      </footer>

      <HeroExtrasWrapper
        slug="dr-doom" accentColor="#16a34a"
        sectionLabel="Doom's Domain" title="Iron &" titleStroke="Fist"
        game={<DoomBlastGame />}
      />
    </main>
  );
}
