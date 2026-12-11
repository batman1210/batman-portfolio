"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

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
    // fixed — stays locked to viewport, never scrolls with page
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      {/* ── Video layer ───────────────────────────────────────────── */}
      {videoUrl && (
        <div className="absolute inset-0">
          <video
            autoPlay loop muted playsInline
            className="h-full w-full object-cover opacity-30"
            src={videoUrl}
          />
        </div>
      )}

      {/* ── Image slideshow ───────────────────────────────────────── */}
      {!videoUrl && images.length > 0 && (
        <div className="absolute inset-0">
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
                className="object-cover object-top"
                style={{ opacity: 0.25 }}
              />
            </motion.div>
          </AnimatePresence>

          {/* Slideshow dots */}
          {images.length > 1 && (
            <div className="pointer-events-auto absolute bottom-6 right-6 z-10 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "24px" : "6px",
                    background: i === current ? accentColor : `${accentColor}40`,
                  }}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Gradient fallback ─────────────────────────────────────── */}
      {!hasMedia && (
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10`} />
      )}

      {/* ── Cinematic overlays — always present ───────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to top, black 0%, rgba(0,0,0,0.8) 30%, transparent 60%),
            linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 30%)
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
          background: `radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.65) 100%)`,
        }}
      />

      {/* Pulsing accent orb */}
      <motion.div
        className="absolute left-1/2 top-[35%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: glowColor }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
