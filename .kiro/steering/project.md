# batman-city — Project Memory

> This file is updated after every session. Read it at the start of each session to restore full context.
> Last updated: 2026-12-11 (Session 3)

---

## What this project is

**batman-city** is now a **Marvel/DC multiverse portal** — the MCU (Multiverse of Devs).

The main home page (`/`) is the MCU portal — a cinematic hero selector with 13 cards. Each hero has their own themed world at `/heroes/[slug]`. Batman (the original site) is now one of those worlds at `/heroes/batman`.

- **Site title:** "MCU — The Multiverse of Devs"
- **Tagline:** "Every hero. Every universe. One portal."
- **Original Batman tagline:** "Bad UI doesn't survive here. Justice delivered at 60fps."

---

## Stack

| Tool | Version |
|---|---|
| Next.js | 16.5.1 |
| React | 19.3.1 |
| TypeScript | 5.x |
| Tailwind CSS | 4.3.3 |
| Framer Motion | 15.x |
| Lenis | 1.3.30 (smooth scroll) |
| Fonts | Space Grotesk (display), Geist Sans (body), Geist Mono (mono) |

Dev server: `npm run dev` → http://127.0.0.1:4000

---

## Design system

### Colors (CSS vars in globals.css)
```
--background:  #06070a   (near-black)
--foreground:  #ececec
--muted:       #9aa3ae
--accent:      #f7c608   (Gotham yellow — Batman only)
--accent-2:    #8fa6bc   (steel blue — Batman only)
```

### Per-hero accent colors (inline styles, not CSS vars)
Each hero page uses inline `style` props for color. See `lib/heroes.ts` for the full map.

| Hero | accentColor | glowColor |
|---|---|---|
| Batman | #f7c608 | rgba(247,198,8,0.15) |
| Iron Man | #ef4444 | rgba(239,68,68,0.15) |
| Captain America | #3b82f6 | rgba(59,130,246,0.15) |
| Thor | #60a5fa | rgba(96,165,250,0.15) |
| Spider-Man | #ef4444 | rgba(239,68,68,0.15) |
| Black Widow | #e11d48 | rgba(225,29,72,0.15) |
| Thanos | #a855f7 | rgba(168,85,247,0.15) |
| Loki | #22c55e | rgba(34,197,94,0.15) |
| Scarlet Witch | #f43f5e | rgba(244,63,94,0.15) |
| Dr. Strange | #f59e0b | rgba(245,158,11,0.15) |
| Hawkeye | #7c3aed | rgba(124,58,237,0.15) |
| Ant-Man | #ef4444 | rgba(239,68,68,0.15) |
| Dr. Doom | #16a34a | rgba(22,163,74,0.15) |

### Typography classes
- `font-display` → Space Grotesk
- `font-mono` → Geist Mono
- `font-sans` → Geist Sans (body)

### Custom CSS classes (globals.css)
- `.text-stroke` — outline text (Batman pages)
- `.mcu-text-stroke` — outline text with red stroke (MCU portal)
- `.noise::after` — SVG fractal noise overlay, z-60
- `.bat-signal` — pulsing yellow circle with bat SVG (hero.tsx)
- `.orb` — floating radial gradient blob (all pages)
- `.conic-sheen` — rotating conic gradient (hero + portal)
- `.animate-marquee` — infinite horizontal scroll (30s)
- `data-cursor="hover"` — triggers cursor expansion

### Animation conventions
- Standard ease: `[0.22, 1, 0.36, 1]` everywhere
- Entrance: `initial={{ opacity: 0, y: 40 }}` + `whileInView` with `once: true`
- Hero text: overflow-hidden wrapper + `y: "110%" → 0` per word line
- 3D tilt: `useMotionValue` + `useSpring` + `useTransform` rotateX/Y
- Dr. Strange: rotating mandala rings (3 nested, different speeds)

---

## Full file structure

