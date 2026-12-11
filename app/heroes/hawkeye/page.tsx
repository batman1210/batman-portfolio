"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import ArrowGame from "@/components/games/arrow-game";

export default function HawkeyeWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "hawkeye",
        name: "Hawkeye",
        alias: "Clint Barton",
        accentColor: "#7c3aed",
        glowColor: "rgba(124,58,237,0.15)",
        gradient: "from-zinc-900 via-violet-900 to-violet-600",
        faction: "Avengers",
        statusLine: "Avengers HQ — On Target",
        headline: ["HAWK", "EYE"],
        bio: "Never misses. Not a shot. Not a pixel. Not a deadline. I'm the Avenger without powers — which means I had to build mine from scratch. Just like this site.",
        cta1: "View Targets",
        cta2: "The Archer",
        quote: (
          <>
            The others have{" "}
            <span style={{ color: "#7c3aed" }}>powers.</span>{" "}
            <span className="text-white/30">
              I have precision, patience, and a component library with zero bugs.
            </span>
          </>
        ),
        projectsLabel: "Precision shots",
        projectsHeading: ["Targets", "Hit"],
        projects: [
          {
            title: "Arrow Flight Sim",
            desc: "Physics engine simulating projectile trajectories with wind resistance.",
            tags: ["Canvas API", "React", "Matter.js"],
            year: "2026",
          },
          {
            title: "Trick Shot Analytics",
            desc: "Sports analytics dashboard — shot charts, heat maps, real-time stats.",
            tags: ["D3.js", "React", "WebSockets"],
            year: "2025",
          },
          {
            title: "Lucky Pizza Tracker",
            desc: "Real-time delivery tracking with driver location and ETA prediction.",
            tags: ["Next.js", "Mapbox", "Redis"],
            year: "2025",
          },
          {
            title: "Ronin Mode",
            desc: "Offline-first PWA — full functionality with zero network connection.",
            tags: ["Service Workers", "IndexedDB", "Workbox"],
            year: "2024",
          },
        ],
        statsLabel: "Precision Arsenal",
        statsTitle: "Bow &",
        statsStroke: "Arrow",
        game: <ArrowGame />,
      }}
    />
  );
}
