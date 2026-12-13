"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useTransition } from "@/context/transition-context";
import { GlowingEffect } from "@/components/ui/glowing-effect";

export type HeroConfig = {
  slug: string;
  name: string;
  alias: string;
  tagline: string;
  accentColor: string;
  glowColor: string;
  image: string | null;
  gradient: string;
  faction: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroCard({
  hero,
  index,
}: {
  hero: HeroConfig;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { triggerTransition, phase } = useTransition();
  const busy = phase !== "idle";

  // Prefetch route on mount so navigation is instant
  useEffect(() => {
    router.prefetch(`/heroes/${hero.slug}`);
  }, [router, hero.slug]);

  // Auto-detect thumbnail from API if no static image is set
  const [thumbnail, setThumbnail] = useState<string | null>(hero.image);

  useEffect(() => {
    if (hero.image) return;
    fetch(`/api/hero-media/${hero.slug}`)
      .then((r) => r.json())
      .then(({ images }: { images: string[] }) => {
        if (images.length > 0) setThumbnail(images[0]);
      })
      .catch(() => {});
  }, [hero.slug, hero.image]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 300, damping: 30 });

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const onMouseLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const handleClick = () => {
    if (busy) return; // prevent double-fire during animation
    triggerTransition(hero.accentColor, () => {
      router.push(`/heroes/${hero.slug}`);
    });
  };

  return (
    <motion.div
      ref={ref}
      data-cursor="hover"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.07, ease }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={handleClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        cursor: busy ? "default" : "pointer",
        pointerEvents: busy ? "none" : "auto",
      }}
      className="group block [perspective:1200px]"
    >
      <div
        className="relative overflow-hidden rounded-2xl border bg-white/[0.02] transition-[border-color,box-shadow] duration-300"
        style={{ borderColor: `color-mix(in srgb, ${hero.accentColor} 20%, transparent)` }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = `color-mix(in srgb, ${hero.accentColor} 60%, transparent)`;
          el.style.boxShadow = `0 0 32px ${hero.glowColor}, 0 0 64px ${hero.glowColor}`;
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = `color-mix(in srgb, ${hero.accentColor} 20%, transparent)`;
          el.style.boxShadow = "none";
        }}
      >
        {/* GlowingEffect on hover */}
        <GlowingEffect disabled={false} spread={30} proximity={80} borderWidth={1} />
        {/* Thumbnail */}
        <div className="relative h-56 overflow-hidden">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={hero.name}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className={`h-full w-full bg-gradient-to-br ${hero.gradient} transition-transform duration-500 group-hover:scale-105`} />
          )}

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

          {/* Shine sweep */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          {/* Faction badge */}
          <span
            className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest backdrop-blur-sm"
            style={{ color: hero.accentColor }}
          >
            {hero.faction}
          </span>

          {/* Hero name */}
          <div className="absolute bottom-4 left-5 right-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
              {hero.alias}
            </p>
            <h3
              className="font-display text-2xl font-bold leading-tight tracking-tight"
              style={{ color: hero.accentColor }}
            >
              {hero.name}
            </h3>
          </div>

          {/* Arrow */}
          <span
            className="absolute bottom-5 right-5 text-xl opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
            style={{ color: hero.accentColor }}
          >
            ↗
          </span>
        </div>

        {/* Tagline */}
        <div className="p-5">
          <p className="text-sm leading-relaxed text-white/50 transition-colors duration-300 group-hover:text-white/70">
            {hero.tagline}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
