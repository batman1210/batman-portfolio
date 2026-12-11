"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import ShieldGame from "@/components/games/shield-game";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CaptainAmericaWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #020510 0%, #0a0410 50%, #100208 100%)" }}>
      <HeroBack accentColor="#3b82f6" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-8%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(59,130,246,0.12)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(239,68,68,0.10)", animationDelay: "-6s" } as React.CSSProperties} />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-blue-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />
          Brooklyn — 1918 → Present
        </motion.p>

        {["CAPTAIN", "AMERICA"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[13vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#3b82f6" } : { WebkitTextStroke: "1px rgba(239,68,68,0.5)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          I can do this all day. Clean code. Pixel-perfect. No compromises.
          I believe in principles, discipline, and semantic HTML. The shield
          never lies — and neither does my commit history.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8 flex gap-4">
          <a href="#about" className="rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
            See the values
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            I can do this{" "}
            <span style={{ color: "#3b82f6" }}>all day.</span>{" "}
            <span className="text-white/30">And so can my optimized render cycle.</span>
          </motion.blockquote>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">The First Avenger © {new Date().getFullYear()}</p>
      </footer>

      <HeroExtrasWrapper
        slug="captain-america" accentColor="#3b82f6"
        sectionLabel="Shield Training" title="Shield &" titleStroke="Honor"
        game={<ShieldGame />}
      />
    </main>
  );
}
