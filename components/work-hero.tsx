"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WorkHero({
  image,
  caseNumber,
}: {
  image: string;
  caseNumber: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-6 max-w-6xl overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
    >
      <div className="relative h-[30vh] min-h-[220px] w-full">
        <Image
          src={image}
          alt="Project case file cover"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Noir grading + fade into page */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.5)_100%)]" />
        <div className="absolute bottom-5 left-6 flex items-center gap-3 md:bottom-7 md:left-9">
          <span className="rounded-full border border-[#f7c608]/50 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[#f7c608] backdrop-blur-sm">
            Case file {caseNumber}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            Gotham archives
          </span>
        </div>
      </div>
    </motion.section>
  );
}
