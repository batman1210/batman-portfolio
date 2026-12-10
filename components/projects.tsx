"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

type Project = {
  title: string;
  description: string;
  tags: string[];
  year: string;
  gradient: string;
  link: string;
};

const projects: Project[] = [
  {
    title: "Nebula Dashboard",
    description:
      "Real-time analytics platform with live data visualizations, customizable widgets, and a command palette.",
    tags: ["Next.js", "TypeScript", "D3.js"],
    year: "2026",
    gradient: "from-violet-600 via-purple-500 to-fuchsia-400",
    link: "/work/nebula-dashboard",
  },
  {
    title: "Aurora Commerce",
    description:
      "Headless e-commerce experience with 3D product previews, cart micro-interactions, and one-page checkout.",
    tags: ["React", "Three.js", "Stripe"],
    year: "2025",
    gradient: "from-cyan-500 via-teal-400 to-emerald-300",
    link: "/work/aurora-commerce",
  },
  {
    title: "Streamflix",
    description:
      "A Netflix-style streaming clone with plan selection, email validation, and animated FAQ sections.",
    tags: ["Next.js", "Framer Motion", "Clone"],
    year: "2025",
    gradient: "from-red-600 via-rose-500 to-orange-400",
    link: "/work/streamflix",
  },
  {
    title: "Orbit Portfolio",
    description:
      "Award-style portfolio featuring WebGL particle fields, scroll-driven storytelling, and page transitions.",
    tags: ["Next.js", "GSAP", "WebGL"],
    year: "2024",
    gradient: "from-blue-600 via-indigo-500 to-violet-400",
    link: "/work/orbit-portfolio",
  },
  {
    title: "Echo Music",
    description:
      "Streaming interface with audio-reactive visualizers, waveform scrubbing, and playlist drag-and-drop.",
    tags: ["React", "Web Audio API"],
    year: "2024",
    gradient: "from-lime-400 via-green-400 to-teal-400",
    link: "/work/echo-music",
  },
  {
    title: "Terra Travel",
    description:
      "Interactive travel journal with parallax maps, cinematic photo reveals, and itinerary animations.",
    tags: ["Next.js", "Mapbox", "Lenis"],
    year: "2023",
    gradient: "from-amber-400 via-orange-400 to-red-400",
    link: "/work/terra-travel",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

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

  return (
    <motion.a
      ref={ref}
      href={project.link}
      data-cursor="hover"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group block [perspective:1200px]"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-500 group-hover:border-white/25">
        {/* Visual */}
        <div
          className={`relative h-64 overflow-hidden bg-gradient-to-br md:h-72 ${project.gradient}`}
        >
          <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
          <span className="absolute bottom-4 right-6 font-display text-8xl font-bold text-white/20 transition-transform duration-700 group-hover:scale-110">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Hover shine */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
            {project.year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-7">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <span className="text-xl text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-2">
              ↗
            </span>
          </div>
          <p className="mb-5 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-muted transition-colors group-hover:border-white/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-accent">
            Selected work
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            Projects that
            <br />
            <span className="text-stroke">speak for themselves</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          A few things I&apos;ve designed and built — each one an excuse to push
          motion and interaction a little further.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
