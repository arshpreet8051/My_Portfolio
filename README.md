# Arshpreet Singh — Portfolio v2

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + React Three Fiber.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What's real vs. placeholder

**Real / fully wired:**
- Bento project grid, tilt-on-hover, tag pills, live/GitHub buttons
- Infinite tech logo marquee (grayscale → color on hover, edge fade)
- Spotify widget UI: equalizer animation, play/pause, dominant-color
  extraction from album art (via canvas sampling)
- 3D inspiration showcase: floating abstract forms, mouse parallax,
  hover/click reveal cards
- All your project, experience, skills, and education content from the
  previous version

**Needs your input to go from "looks real" to "is real":**

1. **Spotify Now Playing** — currently shows a mock track. To make it live:
   - Create an app at https://developer.spotify.com/dashboard
   - Get a refresh token (Authorization Code flow, scopes
     `user-read-currently-playing user-read-playback-state`)
   - Copy `.env.local.example` → `.env.local` and fill in your credentials
   - Full instructions are in `app/api/spotify/now-playing/route.ts`

2. **Project preview images** — drop screenshots into `public/projects/`
   using the filenames already referenced in `lib/data.ts` (e.g.
   `subseaops.png`). Cards fall back to a gradient if the image is missing,
   so nothing breaks in the meantime.

3. **Inspiration Showcase people** — `lib/data.ts` has 3 placeholder
   entries. I left these blank rather than inventing quotes for real
   people, since misattributed quotes are the kind of thing a recruiter
   might actually check. Fill in the real names, roles, and **verified**
   quotes.

4. **Live Demo / GitHub links** — a couple of projects have placeholder
   `https://github.com/` URLs; swap in your real repo/deploy links.

## Project structure

```
app/
  layout.tsx          — fonts, metadata
  page.tsx             — assembles all sections
  globals.css          — design tokens, glass utilities
  api/spotify/now-playing/route.ts   — real Spotify integration stub
components/
  Hero.tsx, Nav.tsx, Experience.tsx, Sections.tsx
  SpotifyWidget.tsx, ProjectBento.tsx, TechMarquee.tsx, InspirationShowcase.tsx
  ui/GlassCard.tsx, ui/useTilt.ts     — shared primitives
lib/
  data.ts               — ALL content lives here (projects, experience, skills...)
  spotify.ts             — types + color extraction utility
```

To edit copy, metrics, or add a project: everything is in `lib/data.ts`,
nothing is hardcoded in the components.

## Notes

- Build verified clean (`npm run build`) with Next 14.2.35 — bumped up from
  14.2.5 during setup since that version has a known security advisory.
- Tech logos load from the public simple-icons CDN; if a slug ever changes,
  the badge falls back to a text label automatically instead of a broken image.
- The 3D showcase uses abstract geometric forms rather than literal figures
  of real people — Three.js can't realistically model a specific person's
  likeness anyway, and it sidesteps any question of using someone's image
  without permission.
# My_Portfolio
