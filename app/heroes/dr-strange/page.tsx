"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import SlingRingGame from "@/components/games/sling-ring-game";

export default function DrStrangeWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "dr-strange",
        name: "Dr. Strange",
        alias: "Sorcerer Supreme",
        accentColor: "#f59e0b",
        glowColor: "rgba(245,158,11,0.15)",
        gradient: "from-blue-950 via-indigo-700 to-amber-500",
        faction: "Masters of Mystic Arts",
        statusLine: "Sanctum Sanctorum — Active",
        headline: ["DOCTOR", "STRANGE"],
        bio: "I've seen 14 million futures. In all of them, the UI ships on time. I am the Sorcerer Supreme — master of the mystic arts and runtime optimisation.",
        cta1: "Open a Portal",
        cta2: "The Eye",
        quote: (
          <>
            Dormammu,{" "}
            <span style={{ color: "#f59e0b" }}>I've come to bargain.</span>{" "}
            <span className="text-white/30">Ship the feature or we do this forever.</span>
          </>
        ),
        projectsLabel: "Mystical constructs",
        projectsHeading: ["Spells", "Engineered"],
        projects: [
          {
            title: "Sling Ring Router",
            desc: "Portal-based navigation system — teleport users to any page instantly.",
            tags: ["Next.js", "React", "GSAP"],
            year: "2026",
          },
          {
            title: "Eye of Agamotto",
            desc: "Time-reversal state machine — undo any action up to 1000 steps back.",
            tags: ["Zustand", "Immer", "TypeScript"],
            year: "2025",
          },
          {
            title: "Mirror Dimension",
            desc: "Infinite scroll canvas with fractal geometry and depth simulation.",
            tags: ["Three.js", "WebGL", "GLSL"],
            year: "2025",
          },
          {
            title: "Sanctum CMS",
            desc: "Knowledge management platform for 300+ occult documents with semantic search.",
            tags: ["Next.js", "Algolia", "MDX"],
            year: "2024",
          },
        ],
        statsLabel: "Mystic Arsenal",
        statsTitle: "Portal &",
        statsStroke: "Sorcery",
        game: <SlingRingGame />,
      }}
    />
  );
}
