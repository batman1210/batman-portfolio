"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import WebShooterGame from "@/components/games/web-shooter-game";

export default function SpiderManWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "spider-man",
        name: "Spider-Man",
        alias: "Peter Parker",
        accentColor: "#ef4444",
        glowColor: "rgba(239,68,68,0.15)",
        gradient: "from-red-700 via-red-500 to-blue-800",
        faction: "Friendly Neighborhood",
        statusLine: "Queens, NYC — Patrolling",
        headline: ["SPIDER", "MAN"],
        bio: "With great power comes great responsibility. And great animations. I swing through the city — and through commit histories — looking for bugs to squash.",
        cta1: "View Missions",
        cta2: "My Story",
        quote: (
          <>
            I&apos;m just your{" "}
            <span style={{ color: "#ef4444" }}>friendly neighborhood</span>{" "}
            <span className="text-white/30">developer — doing what I can with what I&apos;ve got.</span>
          </>
        ),
        projectsLabel: "Mission logs",
        projectsHeading: ["Web-Slinging", "Projects"],
        projects: [
          {
            title: "Web-Shooter OS",
            desc: "Real-time web scraper with smart indexing and ML-based content extraction.",
            tags: ["Python", "Scrapy", "TensorFlow"],
            year: "2026",
          },
          {
            title: "Spider-Sense Alert",
            desc: "Anomaly detection system — catches bugs before they hit production.",
            tags: ["Node.js", "Sentry", "DataDog"],
            year: "2025",
          },
          {
            title: "NYC Transit Map",
            desc: "Interactive 3D subway map with live delays, crowd predictions.",
            tags: ["Three.js", "React", "GTFS"],
            year: "2025",
          },
          {
            title: "Daily Bugle CMS",
            desc: "News publication platform — markdown editor, media library, comment moderation.",
            tags: ["Next.js", "MDX", "Tailwind"],
            year: "2024",
          },
        ],
        statsLabel: "Spider Arsenal",
        statsTitle: "Web &",
        statsStroke: "Power",
        game: <WebShooterGame />,
      }}
    />
  );
}
