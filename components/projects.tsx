"use client";

import Image from "next/image";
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
  image: string;
  link: string;
};

const projects: Project[] = [
  {
    title: "Nebula Dashboard",
    description:
      "Real-time analytics platform with live data visualizations, customizable widgets, and a command palette.",
    tags: ["Next.js", "TypeScript", "D3.js"],
    year: "2026",
    image: "/images/batman/bat-6.jpg",
    link: "/work/nebula-dashboard",
  },
  {
    title: "Aurora Commerce",
    description:
      "Headless e-commerce experience with 3D product previews, cart micro-interactions, and one-page checkout.",
    tags: ["React", "Three.js", "Stripe"],
    year: "2025",
    image: "/images/batman/bat-1.jpg",
    link: "/work/aurora-commerce",
  },
  {
    title: "Streamflix",
    description:
      "A Netflix-style streaming clone with plan selection, email validation, and animated FAQ sections.",
    tags: ["Next.js", "Framer Motion", "Clone"],
    year: "2025",
    image: "/images/batman/bat-2.jpg",
    link: "/work/streamflix",
  },
  {
    title: "Orbit Portfolio",
    description:
      "Award-style portfolio featuring WebGL particle fields, scroll-driven storytelling, and page transitions.",
    tags: ["Next.js", "GSAP", "WebGL"],
    year: "2024",
    image: "/images/batman/bat-3.png",
    link: "/work/orbit-portfolio",
  },
  {
    title: "Echo Music",
    description:
      "Streaming interface with audio-reactive visualizers, waveform scrubbing, and playlist drag-and-drop.",
    tags: ["React", "Web Audio API"],
    year: "2024",
    image: "/images/batman/bat-7.jpg",
    link: "/work/echo-music",
  },
  {
    title: "Terra Travel",
    description:
      "Interactive travel journal with parallax maps, cinematic photo reveals, and itinerary animations.",
    tags: ["Next.js", "Mapbox", "Lenis"],
    year: "2023",
    image: "/images/batman/bat-5.jpg",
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
        <div className="relative h-64 overflow-hidden md:h-72">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 transition-opacity duration-500 group-hover:opacity-40" />
          <span className="absolute bottom-4 right-6 font-display text-8xl font-bold text-white/25 transition-transform duration-700 group-hover:scale-110 drop-shadow-lg">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Hover shine */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <span className="absolute left-5 top-5 rounded-full bg-black/50 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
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
            Case files
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            Crimes solved
            <br />
            <span className="text-stroke">with code</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          A few cases from the Batcave — each one an excuse to push motion
          and interaction a little further.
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
