"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import ChaosGame from "@/components/games/chaos-game";

export default function ScarletWitchWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "scarlet-witch",
        name: "Scarlet Witch",
        alias: "Wanda Maximoff",
        accentColor: "#f43f5e",
        glowColor: "rgba(244,63,94,0.15)",
        gradient: "from-red-950 via-red-700 to-rose-400",
        faction: "Avengers",
        statusLine: "Chaos Magic — Engaged",
        headline: ["SCARLET", "WITCH"],
        bio: "Chaos magic. Chaos code. Beautiful outcomes either way. I rewrite reality — and legacy codebases — with a flick of my wrist.",
        cta1: "Enter the Hex",
        cta2: "My Power",
        quote: (
          <>
            I am{" "}
            <span style={{ color: "#f43f5e" }}>the Scarlet Witch</span>
            <span className="text-white/30">
              {" "}— and I don&apos;t need you to tell me what I can or cannot build.
            </span>
          </>
        ),
        projectsLabel: "Chaos constructs",
        projectsHeading: ["Reality", "Rewritten"],
        projects: [
          {
            title: "Hex Reality Engine",
            desc: "WebGL reality-bending shader system — procedural world generation.",
            tags: ["Three.js", "GLSL", "React"],
            year: "2026",
          },
          {
            title: "WandaVision UI",
            desc: "Retro TV aesthetic component library — sitcom-era design tokens.",
            tags: ["React", "Tailwind", "CSS"],
            year: "2025",
          },
          {
            title: "Mind Stone ML",
            desc: "Emotion detection API using facial landmark analysis.",
            tags: ["Python", "TensorFlow", "FastAPI"],
            year: "2025",
          },
          {
            title: "Darkhold Compiler",
            desc: "Custom DSL interpreter — write spells, compile to optimised WebAssembly.",
            tags: ["WASM", "Rust", "LLVM"],
            year: "2024",
          },
        ],
        statsLabel: "Chaos Arsenal",
        statsTitle: "Chaos &",
        statsStroke: "Magic",
        game: <ChaosGame />,
      }}
    />
  );
}
