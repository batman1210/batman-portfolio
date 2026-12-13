"use client";

import dynamic from "next/dynamic";

const SparklesCore = dynamic(
  () => import("@/components/ui/sparkles").then((m) => m.SparklesCore),
  { ssr: false }
);

export default function HeroSparkles({ accentColor }: { accentColor: string }) {
  return (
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
  );
}
