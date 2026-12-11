"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function WorkBack({ label = "Back to the Batcave" }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed left-5 top-5 z-50"
    >
      <Link
        href="/heroes/batman#work"
        className="group flex items-center gap-2 rounded-full border border-current/20 bg-black/30 px-4 py-2 text-sm backdrop-blur-md transition-transform duration-300 hover:-translate-x-1"
      >
        <span aria-hidden>←</span>
        {label}
      </Link>
    </motion.div>
  );
}
