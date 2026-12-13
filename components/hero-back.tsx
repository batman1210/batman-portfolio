"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTransition } from "@/context/transition-context";

export default function HeroBack({ accentColor = "#ef4444" }: { accentColor?: string }) {
  const router = useRouter();
  const { triggerTransition, phase } = useTransition();
  const busy = phase !== "idle";

  // Prefetch the portal so back navigation is instant
  useEffect(() => {
    router.prefetch("/");
  }, [router]);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (busy) return;
    triggerTransition(accentColor, () => {
      router.push("/");
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed left-5 top-5 z-50"
    >
      <button
        onClick={handleBack}
        disabled={busy}
        style={{ borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`, color: accentColor }}
        className="group flex items-center gap-2 rounded-full border bg-black/40 px-4 py-2 text-sm backdrop-blur-md transition-all duration-300 hover:-translate-x-1 disabled:opacity-50 disabled:cursor-default"
      >
        <span aria-hidden>←</span>
        Back to Universe
      </button>
    </motion.div>
  );
}
