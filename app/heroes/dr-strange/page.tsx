"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import SlingshotGame from "@/components/games/sling-ring-game";

const ease = [0.22, 1, 0.36, 1] as const;

export default function DrStrangeWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #020510 0%, #060215 50%, #090602 100%)" }}>
      <HeroBack accentColor="#f59e0b" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-5%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(99,102,241,0.15)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(245,158,11,0.12)", animationDelay: "-6s" } as React.CSSProperties} />
      </div>

      {/* Rotating mandala rings */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.04]">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="h-[80vh] w-[80vh] rounded-full border border-amber-400" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute h-[60vh] w-[60vh] rounded-full border border-indigo-400" />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute h-[40vh] w-[40vh] rounded-full border border-amber-400" />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-amber-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
          Sanctum Sanctorum · Masters of the Mystic Arts
        </motion.p>

        {["DR.", "STRANGE"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#f59e0b" } : { WebkitTextStroke: "1px rgba(99,102,241,0.6)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          I&apos;ve seen 14 million futures. In all of them, the UI ships on time.
          Sorcerer Supreme of the DOM — I bend dimensions and browser APIs alike.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8">
          <a href="#about" className="rounded-full bg-amber-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-amber-500">
            Open the portal
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            Dormammu,{" "}
            <span style={{ color: "#f59e0b" }}>I&apos;ve come to refactor.</span>{" "}
            <span className="text-white/30">The codebase will never be the same.</span>
          </motion.blockquote>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">Sanctum Sanctorum © {new Date().getFullYear()} — All timelines resolved</p>
      </footer>

      <HeroExtrasWrapper
        slug="dr-strange" accentColor="#f59e0b"
        sectionLabel="Sanctum Sanctorum" title="Portal &" titleStroke="Magic"
        game={<SlingshotGame />}
      />
    </main>
  );
}
