import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Projects from "@/components/projects";
import About from "@/components/about";
import Contact from "@/components/contact";
import BatmanExtras from "@/components/hero-extras/batman-extras";
import BatmanBeams from "@/components/batman-beams";

export default function BatmanWorld() {
  return (
    <>
      <Navbar variant="batman" />
      <main className="relative flex-1">
        {/* Background beams behind everything */}
        <BatmanBeams />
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
