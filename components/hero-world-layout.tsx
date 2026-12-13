"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import HeroBack from "@/components/hero-back";
import ScrollProgress from "@/components/scroll-progress";
import HeroBackground from "@/components/hero-background";
import HeroGallery from "@/components/hero-gallery";
import HeroExtrasWrapper from "@/components/hero-extras/hero-extras-wrapper";
import { useTransition } from "@/context/transition-context";
import dynamic from "next/dynamic";

const SparklesCore = dynamic(
  () => import("@/components/ui/sparkles").then((m) => m.SparklesCore),
  { ssr: false }
);
const Vortex = dynamic(
  () => import("@/components/ui/vortex").then((m) => m.Vortex),
  { ssr: false }
);

const ease = [0.22, 1, 0.36, 1] as const;

export type Project = {
  title: string;
  desc: string;
  tags: string[];
  year: string;
};

export type HeroWorldConfig = {
  slug: string;
  name: string;
  alias: string;
  accentColor: string;
  glowColor: string;
  gradient: string;
  faction: string;
  statusLine: string;         // e.g. "Stark Industries — Online"
  headline: [string, string]; // Two lines of big heading
  bio: string;
  cta1: string;               // Primary button text
  cta2: string;               // Secondary button text
  quote: React.ReactNode;     // JSX quote block
  projectsLabel: string;      // e.g. "Mission logs"
  projectsHeading: [string, string]; // [normal, stroke]
  projects: Project[];
  statsLabel?: string;        // e.g. "3D Arsenal"
  statsTitle?: string;        // e.g. "Suit &"
  statsStroke?: string;       // e.g. "Systems"
  game: React.ReactNode;
};

export default function HeroWorldLayout({
  config,
}: {
  config: HeroWorldConfig;
}) {
  const {
    slug, accentColor, glowColor, gradient, statusLine,
    headline, bio, cta1, cta2, quote,
    projectsLabel, projectsHeading, projects,
    statsLabel = "Arsenal", statsTitle = "Power &", statsStroke = "Abilities",
    game,
  } = config;

  const router = useRouter();
  const { triggerTransition } = useTransition();

  const goToGallery = () => {
    triggerTransition(accentColor, () => router.push(`/heroes/${slug}/gallery`));
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden text-white bg-black">
      <HeroBack accentColor={accentColor} />
      <ScrollProgress />
      <HeroBackground slug={slug} accentColor={accentColor} glowColor={glowColor} gradient={gradient} />

      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative z-10 flex min-h-screen flex-col justify-end px-6 pb-20 pt-32 md:px-16 md:pb-28">

        {/* Status pill */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.35em]"
          style={{ color: accentColor }}
        >
          <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: accentColor }} />
          {statusLine}
        </motion.p>

        {/* Big headline */}
        <div className="relative mb-8">
          {/* Sparkles behind the headline */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1.2}
              particleDensity={40}
              particleColor={accentColor}
              speed={0.8}
            />
          </div>
          {headline.map((word, wi) => (
            <div key={word} className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }} animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2 + wi * 0.14, ease }}
                className="font-display leading-none tracking-tight"
                style={{
                  fontSize: "clamp(4rem, 13vw, 10rem)",
                  ...(wi === 0
                    ? { color: accentColor }
                    : { WebkitTextStroke: `1px ${accentColor}55`, color: "transparent" }),
                }}
              >
                {word}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease }}
          className="mb-8 max-w-xl text-base leading-relaxed text-white/50 md:text-lg"
        >
          {bio}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#missions"
            className="rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{ background: accentColor, color: "#000" }}
          >
            {cta1}
          </a>
          <a
            href="#about"
            className="rounded-full border px-8 py-4 text-sm text-white/60 transition-all duration-300 hover:text-white"
            style={{ borderColor: `${accentColor}40` }}
          >
            {cta2}
          </a>
          <button
            onClick={goToGallery}
            className="rounded-full border px-8 py-4 text-sm transition-all duration-300 hover:scale-105"
            style={{ borderColor: `${accentColor}60`, color: accentColor, background: `${accentColor}10` }}
          >
            ⊞ Gallery
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-8 right-10 hidden md:flex flex-col items-center gap-2"
          style={{ color: `${accentColor}60` }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-12 w-px"
            style={{ background: `linear-gradient(to bottom, ${accentColor}, transparent)` }}
          />
        </motion.div>
      </section>

      {/* ── QUOTE / ABOUT SECTION ───────────────────────────────── */}
      <section
        id="about"
        className="relative z-10 border-y px-6 py-24 md:px-16"
        style={{ borderColor: `${accentColor}15` }}
      >
        <div className="mx-auto max-w-6xl">
          <motion.blockquote
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.9, ease }}
            className="font-display text-3xl font-medium leading-snug tracking-tight md:text-5xl"
          >
            {quote}
          </motion.blockquote>
        </div>
      </section>

      {/* ── PROJECTS / MISSIONS SECTION ─────────────────────────── */}
      <section id="missions" className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ ease }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em]"
          style={{ color: accentColor }}
        >
          {projectsLabel}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1, ease }}
          className="mb-16 font-display text-4xl font-bold tracking-tight md:text-6xl"
        >
          {projectsHeading[0]}{" "}
          <span style={{ WebkitTextStroke: `1px ${accentColor}50`, color: "transparent" }}>
            {projectsHeading[1]}
          </span>
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 2) * 0.12, ease }}
              className="group rounded-2xl border bg-white/[0.02] p-7 transition-all duration-500"
              style={{ borderColor: `${accentColor}12` }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${accentColor}40`;
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${glowColor}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${accentColor}12`;
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <div className="mb-4 flex items-start justify-between">
                <h3
                  className="font-display text-xl font-semibold transition-colors duration-300"
                  style={{ color: "white" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = accentColor)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "white")}
                >
                  {p.title}
                </h3>
                <span className="font-mono text-xs text-white/30">{p.year}</span>
              </div>
              <p className="mb-5 text-sm leading-relaxed text-white/50">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-3 py-1 font-mono text-[11px]"
                    style={{ borderColor: `${accentColor}20`, color: `${accentColor}80` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PHOTO GALLERY ───────────────────────────────────────── */}
      <HeroGallery slug={slug} accentColor={accentColor} heroName={config.name} />

      {/* ── EXTRAS (3D STATUE + GAME) ────────────────────────────── */}
      <HeroExtrasWrapper
        slug={slug}
        accentColor={accentColor}
        sectionLabel={statsLabel}
        title={statsTitle}
        titleStroke={statsStroke}
        game={game}
      />

      {/* ── VORTEX CTA ───────────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden">
        <Vortex
          backgroundColor="transparent"
          baseHue={parseInt(accentColor.replace("#",""), 16) % 360}
          particleCount={300}
          className="flex min-h-[260px] flex-col items-center justify-center gap-6 px-6 py-16 text-center"
        >
          <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl" style={{ color: accentColor }}>
            Enter the {config.name} Universe
          </h3>
          <p className="max-w-sm text-sm text-white/50">
            Every hero. Every world. Built at the speed of light.
          </p>
          <a
            href="/"
            className="rounded-full px-8 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{ background: accentColor, color: "#000" }}
          >
            ← Back to Portal
          </a>
        </Vortex>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <footer
        className="relative z-10 border-t py-10 text-center"
        style={{ borderColor: `${accentColor}15` }}
      >
        <p className="font-mono text-xs text-white/20">
          {config.faction} © 2026 — Part of the Multiverse of Devs
        </p>
      </footer>
    </main>
  );
}
