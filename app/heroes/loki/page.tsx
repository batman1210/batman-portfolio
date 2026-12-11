"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import MirrorGame from "@/components/games/mirror-game";

export default function LokiWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "loki",
        name: "Loki",
        alias: "God of Mischief",
        accentColor: "#22c55e",
        glowColor: "rgba(34,197,94,0.15)",
        gradient: "from-green-900 via-green-700 to-yellow-600",
        faction: "Asgard",
        statusLine: "TVA — Variant Detected",
        headline: ["LOKI", "VARIANT"],
        bio: "I am burdened with glorious purpose. And flawless page transitions. I am the God of Mischief — and my code is never what you expect, yet always what you need.",
        cta1: "View Schemes",
        cta2: "The Mischief",
        quote: (
          <>
            I am{" "}
            <span style={{ color: "#22c55e" }}>Loki</span>{" "}
            <span className="text-white/30">
              — and I will never be burdened by a failed deployment again.
            </span>
          </>
        ),
        projectsLabel: "Mischievous schemes",
        projectsHeading: ["Illusions", "Architected"],
        projects: [
          {
            title: "Illusion Engine",
            desc: "CSS-only visual trickery toolkit — morphing shapes, mirror effects, optical illusions.",
            tags: ["CSS", "SVG", "React"],
            year: "2026",
          },
          {
            title: "TVA Timeline",
            desc: "Git branch visualizer — multi-timeline interactive graph with variant detection.",
            tags: ["D3.js", "Git API", "React"],
            year: "2025",
          },
          {
            title: "Tesseract Cache",
            desc: "Space-folding Redis wrapper — infinite storage in zero perceived latency.",
            tags: ["Redis", "Node.js", "TypeScript"],
            year: "2025",
          },
          {
            title: "Nexus Event Tracker",
            desc: "Real-time event sourcing system with time-branch conflict resolution.",
            tags: ["Kafka", "PostgreSQL", "CQRS"],
            year: "2024",
          },
        ],
        statsLabel: "Mischief Arsenal",
        statsTitle: "Mirror &",
        statsStroke: "Illusion",
        game: <MirrorGame />,
      }}
    />
  );
}
