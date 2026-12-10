"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BatIcon from "./bat-icon";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-2">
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

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 md:px-10"
    >
      {/* Gotham night sky */}
      <div
        className="orb left-[-15%] top-[-20%] h-[600px] w-[600px]"
        style={{ "--orb-color": "rgba(247,198,8,0.16)" } as React.CSSProperties}
      />
      <div
        className="orb bottom-[-25%] right-[-10%] h-[550px] w-[550px]"
        style={{
          "--orb-color": "rgba(143,166,188,0.18)",
          animationDelay: "-4s",
        } as React.CSSProperties}
      />
      <div
        className="orb left-[30%] top-[10%] h-[350px] w-[350px]"
        style={{
          "--orb-color": "rgba(247,198,8,0.10)",
          animationDelay: "-8s",
        } as React.CSSProperties}
      />

      {/* Bat-signal spotlight */}
      <div className="bat-signal" aria-hidden="true">
        <BatIcon />
      </div>

      {/* Rotating conic sheen behind the headline */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2">
        <div
          className="conic-sheen h-full w-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(247,198,8,0.10) 60deg, transparent 130deg, rgba(143,166,188,0.12) 220deg, transparent 300deg)",
            maskImage:
              "radial-gradient(circle, transparent 20%, black 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black, transparent)",
        }}
      />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto w-full max-w-7xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 font-mono text-sm text-muted"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
          Bat-Signal: ON — available for freelance work
        </motion.p>

        <h1 className="font-display text-[13vw] font-bold leading-[0.95] tracking-tight md:text-[9vw] lg:text-[8vw]">
          <Line delay={0.3}>GOTHAM-GRADE</Line>
          <Line delay={0.42}>
            <span className="bg-gradient-to-r from-accent via-amber-300 to-accent-2 bg-clip-text text-transparent">
              DIGITAL
            </span>{" "}
            <span className="text-stroke">VIGILANTE</span>
          </Line>
          <Line delay={0.54}>EXPERIENCES</Line>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease }}
            className="max-w-md text-base leading-relaxed text-muted md:text-lg"
          >
            I&apos;m Batman — a creative developer turning ideas into
            immersive, animation-rich websites. Bad UI doesn&apos;t survive
            here. Justice delivered at 60fps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease }}
            className="flex items-center gap-4"
          >
            <a
              href="#work"
              className="group relative overflow-hidden rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background"
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-background">
                View my case files
              </span>
              <span className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-out group-hover:translate-y-0" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-8 py-4 text-sm transition-colors duration-300 hover:border-accent-2 hover:text-accent-2"
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
