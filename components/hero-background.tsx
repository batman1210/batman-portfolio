"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

export default function HeroBackground({
  slug,
  accentColor,
  glowColor,
  gradient,
}: {
  slug: string;
  accentColor: string;
  glowColor: string;
  gradient: string;
}) {
  const [images, setImages]     = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [current, setCurrent]   = useState(0);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 180]);

  // Single API call — server scans the folder, no hardcoded filenames
  useEffect(() => {
    fetch(`/api/hero-media/${slug}`)
      .then((r) => r.json())
      .then(({ images, video }: { images: string[]; video: string | null }) => {
        setImages(images);
        setVideoUrl(video);
      })
      .catch(() => {});
  }, [slug]);

  // Slideshow — cycle every 5s when multiple images
  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % images.length), 5000);
    return () => clearInterval(id);
  }, [images]);

  const hasMedia = images.length > 0 || videoUrl;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      {/* ── Video layer ───────────────────────────────────────────── */}
      {videoUrl && (
        <motion.div className="absolute inset-0 scale-105" style={{ y }}>
          <video
            autoPlay loop muted playsInline
            className="h-full w-full object-cover opacity-35"
            src={videoUrl}
          />
        </motion.div>
      )}

      {/* ── Image slideshow ───────────────────────────────────────── */}
      {!videoUrl && images.length > 0 && (
        <motion.div className="absolute inset-0 scale-105" style={{ y }}>
          <AnimatePresence mode="sync">
            <motion.div
              key={current}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            >
              <Image
                src={images[current]}
                alt={slug}
                fill
                priority={current === 0}
                quality={85}
                sizes="100vw"
                className="object-cover object-center"
                style={{ opacity: 0.28 }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Dots — only if multiple images */}
          {images.length > 1 && (
            <div className="absolute bottom-6 right-6 z-10 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  className="pointer-events-auto h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "24px" : "6px",
                    background: i === current ? accentColor : `${accentColor}40`,
                  }}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* ── Gradient fallback ─────────────────────────────────────── */}
      {!hasMedia && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10`}
          style={{ y }}
        />
      )}

      {/* ── Cinematic overlays ────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to top, black 0%, rgba(0,0,0,0.75) 25%, transparent 55%),
            linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 25%)
          `,
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[50vh]"
        style={{
          background: `radial-gradient(ellipse 100% 100% at 50% 0%, ${glowColor} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)`,
        }}
      />

      {/* Animated accent glow orb */}
      <motion.div
        className="absolute left-1/2 top-[35%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: glowColor }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
