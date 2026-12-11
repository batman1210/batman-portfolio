"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import DoomBlastGame from "@/components/games/doom-blast-game";

export default function DrDoomWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "dr-doom",
        name: "Dr. Doom",
        alias: "Victor Von Doom",
        accentColor: "#16a34a",
        glowColor: "rgba(22,163,74,0.15)",
        gradient: "from-zinc-900 via-green-900 to-yellow-700",
        faction: "Latveria",
        statusLine: "Latveria — Under Doom's Rule",
        headline: ["DOCTOR", "DOOM"],
        bio: "Doom does not explain himself. The code speaks. It always wins. I am the ruler of Latveria and the only developer who reviews his own pull requests.",
        cta1: "Doom Commands",
        cta2: "The Iron Mask",
        quote: (
          <>
            Doom is{" "}
            <span style={{ color: "#16a34a" }}>inevitable.</span>{" "}
            <span className="text-white/30">Your CI/CD pipeline will bow to Latveria.</span>
          </>
        ),
        projectsLabel: "Latverian conquest",
        projectsHeading: ["World", "Domination"],
        projects: [
          {
            title: "Iron Mask OS",
            desc: "Fully encrypted personal OS — Doom-only biometrics, zero external access.",
            tags: ["Rust", "Linux", "Security"],
            year: "2026",
          },
          {
            title: "Latverian Parliament",
            desc: "E-governance platform — citizen services, decree publishing, digital ID.",
            tags: ["Next.js", "PostgreSQL", "Auth.js"],
            year: "2025",
          },
          {
            title: "Doom Armor HUD",
            desc: "Neural interface dashboard — thought-to-command latency under 2ms.",
            tags: ["WebGL", "BCI", "WebSockets"],
            year: "2025",
          },
          {
            title: "Time Platform",
            desc: "Chrono-displacement engine — deterministic time-travel state machine.",
            tags: ["Haskell", "FRP", "Temporal"],
            year: "2024",
          },
        ],
        statsLabel: "Doom Arsenal",
        statsTitle: "Iron &",
        statsStroke: "Doom",
        game: <DoomBlastGame />,
      }}
    />
  );
}
