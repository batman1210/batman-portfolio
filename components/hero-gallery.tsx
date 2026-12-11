"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

// ─── 3D Flip Card ────────────────────────────────────────────────────────────
function FlipCard({
  src, alt, index, accentColor, heroName, onClick,
}: {
  src: string; alt: string; index: number;
  accentColor: string; heroName: string;
  onClick: () => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const quotes = [
    "Part of the journey is the end.",
    "Whatever it takes.",
    "I am inevitable.",
    "We have a Hulk.",
    "Avengers, assemble.",
    "With great power...",
    "I can do this all day.",
    "On your left.",
    "Wakanda forever.",
    "I love you 3000.",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -15, y: 40 }}
      whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 4) * 0.08, duration: 0.7, ease }}
      className="group relative cursor-pointer break-inside-avoid mb-4"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <motion.div
        className="relative w-full"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.65s cubic-bezier(0.22,1,0.36,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="relative w-full overflow-hidden rounded-xl border"
          style={{
            backfaceVisibility: "hidden",
            aspectRatio: index % 3 === 0 ? "3/4" : "4/3",
            borderColor: `${accentColor}20`,
          }}
          onClick={onClick}
        >
          <Image
            src={src} alt={alt} fill sizes="(max-width: 768px) 50vw, 25vw"
            quality={80} className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {/* Index badge */}
          <span
            className="absolute left-3 top-3 rounded-full px-2 py-0.5 font-mono text-[10px] text-black font-bold"
            style={{ background: accentColor }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* Expand hint */}
          <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/60 px-2 py-1 font-mono text-[10px] text-white/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            Click to open
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border p-4 text-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: `linear-gradient(135deg, #0a0a0a, ${accentColor}22)`,
            borderColor: `${accentColor}40`,
          }}
        >
          <span
            className="mb-3 font-mono text-[10px] uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            {heroName}
          </span>
          <p className="font-display text-sm font-medium leading-snug text-white/80 italic">
            &ldquo;{quotes[index % quotes.length]}&rdquo;
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); onClick(); }}
              className="rounded-full px-3 py-1.5 font-mono text-[10px] font-bold text-black transition-opacity hover:opacity-80"
              style={{ background: accentColor }}
            >
              View ↗
            </button>
            <a
              href={src} download onClick={(e) => e.stopPropagation()}
              className="rounded-full border px-3 py-1.5 font-mono text-[10px] text-white/60 transition-colors hover:text-white"
              style={{ borderColor: `${accentColor}40` }}
            >
              ↓ Save
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Film Strip ───────────────────────────────────────────────────────────────
function FilmStrip({ images, accentColor, heroName, onOpen }: {
  images: string[]; accentColor: string; heroName: string;
  onOpen: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (ref.current?.offsetLeft ?? 0));
    setScrollLeft(ref.current?.scrollLeft ?? 0);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !ref.current) return;
    e.preventDefault();
    const x = e.pageX - (ref.current.offsetLeft);
    ref.current.scrollLeft = scrollLeft - (x - startX);
  };
  const onMouseUp = () => setIsDragging(false);

  return (
    <div className="relative mb-16">
      {/* Film perforations top */}
      <div className="flex gap-3 px-2 mb-1 overflow-hidden h-4">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="h-3 w-5 flex-shrink-0 rounded-sm border border-white/10 bg-black/40" />
        ))}
      </div>

      {/* Strip */}
      <div
        ref={ref}
        className="flex gap-3 overflow-x-auto px-4 py-3 select-none"
        style={{
          scrollbarWidth: "none",
          cursor: isDragging ? "grabbing" : "grab",
          background: "rgba(0,0,0,0.6)",
          borderTop: `2px solid ${accentColor}30`,
          borderBottom: `2px solid ${accentColor}30`,
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        {images.map((src, i) => (
          <motion.div
            key={src}
            whileHover={{ scale: 1.05, y: -4 }}
            transition={{ duration: 0.25 }}
            className="relative flex-shrink-0 overflow-hidden rounded-sm border-2 cursor-pointer"
            style={{
              width: "160px", height: "110px",
              borderColor: `${accentColor}30`,
            }}
            onClick={() => !isDragging && onOpen(i)}
          >
            <Image src={src} alt={`${heroName} ${i + 1}`} fill sizes="160px" quality={70} className="object-cover" />
            <div
              className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
              style={{ background: `${accentColor}30` }}
            >
              <span className="font-mono text-xs text-white">↗</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Film perforations bottom */}
      <div className="flex gap-3 px-2 mt-1 overflow-hidden h-4">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="h-3 w-5 flex-shrink-0 rounded-sm border border-white/10 bg-black/40" />
        ))}
      </div>

      <p className="mt-2 text-center font-mono text-[10px] text-white/20 uppercase tracking-widest">
        ← Drag to scroll →
      </p>
    </div>
  );
}

