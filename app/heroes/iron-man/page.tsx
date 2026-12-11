"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import RepulsorGame from "@/components/games/repulsor-game";

export default function IronManWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "iron-man",
        name: "Iron Man",
        alias: "Tony Stark",
        accentColor: "#ef4444",
        glowColor: "rgba(239,68,68,0.15)",
        gradient: "from-red-700 via-red-500 to-yellow-500",
        faction: "Stark Industries",
        statusLine: "Stark Industries — Online",
        headline: ["IRON", "MAN"],
        bio: "Genius. Billionaire. Playboy. Philanthropist. Full-stack developer. I build things that work — even when I'm not wearing the suit.",
        cta1: "View Missions",
        cta2: "About Stark",
        quote: (
          <>
            I am{" "}
            <span style={{ color: "#ef4444" }}>Iron Man.</span>{" "}
            <span className="text-white/30">
              And so is every line of clean, purposeful code I ship.
            </span>
          </>
        ),
        projectsLabel: "Mission logs",
        projectsHeading: ["Operations", "Completed"],
        projects: [
          {
            title: "J.A.R.V.I.S. OS",
            desc: "AI-driven home automation interface with voice command and predictive UX.",
            tags: ["React", "AI", "WebSockets"],
            year: "2026",
          },
          {
            title: "Stark HUD",
            desc: "Real-time heads-up display dashboard for combat analytics and telemetry.",
            tags: ["Three.js", "WebGL", "D3.js"],
            year: "2025",
          },
          {
            title: "Arc Reactor Monitor",
            desc: "Energy output visualization with live waveforms and threshold alerts.",
            tags: ["Next.js", "Canvas API"],
            year: "2025",
          },
          {
            title: "Iron Fleet CMS",
            desc: "Mission control panel for managing the Iron Legion — 50+ suit variants.",
            tags: ["TypeScript", "Prisma", "tRPC"],
            year: "2024",
          },
        ],
        statsLabel: "Stark Arsenal",
        statsTitle: "Suit &",
        statsStroke: "Systems",
        game: <RepulsorGame />,
      }}
    />
  );
}
