"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import ShieldGame from "@/components/games/shield-game";

export default function CaptainAmericaWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "captain-america",
        name: "Captain America",
        alias: "Steve Rogers",
        accentColor: "#3b82f6",
        glowColor: "rgba(59,130,246,0.15)",
        gradient: "from-blue-900 via-blue-600 to-red-500",
        faction: "S.H.I.E.L.D.",
        statusLine: "S.H.I.E.L.D. — Active",
        headline: ["CAPTAIN", "AMERICA"],
        bio: "I can do this all day. Clean code. Pixel-perfect layouts. No compromises, no shortcuts. The first Avenger — and the last one to push broken builds.",
        cta1: "View Operations",
        cta2: "The Mission",
        quote: (
          <>
            I don&apos;t like{" "}
            <span style={{ color: "#3b82f6" }}>bullies.</span>{" "}
            <span className="text-white/30">
              I don&apos;t care where they come from — sloppy code, broken layouts, or missing tests.
            </span>
          </>
        ),
        projectsLabel: "Field operations",
        projectsHeading: ["Missions", "Completed"],
        projects: [
          {
            title: "Shield Protocol",
            desc: "Zero-trust security layer — multi-factor auth with biometric fallback.",
            tags: ["Next.js", "Auth.js", "TypeScript"],
            year: "2026",
          },
          {
            title: "Brooklyn Dashboard",
            desc: "Real-time ops command center with live threat feeds and unit tracking.",
            tags: ["React", "WebSockets", "Tailwind"],
            year: "2025",
          },
          {
            title: "Super Soldier Registry",
            desc: "Global hero database with encrypted profiles and mission history.",
            tags: ["PostgreSQL", "Prisma", "GraphQL"],
            year: "2025",
          },
          {
            title: "Vibranium UI",
            desc: "Indestructible design system — WCAG AAA, zero-dependency, tree-shakeable.",
            tags: ["React", "Storybook", "CSS"],
            year: "2024",
          },
        ],
        statsLabel: "Shield Power",
        statsTitle: "Shield &",
        statsStroke: "Honor",
        game: <ShieldGame />,
      }}
    />
  );
}
