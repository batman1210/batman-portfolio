"use client";

import dynamic from "next/dynamic";

const Vortex = dynamic(
  () => import("@/components/ui/vortex").then((m) => m.Vortex),
  { ssr: false }
);

export default function HeroVortex({
  accentColor,
  heroName,
}: {
  accentColor: string;
  heroName: string;
}) {
  return (
    <Vortex
      backgroundColor="transparent"
      particleCount={300}
      className="flex min-h-[260px] flex-col items-center justify-center gap-6 px-6 py-16 text-center"
    >
      <h3
        className="font-display text-3xl font-bold tracking-tight md:text-4xl"
        style={{ color: accentColor }}
      >
        Enter the {heroName} Universe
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
  );
}
