"use client";

import { motion } from "framer-motion";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import LightningGame from "@/components/games/lightning-game";

const ease = [0.22, 1, 0.36, 1] as const;

const projects = [
  { title: "Bifrost Bridge", desc: "Interdimensional routing engine — zero-latency realm transitions.", tags: ["Next.js", "WebGL", "GSAP"], year: "2026" },
  { title: "Mjölnir API", desc: "Worthy-only authentication layer. Only the pure of code may pass.", tags: ["Node.js", "JWT", "TypeScript"], year: "2025" },
  { title: "Asgard UI Kit", desc: "Godly component library — golden ratio grids, lightning micro-animations.", tags: ["React", "Storybook", "CSS"], year: "2025" },
  { title: "Thunder Analytics", desc: "Storm-scale data pipeline visualized as lightning bolt charts.", tags: ["D3.js", "WebSockets", "Rust"], year: "2024" },
];

export default function ThorWorld() {
  return (
    <main className="min-h-screen overflow-hidden text-white"
      style={{ background: "linear-gradient(135deg, #020408 0%, #060d1a 50%, #080604 100%)" }}>
      <HeroBack accentColor="#60a5fa" />
      <ScrollProgress />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-5%] top-[-10%] h-[600px] w-[600px]"
          style={{ "--orb-color": "rgba(96,165,250,0.12)" } as React.CSSProperties} />
        <div className="orb bottom-[-10%] right-[-5%] h-[500px] w-[500px]"
          style={{ "--orb-color": "rgba(234,179,8,0.10)", animationDelay: "-7s" } as React.CSSProperties} />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center px-6 pb-10 pt-32 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em] text-blue-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
          Asgard — Realm of the Gods
        </motion.p>

        {["THOR", "ODINSON"].map((word, wi) => (
          <div key={word} className="overflow-hidden">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2 + wi * 0.12, ease }}
              className="font-display text-[14vw] font-bold leading-none tracking-tight md:text-[9vw]"
              style={wi === 0 ? { color: "#60a5fa" } : { WebkitTextStroke: "1px rgba(96,165,250,0.4)", color: "transparent" }}>
              {word}
            </motion.h1>
          </div>
        ))}

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
          Son of Odin. God of Thunder. Destroyer of deadlines and poorly-optimised
          render cycles. My code strikes like lightning — fast, unavoidable, and legendary.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }} className="mt-8 flex gap-4">
          <a href="#missions" className="rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500">
            View Battles
          </a>
          <a href="#about" className="rounded-full border border-blue-500/30 px-8 py-4 text-sm text-white/60 transition-colors hover:border-blue-400 hover:text-white">
            Worthy?
          </a>
        </motion.div>
      </section>

      <section id="about" className="border-y border-white/[0.06] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease }}
            className="max-w-3xl font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl">
            Whosoever holds this{" "}
            <span style={{ color: "#60a5fa" }}>keyboard</span>,{" "}
            <span className="text-white/30">if he be worthy, shall possess the power of Thor.</span>
          </motion.blockquote>
        </div>
      </section>

      <section id="missions" className="mx-auto max-w-6xl px-6 py-24 md:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ ease }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-blue-400">
          Legendary battles
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1, ease }}
          className="mb-16 font-display text-4xl font-bold tracking-tight md:text-6xl">
          Realms{" "}
          <span style={{ WebkitTextStroke: "1px rgba(96,165,250,0.4)", color: "transparent" }}>Conquered</span>
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }} transition={{ delay: (i % 2) * 0.12, ease }}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-blue-400/40 hover:bg-white/[0.04]">
              <div className="mb-4 flex items-start justify-between">
                <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-blue-400">{p.title}</h3>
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
        <p className="font-mono text-xs text-white/20">Asgard © {new Date().getFullYear()} — By Odin's beard, the code ships</p>
      </footer>

      <HeroExtrasWrapper
        slug="thor" accentColor="#60a5fa"
        sectionLabel="Asgardian Power" title="Thunder &" titleStroke="Mjölnir"
        game={<LightningGame />}
      />
    </main>
  );
}