// ─── Spotlight + Polaroid Grid ────────────────────────────────────────────────
function SpotlightGrid({ images, accentColor, heroName, onOpen }: {
  images: string[]; accentColor: string; heroName: string;
  onOpen: (i: number) => void;
}) {
  const rotations = [-3, 2, -1.5, 3, -2, 1, -3.5, 2.5, -1, 3];

  return (
    <div className="space-y-4">
      {/* Spotlight — first image large */}
      {images[0] && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="group relative cursor-pointer overflow-hidden rounded-2xl border-2"
          style={{ aspectRatio: "16/9", borderColor: `${accentColor}30` }}
          onClick={() => onOpen(0)}
        >
          <Image src={images[0]} alt={`${heroName} 1`} fill sizes="100vw" quality={90}
            className="object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(circle at center, ${accentColor}15, transparent 60%)` }}
          />
          <div className="absolute bottom-6 left-6">
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: accentColor }}>
              Featured
            </span>
            <p className="font-display text-2xl font-bold text-white mt-1">{heroName}</p>
          </div>
          <span
            className="absolute right-6 top-6 rounded-full px-3 py-1.5 font-mono text-xs font-bold text-black"
            style={{ background: accentColor }}
          >
            01
          </span>
        </motion.div>
      )}

      {/* Polaroid wall — rest of images */}
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {images.slice(1).map((src, i) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 30, rotate: rotations[i % rotations.length] * 0.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: (i % 4) * 0.07, duration: 0.6, ease }}
            className="relative mb-4 cursor-pointer break-inside-avoid"
            style={{ transformOrigin: "center center" }}
            onClick={() => onOpen(i + 1)}
          >
            {/* Polaroid frame */}
            <div className="bg-white/[0.06] border border-white/10 rounded-sm p-2 pb-8 shadow-2xl backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/3" }}>
                <Image
                  src={src} alt={`${heroName} ${i + 2}`} fill
                  sizes="(max-width: 768px) 50vw, 25vw" quality={80}
                  className="object-cover"
                />
              </div>
              {/* Polaroid caption */}
              <p className="mt-2 text-center font-mono text-[10px] text-white/40">
                {heroName} — {String(i + 2).padStart(2, "0")}
              </p>
            </div>

            {/* Download on hover */}
            <a
              href={src} download
              onClick={(e) => e.stopPropagation()}
              className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/60 p-1.5 opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:scale-110 group-hover:opacity-100"
            >
              <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Cinematic Lightbox ───────────────────────────────────────────────────────
function CinematicLightbox({ images, index, heroName, accentColor, onClose, onNav }: {
  images: string[]; index: number; heroName: string;
  accentColor: string; onClose: () => void; onNav: (i: number) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.min(4, Math.max(1, z - e.deltaY * 0.001)));
    if (zoom <= 1) setPan({ x: 0, y: 0 });
  };

  const handlePanStart = (e: React.MouseEvent) => {
    if (zoom <= 1) return;
    setPanning(true);
    setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };
  const handlePanMove = (e: React.MouseEvent) => {
    if (!panning) return;
    setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
  };

  const resetZoom = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      {/* Blurred bg with hero name watermark */}
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
        style={{ overflow: "hidden" }}
      >
        <span
          className="font-display font-bold uppercase opacity-[0.04] select-none"
          style={{
            fontSize: "clamp(6rem, 20vw, 18rem)",
            color: accentColor,
            letterSpacing: "-0.05em",
          }}
        >
          {heroName}
        </span>
      </div>

      {/* Image */}
      <motion.div
        className="relative z-10 max-h-[88vh] max-w-[88vw]"
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.88, opacity: 0 }}
        transition={{ duration: 0.35, ease }}
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
        onMouseDown={handlePanStart}
        onMouseMove={handlePanMove}
        onMouseUp={() => setPanning(false)}
        onMouseLeave={() => setPanning(false)}
        style={{ cursor: zoom > 1 ? (panning ? "grabbing" : "grab") : "default" }}
      >
        {/* Accent glow behind image */}
        <div
          className="absolute -inset-8 rounded-3xl blur-2xl opacity-20"
          style={{ background: accentColor }}
        />

        <div
          className="relative overflow-hidden rounded-2xl border-2 shadow-2xl"
          style={{ width: "80vw", height: "80vh", borderColor: `${accentColor}40` }}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ scale: zoom, x: pan.x, y: pan.y }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Image
              src={images[index]} alt={`${heroName} ${index + 1}`}
              fill quality={95} sizes="88vw"
              className="object-contain"
              draggable={false}
            />
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => { onNav((index - 1 + images.length) % images.length); resetZoom(); }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/60 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white">
              ←
            </button>
            <span className="font-mono text-xs text-white/30">{index + 1} / {images.length}</span>
            <button onClick={() => { onNav((index + 1) % images.length); resetZoom(); }}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/60 backdrop-blur-sm transition-all hover:bg-white/15 hover:text-white">
              →
            </button>
          </div>

          <div className="flex items-center gap-2">
            {zoom > 1 && (
              <button onClick={resetZoom}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-white/50 backdrop-blur-sm hover:text-white">
                Reset zoom
              </button>
            )}
            <span className="font-mono text-xs text-white/30">Scroll to zoom · Drag to pan</span>
            <a href={images[index]} download
              className="rounded-full px-4 py-2 font-mono text-xs font-bold text-black transition-opacity hover:opacity-80"
              style={{ background: accentColor }}>
              ↓ Download
            </a>
          </div>

          <button onClick={onClose} className="font-mono text-xs text-white/30 hover:text-white">
            ESC ✕
          </button>
        </div>
      </motion.div>

      {/* Side arrows */}
      <button
        onClick={(e) => { e.stopPropagation(); onNav((index - 1 + images.length) % images.length); resetZoom(); }}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-4 text-2xl text-white/50 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white"
      >←</button>
      <button
        onClick={(e) => { e.stopPropagation(); onNav((index + 1) % images.length); resetZoom(); }}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/50 p-4 text-2xl text-white/50 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white"
      >→</button>
    </motion.div>
  );
}

