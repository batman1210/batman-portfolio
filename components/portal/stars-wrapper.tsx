"use client";

import dynamic from "next/dynamic";

const ShootingStars = dynamic(
  () => import("@/components/ui/shooting-stars").then((m) => m.ShootingStars),
  { ssr: false }
);
const StarsBackground = dynamic(
  () => import("@/components/ui/stars-background").then((m) => m.StarsBackground),
  { ssr: false }
);

export default function StarsWrapper() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <StarsBackground starDensity={0.00018} />
      <ShootingStars
        starColor="#ef4444"
        trailColor="#facc15"
        minSpeed={8}
        maxSpeed={20}
        minDelay={1500}
        maxDelay={5000}
      />
      <ShootingStars
        starColor="#a855f7"
        trailColor="#60a5fa"
        minSpeed={6}
        maxSpeed={15}
        minDelay={3000}
        maxDelay={8000}
      />
    </div>
  );
}
