import PortalHero from "@/components/portal/portal-hero";
import HeroCard from "@/components/portal/hero-card";
import { heroes } from "@/lib/heroes";
import Navbar from "@/components/navbar";
import dynamic from "next/dynamic";

const ShootingStars = dynamic(
  () => import("@/components/ui/shooting-stars").then((m) => m.ShootingStars),
  { ssr: false }
);
const StarsBackground = dynamic(
  () => import("@/components/ui/stars-background").then((m) => m.StarsBackground),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <Navbar variant="mcu" />
      <main className="relative">
        {/* Global starfield + shooting stars across the entire page */}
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

        <div className="relative z-10">
          <PortalHero />

          {/* Hero roster */}
          <section id="heroes" className="mx-auto max-w-7xl px-6 pb-32 md:px-10">
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-red-500">
                  The Roster
                </p>
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
                  Choose your
                  <br />
                  <span className="mcu-text-stroke">universe</span>
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-white/40">
                {heroes.length} heroes. {heroes.length} worlds. Each with their own
                theme, palette, and story.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {heroes.map((hero, i) => (
                <HeroCard key={hero.slug} hero={hero} index={i} />
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/[0.06] py-10 text-center">
            <p className="font-mono text-xs text-white/25">
              © 2026 The Multiverse of Devs — Built with Next.js
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