// ─── Main Gallery Component ───────────────────────────────────────────────────
export default function HeroGallery({
  slug, accentColor, heroName,
}: {
  slug: string; accentColor: string; heroName: string;
}) {
  const [images, setImages] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [view, setView] = useState<"grid" | "film">("grid");

  useEffect(() => {
    fetch(`/api/hero-media/${slug}`)
      .then((r) => r.json())
      .then(({ images }: { images: string[] }) => setImages(images))
      .catch(() => {});
  }, [slug]);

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

      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ ease }}
            className="mb-2 font-mono text-sm uppercase tracking-[0.3em]"
            style={{ color: accentColor }}
          >
            Photo Archive — {images.length} shots
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.1, ease }}
            className="font-display text-4xl font-bold tracking-tight md:text-5xl"
          >
            {heroName}{" "}
            <span style={{ WebkitTextStroke: `1px ${accentColor}50`, color: "transparent" }}>
              Gallery
            </span>
          </motion.h2>
        </div>

        {/* View toggle */}
        <div className="flex gap-2">
          {(["grid", "film"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className="rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-300"
              style={{
                borderColor: view === v ? accentColor : `${accentColor}30`,
                color: view === v ? accentColor : "rgba(255,255,255,0.3)",
                background: view === v ? `${accentColor}15` : "transparent",
              }}
            >
              {v === "grid" ? "⊞ Grid" : "▶ Film"}
            </button>
          ))}
        </div>
      </div>

      {/* Film strip — always visible at top */}
      <FilmStrip images={images} accentColor={accentColor} heroName={heroName} onOpen={setLightbox} />

      {/* Grid view: flip cards (hover) + spotlight/polaroid layout */}
      {view === "grid" && (
        <div className="space-y-16">
          {/* Flip cards row */}
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-white/30">
              Hover to flip ↓
            </p>
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
              {images.map((src, i) => (
                <FlipCard
                  key={src} src={src} alt={`${heroName} ${i + 1}`}
                  index={i} accentColor={accentColor} heroName={heroName}
                  onClick={() => setLightbox(i)}
                />
              ))}
            </div>
          </div>

          {/* Spotlight + Polaroid wall */}
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-white/30">
              Polaroid wall ↓
            </p>
            <SpotlightGrid
              images={images} accentColor={accentColor}
              heroName={heroName} onOpen={setLightbox}
            />
          </div>
        </div>
      )}

      {/* Film view: just the strip expanded */}
      {view === "film" && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, ease }}
              className="group relative cursor-pointer overflow-hidden rounded-lg border-2"
              style={{ aspectRatio: "4/3", borderColor: `${accentColor}20` }}
              onClick={() => setLightbox(i)}
              whileHover={{ scale: 1.03, borderColor: accentColor }}
            >
              <Image src={src} alt={`${heroName} ${i + 1}`} fill sizes="25vw" quality={80} className="object-cover" />
              <div className="absolute inset-0 flex items-end justify-between p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: `linear-gradient(to top, ${accentColor}50, transparent)` }}>
                <span className="font-mono text-xs text-white/80">{String(i + 1).padStart(2, "0")}</span>
                <a href={src} download onClick={(e) => e.stopPropagation()}
                  className="rounded-full bg-black/60 p-1.5 backdrop-blur-sm">
                  <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Cinematic Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <CinematicLightbox
            images={images} index={lightbox}
            heroName={heroName} accentColor={accentColor}
            onClose={() => setLightbox(null)}
            onNav={setLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