```
batman-city/
├── app/
│   ├── layout.tsx                 — Root layout: MCU meta, fonts, Lenis, Cursor, ScrollProgress
│   ├── globals.css                — All CSS vars, custom classes, keyframes
│   ├── page.tsx                   — MCU Portal home (hero selector grid)
│   └── heroes/
│       ├── batman/page.tsx        — Full Batman world (original site relocated)
│       ├── iron-man/page.tsx      — Red/gold tech HUD theme
│       ├── spider-man/page.tsx    — Red/blue NYC theme
│       ├── thor/page.tsx          — Lightning blue/gold Asgard theme
│       ├── loki/page.tsx          — Green/gold mischief theme
│       ├── hawkeye/page.tsx       — Violet precision theme
│       ├── scarlet-witch/page.tsx — Rose chaos magic theme
│       ├── thanos/page.tsx        — Purple cosmic theme
│       ├── black-widow/page.tsx   — Dark crimson spy theme
│       ├── dr-doom/page.tsx       — Green/gold Latveria theme
│       ├── dr-strange/page.tsx    — Amber/indigo mystic arts theme (mandala rings)
│       ├── captain-america/page.tsx — Blue/red patriot theme
│       └── ant-man/page.tsx       — Red/quantum green theme
├── components/
│   ├── portal/
│   │   ├── hero-card.tsx          — 3D tilt card for MCU portal, glow on hover
│   │   └── portal-hero.tsx        — MCU portal hero section
│   ├── navbar.tsx                 — Supports variant="batman"|"mcu" prop
│   ├── hero.tsx                   — Batman hero section (used in /heroes/batman)
│   ├── marquee.tsx                — Tech stack strip (Batman)
│   ├── projects.tsx               — Batman project cards (Batman)
│   ├── about.tsx                  — Batman about/stats (Batman)
│   ├── contact.tsx                — Batman contact/footer (Batman)
│   ├── cursor.tsx                 — Custom cursor (global)
│   ├── scroll-progress.tsx        — Top progress bar (global)
│   ├── smooth-scroll.tsx          — Lenis wrapper (global)
│   ├── bat-icon.tsx               — Batman SVG icon
│   ├── work-hero.tsx              — Case study cover (Batman work pages)
│   ├── work-back.tsx              — Back to /heroes/batman#work
│   └── hero-back.tsx              — Back to /#heroes (all non-batman hero pages)
├── lib/
│   └── heroes.ts                  — Single source of truth: all 13 hero configs (HeroConfig type)
└── public/
    └── images/
        ├── batman/                — bat-1.jpg..bat-7.jpg, used in Batman's project cards
        └── heroes/                — Empty — ready for hero portrait images
```

---

## Hero data (lib/heroes.ts)

`HeroConfig` type:
```ts
{
  slug: string        // URL slug → /heroes/[slug]
  name: string        // Display name
  alias: string       // Secret identity
  tagline: string     // One-liner shown on card
  accentColor: string // Hex — used for glow, borders, text
  glowColor: string   // rgba — used for box-shadow glow
  image: string|null  // null = use gradient, string = image path
  gradient: string    // Tailwind gradient classes (fallback)
  faction: string     // Badge text on card
}
```

Batman is the only hero with a real image (`/images/batman/bat-6.jpg`). All others use gradients until images are added to `public/images/heroes/`.

**To add a hero image:** put it in `public/images/heroes/[slug].jpg` and update `image` field in `lib/heroes.ts`.

---

## Routes

| Route | Description |
|---|---|
| `/` | MCU Portal — 13 hero cards |
| `/heroes/batman` | Batman world (original site) |
| `/heroes/iron-man` | Iron Man — red/gold HUD world |
| `/heroes/captain-america` | Cap — blue/red patriot world |
| `/heroes/thor` | Thor — Asgard lightning world |
| `/heroes/spider-man` | Spidey — NYC web-slinger world |
| `/heroes/black-widow` | Black Widow — spy/dark world |
| `/heroes/thanos` | Thanos — purple cosmic world |
| `/heroes/loki` | Loki — green mischief world |
| `/heroes/scarlet-witch` | Wanda — rose chaos magic world |
| `/heroes/dr-strange` | Strange — amber/indigo mystic world |
| `/heroes/hawkeye` | Hawkeye — violet precision world |
| `/heroes/ant-man` | Ant-Man — red/quantum green world |
| `/heroes/dr-doom` | Dr. Doom — green/gold world |
| `/work/[project]` | Batman's 6 case study pages |

---

## Batman work pages (unchanged)

| # | Title | Route |
|---|---|---|
| 01 | Nebula Dashboard | /work/nebula-dashboard |
| 02 | Aurora Commerce | /work/aurora-commerce |
| 03 | Streamflix | /work/streamflix |
| 04 | Orbit Portfolio | /work/orbit-portfolio |
| 05 | Echo Music | /work/echo-music |
| 06 | Terra Travel | /work/terra-travel |

`WorkBack` now links back to `/heroes/batman#work` (not `/` or `/#work`).

---

## Key implementation details

- **Smooth scroll:** Lenis wraps everything. Native `scroll-behavior: smooth` disabled.
- **Custom cursor:** `pointer: fine` only. Ring + dot. `data-cursor="hover"` or `a`/`button` triggers expand.
- **Navbar `variant` prop:** `"batman"` shows BatIcon logo + batman nav links + "← Universe" link. `"mcu"` shows MCU logo + roster links + "Assemble" CTA.
- **HeroCard glow:** Inline `onMouseEnter`/`onMouseLeave` set `boxShadow` and `borderColor` dynamically from hero config — no Tailwind needed.
- **Hero page pattern:** Each page = HeroBack + ScrollProgress + cosmic orbs (fixed) + hero section + about/quote section + (optionally) missions/projects section + footer.
- **`lib/heroes.ts`** is the single source — both the portal cards and individual pages derive from it conceptually (though page content is hand-crafted per hero).

---

## Conventions & rules

