import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Projects from "@/components/projects";
import About from "@/components/about";
import Contact from "@/components/contact";
import BatmanExtras from "@/components/hero-extras/batman-extras";
import dynamic from "next/dynamic";

const BackgroundBeams = dynamic(
  () => import("@/components/ui/background-beams").then((m) => m.BackgroundBeams),
  { ssr: false }
);

export default function BatmanWorld() {
  return (
    <>
      <Navbar variant="batman" />
      <main className="relative flex-1">
        {/* Background beams behind everything */}
        <BackgroundBeams className="pointer-events-none opacity-30" />
        <div className="relative z-10">
          <Hero />
          <Marquee />
          <Projects />
          <About />
          <BatmanExtras />
        </div>
      </main>
      <Contact />
    </>
  );
}
