"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroGallery({
  slug,
  accentColor,
  heroName,
}: {
  slug: string;
  accentColor: string;
  heroName: string;
}) {
  const [images, setImages] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    fetch(`/api/hero-media/${slug}`)
      .then((r) => r.json())
      .then(({ images }: { images: string[] }) => setImages(images))
      .catch(() => {});
  }, [slug]);

  // Keyboard nav for lightbox
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (lightbox === null) return;
    if (e.key === "ArrowRight") setLightbox((i) => ((i ?? 0) + 1) % images.length);
    if (e.key === "ArrowLeft")  setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length);
    if (e.key === "Escape")     setLightbox(null);
  }, [lightbox, images.length]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (images.length === 0) return null;

  return (
    <section id="gallery" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:px-16">
      {/* Heading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ ease }}
        className="mb-3 font-mono text-sm uppercase tracking-[0.3em]"
        style={{ color: accentColor }}
      >
        Photo Archive
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ delay: 0.1, ease }}
        className="mb-10 font-display text-4xl font-bold tracking-tight md:text-5xl"
      >
        {heroName}{" "}
        <span style={{ WebkitTextStroke: `1px ${accentColor}50`, color: "transparent" }}>
          Gallery
        </span>
      </motion.h2>

      {/* Masonry-style grid */}
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {images.map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (i % 4) * 0.07, ease }}
            className="group relative mb-4 cursor-pointer overflow-hidden rounded-xl break-inside-avoid border"
            style={{ borderColor: `${accentColor}15` }}
            onClick={() => setLightbox(i)}
          >
            <div className="relative w-full" style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}>
              <Image
                src={src}
                alt={`${heroName} ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                quality={80}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Hover overlay */}
            <div
              className="absolute inset-0 flex flex-col items-end justify-between p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: `linear-gradient(to top, ${accentColor}40 0%, transparent 50%)` }}
            >
              {/* Download button */}
              <a
                href={src}
                download
                onClick={(e) => e.stopPropagation()}
                className="rounded-full border border-white/20 bg-black/60 p-2 backdrop-blur-sm transition-transform duration-200 hover:scale-110"
                title="Download"
              >
                <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>

              {/* Expand icon */}
              <span className="rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] text-white/70 backdrop-blur-sm">
                View ↗
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Lightbox ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightbox(null)}
          >
            {/* Image */}
            <motion.div
              className="relative max-h-[85vh] max-w-[90vw]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-[80vh] w-[85vw] overflow-hidden rounded-2xl">
                <Image
                  src={images[lightbox]}
                  alt={`${heroName} ${lightbox + 1}`}
                  fill
                  quality={95}
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              {/* Controls bar */}
              <div className="absolute -bottom-14 left-0 right-0 flex items-center justify-between px-2">
                <span className="font-mono text-xs text-white/40">
                  {lightbox + 1} / {images.length}
                </span>

                <div className="flex items-center gap-3">
                  {/* Prev */}
                  <button
                    onClick={() => setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length)}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/70 transition-all hover:bg-white/20"
                  >
                    ← Prev
                  </button>
                  {/* Next */}
                  <button
                    onClick={() => setLightbox((i) => ((i ?? 0) + 1) % images.length)}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/70 transition-all hover:bg-white/20"
                  >
                    Next →
                  </button>
                  {/* Download */}
                  <a
                    href={images[lightbox]}
                    download
                    className="rounded-full px-4 py-2 text-sm font-semibold text-black transition-all hover:opacity-80"
                    style={{ background: accentColor }}
                  >
                    ↓ Download
                  </a>
                </div>

                {/* Close */}
                <button
                  onClick={() => setLightbox(null)}
                  className="font-mono text-xs text-white/40 hover:text-white"
                >
                  ESC to close
                </button>
              </div>
            </motion.div>

            {/* Nav arrows on sides */}
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-4 text-white/60 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white"
            >
              ←
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => ((i ?? 0) + 1) % images.length); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-4 text-white/60 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
