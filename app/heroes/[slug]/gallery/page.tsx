"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { heroes } from "@/lib/heroes";
import HeroBackground from "@/components/hero-background";
import HeroGallery from "@/components/hero-gallery";
import ScrollProgress from "@/components/scroll-progress";
import { useTransition } from "@/context/transition-context";
import { useRouter } from "next/navigation";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroGalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const hero = heroes.find((h) => h.slug === slug);
  if (!hero) notFound();

  const router = useRouter();
  const { triggerTransition } = useTransition();

  const goBack = () => {
    triggerTransition(hero.accentColor, () => router.push(`/heroes/${slug}`));
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white">
      <ScrollProgress />
      <HeroBackground
        slug={slug}
        accentColor={hero.accentColor}
        glowColor={hero.glowColor}
        gradient={hero.gradient}
      />

      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed left-5 top-5 z-50"
      >
        <button
          onClick={goBack}
          className="flex items-center gap-2 rounded-full border bg-black/40 px-4 py-2 text-sm backdrop-blur-md transition-all duration-300 hover:-translate-x-1"
          style={{ borderColor: `${hero.accentColor}40`, color: hero.accentColor }}
        >
          ← Back to {hero.name}
        </button>
      </motion.div>

      {/* Page header */}
      <div className="relative z-10 px-6 pb-4 pt-32 md:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-3 font-mono text-sm uppercase tracking-[0.35em]"
            style={{ color: hero.accentColor }}
          >
            <span className="mr-3 inline-block h-2 w-2 animate-pulse rounded-full" style={{ background: hero.accentColor }} />
            {hero.faction} — Photo Archive
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease }}
              className="font-display font-bold leading-none tracking-tight"
              style={{ fontSize: "clamp(3rem, 10vw, 8rem)", color: hero.accentColor }}
            >
              {hero.name}
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.28, ease }}
              className="font-display font-bold leading-none tracking-tight"
              style={{
                fontSize: "clamp(3rem, 10vw, 8rem)",
                WebkitTextStroke: `1px ${hero.accentColor}50`,
                color: "transparent",
              }}
            >
              Gallery
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <HeroGallery slug={slug} accentColor={hero.accentColor} heroName={hero.name} />

      <footer
        className="relative z-10 border-t py-10 text-center"
        style={{ borderColor: `${hero.accentColor}15` }}
      >
        <p className="font-mono text-xs text-white/20">
          {hero.faction} © 2026 — Part of the Multiverse of Devs
        </p>
      </footer>
    </main>
  );
}
