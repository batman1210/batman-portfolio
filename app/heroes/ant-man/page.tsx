"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import SizeShiftGame from "@/components/games/size-shift-game";

export default function AntManWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "ant-man",
        name: "Ant-Man",
        alias: "Scott Lang",
        accentColor: "#ef4444",
        glowColor: "rgba(239,68,68,0.15)",
        gradient: "from-red-900 via-red-600 to-zinc-800",
        faction: "Avengers",
        statusLine: "Quantum Realm — Navigating",
        headline: ["ANT", "MAN"],
        bio: "Sometimes the smallest details make the biggest impact. Micro-interactions, obviously. I can shrink to the size of an ant and still write readable code.",
        cta1: "Go Quantum",
        cta2: "The Suit",
        quote: (
          <>
            Is it{" "}
            <span style={{ color: "#ef4444" }}>too late</span>{" "}
            <span className="text-white/30">
              to point out that the quantum tunnel also runs on React?
            </span>
          </>
        ),
        projectsLabel: "Quantum missions",
        projectsHeading: ["Micro", "Interactions"],
        projects: [
          {
            title: "Pym Particle Engine",
            desc: "Dynamic scaling system — components that resize fluidly across all breakpoints.",
            tags: ["CSS Container Queries", "React", "Tailwind"],
            year: "2026",
          },
          {
            title: "Quantum Realm Map",
            desc: "Infinite zoom canvas — drill down from galaxy to atom without loading.",
            tags: ["Three.js", "WebGL", "LOD"],
            year: "2025",
          },
          {
            title: "Ant Colony Router",
            desc: "Distributed caching layer with ant-colony algorithm path optimisation.",
            tags: ["Redis", "Go", "Algorithms"],
            year: "2025",
          },
          {
            title: "Hope's Wasp UI",
            desc: "Micro-animation library — 50 hand-crafted transitions under 2KB.",
            tags: ["GSAP", "CSS", "TypeScript"],
            year: "2024",
          },
        ],
        statsLabel: "Quantum Arsenal",
        statsTitle: "Size &",
        statsStroke: "Shift",
        game: <SizeShiftGame />,
      }}
    />
  );
}
