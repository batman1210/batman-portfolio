"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import StealthGame from "@/components/games/stealth-game";

const ease = [0.22, 1, 0.36, 1] as const;

export default function BlackWidowWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #030303 0%, #0a0205 50%, #030303 100%)" }}>
      <HeroBack accentColor="#e11d48" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-5%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(225,29,72,0.10)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(225,29,72,0.06)", animationDelay: "-9s" } as React.CSSProperties} />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-rose-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
          S.H.I.E.L.D. — Agent Romanoff
        </motion.p>

        {["BLACK", "WIDOW"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#e11d48" } : { WebkitTextStroke: "1px rgba(225,29,72,0.4)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          No mercy for bad UI. Precision-engineered interfaces with zero footprint.
          I don&apos;t leave traces — except in the commit log.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8">
          <a href="#about" className="rounded-full bg-rose-700 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-rose-600">
            Access granted
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            <span style={{ color: "#e11d48" }}>Precision</span> over force.{" "}
            <span className="text-white/30">Every interaction is a calculated move.</span>
          </motion.blockquote>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">S.H.I.E.L.D. Classified © {new Date().getFullYear()}</p>
      </footer>

      <HeroExtrasWrapper
        slug="black-widow" accentColor="#e11d48"
        sectionLabel="Red Room" title="Stealth &" titleStroke="Precision"
        game={<StealthGame />}
      />
    </main>
  );
}
