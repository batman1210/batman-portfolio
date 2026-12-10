# Batman — Creative Developer Portfolio

A dark, motion-rich personal portfolio built with Next.js, Framer Motion, and Lenis smooth scrolling.

**Live:** [https://portfolio-kappa-blond-51.vercel.app](https://portfolio-kappa-blond-51.vercel.app)

## Features

- Cinematic hero with scroll-driven parallax (opacity, scale, translate)
- Lenis-powered buttery smooth scrolling
- Custom cursor with spring-trailing ring and instant dot (desktop only)
- Scroll progress bar
- Infinite skills marquee
- 3D tilt project cards with hover shine
- 6 fully interactive project case-study pages (Nebula Dashboard, Aurora Commerce, Streamflix, Orbit Portfolio, Echo Music, Terra Travel)
- Responsive layout (Tailwind CSS v4)
- GPU-friendly ambient orbs (gradient-based, no blur repaint)

## Tech Stack

- [Next.js](https://nextjs.org) (App Router, Turbopack, Cache Components)
- [React](https://react.dev) 19 + React Compiler
- [Framer Motion](https://motion.dev) — animations
- [Lenis](https://lenis.darkroom.engineering) — smooth scroll
- [Tailwind CSS](https://tailwindcss.com) v4
- [TypeScript](https://www.typescriptlang.org)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:4000](http://localhost:4000) in your browser (the dev server is bound to localhost only).

## Available Scripts

- `npm run dev` — start the dev server (port 4000, localhost only)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

## Project Structure

```
app/                  # App Router pages (home + 6 work case studies)
components/          # Hero, Navbar, Projects, About, Contact, Cursor, etc.
public/              # Static assets
```

## Deployment

The site is deployed on [Vercel](https://vercel.com) and auto-deploys on every push to `master`.

Live URL: [https://portfolio-kappa-blond-51.vercel.app](https://portfolio-kappa-blond-51.vercel.app)

## Author

**Batman** — [batman1210](https://github.com/batman1210)
