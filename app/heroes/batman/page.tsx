import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Projects from "@/components/projects";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function BatmanWorld() {
  return (
    <>
      <Navbar variant="batman" />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