- Ease: `[0.22, 1, 0.36, 1]` always
- `"use client"` on any component with hooks or browser APIs
- Tailwind 4 — `@import "tailwindcss"`, `@theme inline` block in globals.css, no config file
- Keep Gotham/Batman language on Batman pages only
- MCU portal language: "Roster", "Universe", "Assemble", "Multiverse"
- Each hero page must have: `HeroBack`, `ScrollProgress`, orbs, hero h1, tagline, quote section, footer
- To add images: drop in `public/images/heroes/[slug].jpg`, update `lib/heroes.ts` `image` field
- Section IDs on Batman: `#top`, `#work`, `#about`, `#contact`
- Section IDs on MCU portal: `#heroes`

---

## 3D Statues & Games (Session 4)

### New packages
- `@react-three/fiber`, `@react-three/drei`, `three`, `@types/three`

### New files
```
components/three/hero-statue.tsx       — single file, all 13 statue meshes, shape map by slug
components/games/batarang-game.tsx     — click to throw, hit 5 targets
components/games/repulsor-game.tsx     — click to blast, hold to recharge power bar
components/games/web-shooter-game.tsx  — click to shoot SVG web lines
components/games/lightning-game.tsx    — click for procedural multi-segment lightning bolt
components/games/snap-game.tsx         — snap button dusts half the tech stack tags
components/games/mirror-game.tsx       — cursor ghost trail (4 delayed copies)
components/games/arrow-game.tsx        — crosshair cursor, click to fire at targets
components/games/chaos-game.tsx        — progressively hexes/floats all tech tags
components/games/stealth-game.tsx      — cursor trail / stealth no-trace toggle
components/games/sling-ring-game.tsx   — draw circle with mouse, portal opens
components/games/shield-game.tsx       — physics bounce simulation (gravity + wall bounces)
components/games/size-shift-game.tsx   — click components to scale them up/down
components/games/doom-blast-game.tsx   — click for ripple wave rings
components/hero-extras/hero-extras-wrapper.tsx  — reusable section: statue left, game right
components/hero-extras/batman-extras.tsx        — Batman-specific wrapper (uses accent CSS var)
```

### Pattern
Every hero page imports `HeroExtrasWrapper` + their game component. HeroStatue is lazy-loaded with `dynamic(..., { ssr: false })` to avoid Three.js SSR issues.

### Statue shapes per hero
| Hero | Shape |
|---|---|
| Batman | Torus + octahedron |
| Iron Man | Sphere helmet + gold faceplate + glowing eyes |
| Thor | Box hammer + cylinder handle |
| Spider-Man | Distorted icosahedron + web line cylinders |
| Thanos | Box gauntlet + 6 glowing stone spheres |
| Loki | Sphere head + 2 horn cones + cylinder body |
| Hawkeye | Torus bow arc + cylinder arrow + cone tip |
| Scarlet Witch | Distorted dodecahedron with emissive glow |
| Black Widow | 2 spheres + hourglass waist + torus widow mark |
| Dr. Strange | 3 nested torus rings (Eye of Agamotto) |
| Captain America | 4 stacked cylinders (shield layers) |
| Ant-Man | Sphere helmet + box faceplate + cylinder antennae (scales up/down) |
| Dr. Doom | Box iron mask + glowing eye slits + hood |

---

## Session history

### Session 1 (reconstructed from code)
Built batman-city from scratch — full portfolio site with Batman persona, 6 case study pages, all components.

### Session 2 — 2026-12-11
User returned. Steering file created. User hinted at new idea.

### Session 4 — 2026-12-11
**3D Statues + Mini Games for all 13 heroes:**
- Installed `@react-three/fiber`, `@react-three/drei`, `three`, `@types/three`
- Built `HeroStatue` component — 13 unique geometry-based 3D statues, all in one file, OrbitControls drag to rotate, Float animation, accent color lighting
- Built 13 mini games (one per hero), all using Framer Motion + React only (no extra deps)
- Created `HeroExtrasWrapper` — reusable section layout (statue + game side by side)
- Added extras section to all 13 hero pages
- TypeScript: 0 errors. Pushed to GitHub (commit a8f5f79)
**Big refactor — MCU Multiverse of Devs:**
- New MCU portal at `/` replacing Batman homepage
- Batman page moved to `/heroes/batman` (all original code intact)
- 12 new hero pages created under `/heroes/[slug]`
- New components: `portal/hero-card.tsx`, `portal/portal-hero.tsx`, `hero-back.tsx`
- New data layer: `lib/heroes.ts` with HeroConfig for all 13 heroes
- Navbar updated with `variant` prop (`"batman"` | `"mcu"`)
- `work-back.tsx` updated to link to `/heroes/batman#work`
- `globals.css` — added `.mcu-text-stroke`
- TypeScript: 0 errors. Dev server running on port 4000.

**TODO next session:**
- Add hero portrait images to `public/images/heroes/`
- Expand hero pages with more sections (missions/projects grid like Iron Man has)
- Consider adding a Navbar to individual hero pages
- Possible: hero page transition animation when navigating from portal
