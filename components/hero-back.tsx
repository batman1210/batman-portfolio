"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroBack({ accentColor = "#ef4444" }: { accentColor?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed left-5 top-5 z-50"
    >
      <Link
        href="/#heroes"
        style={{ borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`, color: accentColor }}
        className="group flex items-center gap-2 rounded-full border bg-black/40 px-4 py-2 text-sm backdrop-blur-md transition-all duration-300 hover:-translate-x-1"
      >
        <span aria-hidden>←</span>
        Back to Universe
      </Link>
    </motion.div>
  );
}
