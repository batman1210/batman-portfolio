import BatIcon from "./bat-icon";

const items = [
  "React",
  "Next.js",
  "TypeScript",
  "Framer Motion",
  "GSAP",
  "Three.js",
  "Tailwind CSS",
  "WebGL",
  "Node.js",
  "Figma",
];

export default function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/10 py-6">
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-2xl font-medium text-muted transition-colors hover:text-foreground md:text-3xl">
              {item}
            </span>
            <BatIcon className="h-2.5 w-5 shrink-0 text-accent" />
          </span>
        ))}
      </div>
      {/* Edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
