"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import RepulsorGame from "@/components/games/repulsor-game";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: "3000+", label: "Suits engineered" },
  { value: "0.4s", label: "Arc reactor boot time" },
  { value: "100%", label: "Mission success rate" },
];

const projects = [
  {
    title: "J.A.R.V.I.S. OS",
    desc: "AI-driven home automation interface with voice command and predictive UX.",
    tags: ["React", "AI", "WebSockets"],
    year: "2026",
  },
  {
    title: "Stark HUD",
    desc: "Real-time heads-up display dashboard for combat analytics and telemetry.",
    tags: ["Three.js", "WebGL", "D3.js"],
    year: "2025",
  },
  {
    title: "Arc Reactor Monitor",
    desc: "Energy output visualization with live waveforms and threshold alerts.",
    tags: ["Next.js", "Canvas API"],
    year: "2025",
  },
  {
    title: "Iron Fleet CMS",
    desc: "Mission control panel for managing the Iron Legion — 50+ suit variants.",
    tags: ["TypeScript", "Prisma", "tRPC"],
    year: "2024",
  },
];

export default function IronManWorld() {
  return (
    <main
      className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #0a0202 0%, #1a0505 40%, #0d0905 100%)" }}
    >
      <HeroBack accentColor="#ef4444" />
      <ScrollProgress />

      {/* Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-10%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(239,68,68,0.12)" } as React.CSSProperties} />
        <div className="orb bottom-[-15%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(234,179,8,0.10)", animationDelay: "-6s" } as React.CSSProperties} />
      </div>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-red-400"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Stark Industries — Online
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }} animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
            style={{ color: "#ef4444" }}
          >
            IRON
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }} animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.32, ease }}
            className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
            style={{ WebkitTextStroke: "1px rgba(239,68,68,0.4)", color: "transparent" }}
          >
            MAN
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg"
        >
          Genius. Billionaire. Playboy. Philanthropist. Full-stack developer.
          I build things that work — even when I&apos;m not wearing the suit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }}
          className="mt-8 flex gap-4"
        >
          <a href="#missions"
            className="rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-500">
            View Missions
          </a>
          <a href="#about"
            className="rounded-full border border-red-500/30 px-8 py-4 text-sm text-white/60 transition-colors hover:border-red-500 hover:text-white">
            About Stark
          </a>
        </motion.div>
      </section>

      {/* Stats */}
      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-3">
            {stats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12, ease }}
                className="bg-[#0a0202] p-8 md:p-10"
              >
                <p className="font-display text-5xl font-bold md:text-6xl" style={{ color: "#ef4444" }}>{s.value}</p>
                <p className="mt-2 text-sm text-white/40">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="mt-16 max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl"
          >
            I am{" "}
            <span style={{ color: "#ef4444" }}>Iron Man.</span>{" "}
            <span className="text-white/30">And so is every line of clean, purposeful code I ship.</span>
          </motion.blockquote>
        </div>
      </section>

      {/* Missions / Projects */}
      <section id="missions" className="mx-auto max-w-6xl px-6 py-24 md:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ ease }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-red-400"
        >
          Mission logs
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1, ease }}
          className="mb-16 font-display text-4xl font-bold tracking-tight md:text-6xl"
        >
          Operations{" "}
          <span style={{ WebkitTextStroke: "1px rgba(239,68,68,0.4)", color: "transparent" }}>
            Completed
          </span>
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ delay: (i % 2) * 0.12, ease }}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-red-500/40 hover:bg-white/[0.04]"
            >
              <div className="mb-4 flex items-start justify-between">
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-red-400">{p.title}</h3>
                <span className="font-mono text-xs text-white/30">{p.year}</span>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-white/50">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[11px] text-white/40">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">
          Stark Industries © {new Date().getFullYear()} — All suits accounted for
        </p>
      </footer>

      <HeroExtrasWrapper
        slug="iron-man" accentColor="#ef4444"
        sectionLabel="Stark Arsenal" title="Suit &" titleStroke="Systems"
        game={<RepulsorGame />}
      />
    </main>
  );
}
