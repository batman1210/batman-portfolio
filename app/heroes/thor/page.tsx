"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import LightningGame from "@/components/games/lightning-game";

export default function ThorWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "thor",
        name: "Thor",
        alias: "God of Thunder",
        accentColor: "#60a5fa",
        glowColor: "rgba(96,165,250,0.15)",
        gradient: "from-slate-800 via-blue-700 to-yellow-400",
        faction: "Asgard",
        statusLine: "Asgard — Realm of the Gods",
        headline: ["THOR", "ODINSON"],
        bio: "Son of Odin. God of Thunder. Destroyer of deadlines and poorly-optimised render cycles. My code strikes like lightning — fast, unavoidable, and legendary.",
        cta1: "View Battles",
        cta2: "Worthy?",
        quote: (
          <>
            Whosoever holds this{" "}
            <span style={{ color: "#60a5fa" }}>keyboard</span>,{" "}
            <span className="text-white/30">
              if he be worthy, shall possess the power of Thor.
            </span>
          </>
        ),
        projectsLabel: "Legendary battles",
        projectsHeading: ["Realms", "Conquered"],
        projects: [
          {
            title: "Bifrost Bridge",
            desc: "Interdimensional routing engine — zero-latency realm transitions.",
            tags: ["Next.js", "WebGL", "GSAP"],
            year: "2026",
          },
          {
            title: "Mjölnir API",
            desc: "Worthy-only authentication layer. Only the pure of code may pass.",
            tags: ["Node.js", "JWT", "TypeScript"],
            year: "2025",
          },
          {
            title: "Asgard UI Kit",
            desc: "Godly component library — golden ratio grids, lightning micro-animations.",
            tags: ["React", "Storybook", "CSS"],
            year: "2025",
          },
          {
            title: "Thunder Analytics",
            desc: "Storm-scale data pipeline visualized as lightning bolt charts.",
            tags: ["D3.js", "WebSockets", "Rust"],
            year: "2024",
          },
        ],
        statsLabel: "Asgardian Power",
        statsTitle: "Thunder &",
        statsStroke: "Mjölnir",
        game: <LightningGame />,
      }}
    />
  );
}
