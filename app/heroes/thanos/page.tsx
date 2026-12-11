"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import SnapGame from "@/components/games/snap-game";

export default function ThanosWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "thanos",
        name: "Thanos",
        alias: "The Mad Titan",
        accentColor: "#a855f7",
        glowColor: "rgba(168,85,247,0.15)",
        gradient: "from-purple-900 via-purple-700 to-yellow-600",
        faction: "Infinity",
        statusLine: "The Infinity Gauntlet — Active",
        headline: ["THANOS", "TITAN"],
        bio: "Perfectly balanced. As all code should be. I don't write code for applause — I write it because the universe demands order, efficiency, and balance.",
        cta1: "View Conquest",
        cta2: "The Stones",
        quote: (
          <>
            I am{" "}
            <span style={{ color: "#a855f7" }}>inevitable.</span>{" "}
            <span className="text-white/30">And so is perfect performance at scale.</span>
          </>
        ),
        projectsLabel: "Universal conquest",
        projectsHeading: ["Infinity", "Protocol"],
        projects: [
          {
            title: "Infinity Gauntlet API",
            desc: "Omnipotent REST API — CRUD operations that rewrite reality itself.",
            tags: ["GraphQL", "Prisma", "PostgreSQL"],
            year: "2026",
          },
          {
            title: "Soul Stone Vault",
            desc: "Blockchain-based identity ledger — immutable, eternal, perfectly hashed.",
            tags: ["Solidity", "Ethereum", "IPFS"],
            year: "2025",
          },
          {
            title: "Reality Render",
            desc: "WebGL particle system simulating 14 million possible UI states.",
            tags: ["Three.js", "GLSL", "React"],
            year: "2025",
          },
          {
            title: "Time Debugger",
            desc: "Time-travel debugging tool — rewind state, replay actions, undo the snap.",
            tags: ["Redux", "Immer", "DevTools"],
            year: "2024",
          },
        ],
        statsLabel: "Infinity Arsenal",
        statsTitle: "Snap &",
        statsStroke: "Balance",
        game: <SnapGame />,
      }}
    />
  );
}
