"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTransition } from "@/context/transition-context";

export default function HeroBack({ accentColor = "#ef4444" }: { accentColor?: string }) {
  const router = useRouter();
  const { triggerTransition } = useTransition();

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    // Use the hero's own accent color for the exit wipe back to the portal
    triggerTransition(accentColor, () => {
      router.push("/#heroes");
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed left-5 top-5 z-50"
    >
      <button
        onClick={handleBack}
        style={{ borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`, color: accentColor }}
        className="group flex items-center gap-2 rounded-full border bg-black/40 px-4 py-2 text-sm backdrop-blur-md transition-all duration-300 hover:-translate-x-1"
      >
        <span aria-hidden>←</span>
        Back to Universe
      </button>
    </motion.div>
  );
}
