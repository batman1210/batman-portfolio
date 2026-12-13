"use client";

import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import dynamic from "next/dynamic";

const EncryptedText = dynamic(
  () => import("@/components/ui/encrypted-text").then((m) => m.EncryptedText),
  { ssr: false }
);

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function PortalHero() {
  return (
    <section className="relative flex min-h-[70vh] flex-col justify-center overflow-hidden px-6 pb-10 pt-32 md:px-10 md:pt-40">
      {/* Aceternity Spotlights */}
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="rgba(220,38,38,0.6)"
      />
      <Spotlight
        className="top-10 right-0"
        fill="rgba(168,85,247,0.4)"
      />

      {/* Cosmic orbs */}
      <div
        className="orb left-[-10%] top-[-15%] h-[500px] w-[500px]"
        style={{ "--orb-color": "rgba(220,38,38,0.12)" } as React.CSSProperties}
      />
      <div
        className="orb bottom-[-20%] right-[-8%] h-[450px] w-[450px]"
        style={{ "--orb-color": "rgba(234,179,8,0.10)", animationDelay: "-5s" } as React.CSSProperties}
      />
      <div
        className="orb left-[40%] top-[20%] h-[300px] w-[300px]"
        style={{ "--orb-color": "rgba(139,92,246,0.10)", animationDelay: "-10s" } as React.CSSProperties}
      />

      {/* Rotating conic sheen */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2">
        <div
          className="conic-sheen h-full w-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(220,38,38,0.08) 60deg, transparent 130deg, rgba(234,179,8,0.08) 200deg, transparent 270deg, rgba(139,92,246,0.08) 320deg, transparent 360deg)",
            maskImage:
              "radial-gradient(circle, transparent 20%, black 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 font-mono text-sm text-white/40"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Marvel Cinematic Universe — Developer Edition
        </motion.p>

        <h1 className="font-display text-[11vw] font-bold leading-[0.9] tracking-tight md:text-[8vw] lg:text-[7vw]">
          <Line delay={0.3}>THE</Line>
          <Line delay={0.42}>
            <span className="bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 bg-clip-text text-transparent">
              MULTIVERSE
            </span>
          </Line>
          <Line delay={0.54}>
            <span className="mcu-text-stroke">OF DEVS</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="mt-10 max-w-lg text-base leading-relaxed text-white/50 md:text-lg"
        >
          <EncryptedText
            text="Every hero. Every universe. One portal. Choose your champion and enter their world — built at the speed of light, animated at 60fps."
            revealDelayMs={18}
            flipDelayMs={40}
            encryptedClassName="text-white/20"
            revealedClassName="text-white/50"
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
          className="mt-8"
        >
          <a
            href="#heroes"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white"
          >
            <span className="relative z-10">Assemble the roster</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            <span className="absolute inset-0 -translate-x-full bg-red-500 transition-transform duration-500 group-hover:translate-x-0" />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/30"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-red-500 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
