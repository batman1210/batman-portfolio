"use client";

import dynamic from "next/dynamic";

const BackgroundBeams = dynamic(
  () => import("@/components/ui/background-beams").then((m) => m.BackgroundBeams),
  { ssr: false }
);

export default function BatmanBeams() {
  return <BackgroundBeams className="pointer-events-none opacity-30" />;
}
