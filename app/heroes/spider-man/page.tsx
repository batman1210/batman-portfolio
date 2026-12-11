"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import WebShooterGame from "@/components/games/web-shooter-game";

const ease = [0.22, 1, 0.36, 1] as const;

const projects = [
  { title: "Web Shooter UI", desc: "Gesture-driven interface — swipe patterns trigger component compositions.", tags: ["React", "Gesture API", "GSAP"], year: "2026" },
  { title: "Spidey Sense Alerts", desc: "Predictive error boundary system — catches bugs before they bite.", tags: ["TypeScript", "Error Tracking"], year: "2025" },
  { title: "Queens City Map", desc: "Interactive neighbourhood explorer with parallax depth and POI animations.", tags: ["Mapbox", "Framer Motion"], year: "2025" },
  { title: "Daily Bugle CMS", desc: "News publishing platform with live edit mode and real-time previews.", tags: ["Next.js", "Sanity", "tRPC"], year: "2024" },
];

export default function SpiderManWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #080205 0%, #150208 50%, #02050f 100%)" }}>
      <HeroBack accentColor="#ef4444" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-5%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(239,68,68,0.12)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(29,53,87,0.25)", animationDelay: "-5s" } as React.CSSProperties} />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-red-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Queens, New York — Friendly Neighbourhood Dev
        </motion.p>

        {["SPIDER", "MAN"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#ef4444" } : { WebkitTextStroke: "1px rgba(29,53,87,0.8)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          With great power comes great responsibility — and great animations.
          I&apos;m just a kid from Queens who swings between components
          and ships at the speed of a web shot.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8 flex gap-4">
          <a href="#missions" className="rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-red-500">
            View Missions
          </a>
          <a href="#about" className="rounded-full border border-red-500/30 px-8 py-4 text-sm text-white/60 transition-colors hover:border-red-400 hover:text-white">
            Friendly intro
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            With great power comes{" "}
            <span style={{ color: "#ef4444" }}>great responsibility</span>
            <span className="text-white/30"> — and an obligation to write tests.</span>
          </motion.blockquote>
        </div>
      </section>

      <section id="missions" className="mx-auto max-w-6xl px-6 py-24 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ ease }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-red-400">
          Web of work
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1, ease }}
          className="mb-16 font-display text-4xl font-bold tracking-tight md:text-6xl">
          Cases{" "}
          <span style={{ WebkitTextStroke: "1px rgba(239,68,68,0.4)", color: "transparent" }}>Swung</span>
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ delay: (i % 2) * 0.12, ease }}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-red-500/40 hover:bg-white/[0.04]">
              <div className="mb-4 flex items-start justify-between">
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-red-400">{p.title}</h3>
                <span className="font-mono text-xs text-white/30">{p.year}</span>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-white/50">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[11px] text-white/40">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-10 text-center">
        <p className="font-mono text-xs text-white/20">Your Friendly Neighbourhood Dev © {new Date().getFullYear()}</p>
      </footer>

      <HeroExtrasWrapper
        slug="spider-man" accentColor="#ef4444"
        sectionLabel="Web-Slinger Lab" title="Web &" titleStroke="Shooter"
        game={<WebShooterGame />}
      />
    </main>
  );
}
