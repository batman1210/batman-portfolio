"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years protecting the web" },
  { value: "25+", label: "Crimes (bad UIs) solved" },
  { value: "60fps", label: "Motion, always" },
];

const services = [
  {
    title: "Creative Development",
    description:
      "Interactive websites with scroll-driven stories, WebGL scenes, and physics-based motion.",
  },
  {
    title: "UI Engineering",
    description:
      "Pixel-perfect, accessible interfaces built with React, Next.js, and modern CSS.",
  },
  {
    title: "Motion Design",
    description:
      "Micro-interactions, page transitions, and animation systems that make products feel alive.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  return (
    <section id="about" className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-accent"
        >
          The man behind the mask
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-16 max-w-4xl font-display text-3xl font-medium leading-snug tracking-tight md:mb-24 md:text-5xl"
        >
          I believe a website shouldn&apos;t just{" "}
          <span className="text-muted">work</span> — it should{" "}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            strike
          </span>{" "}
          like the Bat. Every scroll, hover, and transition is a chance to
          make someone smile.
        </motion.h2>

        {/* Stats */}
        <div className="mb-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 md:mb-28">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              className="bg-background p-8 md:p-10"
            >
              <p className="mb-2 font-display text-5xl font-bold text-accent-2 md:text-6xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Services */}
        <div className="grid gap-10 md:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease }}
              className="group border-t border-white/15 pt-6 transition-colors duration-300 hover:border-accent"
            >
              <span className="mb-4 block font-mono text-xs text-muted">
                0{i + 1}
              </span>
              <h3 className="mb-3 font-display text-xl font-semibold transition-colors duration-300 group-hover:text-accent">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
