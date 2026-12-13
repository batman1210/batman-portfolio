"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroStatue = dynamic(() => import("@/components/three/hero-statue"), {
  ssr: false,
  loading: () => (
    <div className="h-72 w-full animate-pulse rounded-xl bg-white/[0.04]" />
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroExtrasWrapper({
  slug,
  accentColor,
  sectionLabel,
  title,
  titleStroke,
  game,
}: {
  slug: string;
  accentColor: string;
  sectionLabel: string;
  title: string;
  titleStroke: string;
  game: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:px-16">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ ease }}
        className="mb-3 font-mono text-sm uppercase tracking-[0.3em]"
        style={{ color: accentColor }}
      >
        {sectionLabel}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, ease }}
        className="mb-16 font-display text-4xl font-bold tracking-tight text-white md:text-5xl"
      >
        {title}{" "}
        <span style={{ WebkitTextStroke: `1px ${accentColor}40`, color: "transparent" }}>
          {titleStroke}
        </span>
      </motion.h2>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* 3D statue — lazy loaded, shows pulse skeleton while Three.js boots */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <p
            className="mb-4 font-mono text-xs uppercase tracking-widest"
            style={{ color: `${accentColor}60` }}
          >
            3D Statue — Drag to rotate
          </p>
          <HeroStatue slug={slug} accentColor={accentColor} />
        </motion.div>

        {/* Game panel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <p
            className="mb-4 font-mono text-xs uppercase tracking-widest"
            style={{ color: `${accentColor}60` }}
          >
            Mini Game
          </p>
          {game}
        </motion.div>
      </div>
    </section>
  );
}
