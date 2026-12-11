"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BatIcon from "./bat-icon";
import Link from "next/link";

const batLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const mcuLinks = [
  { label: "Roster", href: "#heroes" },
  { label: "Universe", href: "#heroes" },
];

export default function Navbar({ variant = "batman" }: { variant?: "batman" | "mcu" }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isMcu = variant === "mcu";
  const links = isMcu ? mcuLinks : batLinks;
  const accentClass = isMcu ? "text-red-500" : "text-accent";
  const hoverBorderClass = isMcu
    ? "hover:border-red-500 hover:bg-red-600 hover:text-white"
    : "hover:border-accent hover:bg-accent hover:text-white";

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-background/70 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        {/* Logo */}
        {isMcu ? (
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight"
          >
            <span className="text-red-500">MCU</span>
            <span className="text-white/20">·</span>
            <span className="text-sm font-normal text-white/40">Multiverse of Devs</span>
          </Link>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight"
          >
            <BatIcon className="h-3.5 w-7 text-accent" title="batman.dev logo" />
            batman<span className={accentClass}>.</span>dev
          </Link>
        )}

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href + link.label}>
              <a
                href={link.href}
                className={`group relative text-sm text-muted transition-colors hover:text-foreground`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px w-0 ${isMcu ? "bg-red-500" : "bg-accent"} transition-all duration-300 group-hover:w-full`} />
              </a>
            </li>
          ))}
          {/* Back to MCU portal on batman page */}
          {!isMcu && (
            <li>
              <Link
                href="/"
                className="font-mono text-xs uppercase tracking-widest text-white/30 transition-colors hover:text-white/60"
              >
                ← Universe
              </Link>
            </li>
          )}
        </ul>

        <a
          href={isMcu ? "#heroes" : "#contact"}
          className={`rounded-full border border-white/20 px-5 py-2 text-sm transition-all duration-300 ${hoverBorderClass}`}
        >
          {isMcu ? "Assemble" : "Let's talk"}
        </a>
      </nav>
    </motion.header>
  );
}
