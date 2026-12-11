"use client";

import HeroWorldLayout from "@/components/hero-world-layout";
import StealthGame from "@/components/games/stealth-game";

export default function BlackWidowWorld() {
  return (
    <HeroWorldLayout
      config={{
        slug: "black-widow",
        name: "Black Widow",
        alias: "Natasha Romanoff",
        accentColor: "#e11d48",
        glowColor: "rgba(225,29,72,0.15)",
        gradient: "from-zinc-900 via-zinc-800 to-red-900",
        faction: "S.H.I.E.L.D.",
        statusLine: "S.H.I.E.L.D. — Classified",
        headline: ["BLACK", "WIDOW"],
        bio: "No mercy for bad UI. Precision-engineered interfaces. No trace left behind. I operate in the shadows — but my code always passes code review.",
        cta1: "View Ops",
        cta2: "Red Room",
        quote: (
          <>
            I&apos;ve got{" "}
            <span style={{ color: "#e11d48" }}>red in my ledger.</span>{" "}
            <span className="text-white/30">And zero runtime errors in production.</span>
          </>
        ),
        projectsLabel: "Black Ops",
        projectsHeading: ["Covert", "Operations"],
        projects: [
          {
            title: "Red Room Protocol",
            desc: "Encrypted comms platform — E2E encryption, zero-knowledge architecture.",
            tags: ["Next.js", "WebRTC", "Signal"],
            year: "2026",
          },
          {
            title: "Widow's Sting",
            desc: "Penetration testing suite — automated XSS, CSRF, SQL injection scanners.",
            tags: ["Python", "Burp", "OWASP ZAP"],
            year: "2025",
          },
          {
            title: "Ghost Tracker",
            desc: "IP geolocation and reverse-lookup tool with VPN/proxy detection.",
            tags: ["Node.js", "MaxMind", "Redis"],
            year: "2025",
          },
          {
            title: "Shadow File Share",
            desc: "Self-destructing file transfer — burn after read, no server logs.",
            tags: ["Next.js", "S3", "Lambda"],
            year: "2024",
          },
        ],
        statsLabel: "Widow Arsenal",
        statsTitle: "Stealth &",
        statsStroke: "Strike",
        game: <StealthGame />,
      }}
    />
  );
}
