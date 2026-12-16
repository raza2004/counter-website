# Counter — website

The marketing website for **Counter**, the general store in `../Ecommerce` (MERN).
SvelteKit 2 + Svelte 5, three.js, GSAP (ScrollTrigger, SplitText, Flip) and Lenis. Every page is prerendered to static HTML.

## Run it

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # static site in ./build
npm run preview    # serve the build
```

Links go to the live store at https://counter-fawn-xi.vercel.app. To use another one, such as a local dev server, copy `.env.example` to `.env` and set `VITE_STORE_URL`. Every "Open the store", search box, aisle and product link points there.

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Particle-orbit hero with a working natural-language search, manifesto, pinned five-chapter story (particles morph per chapter), 3D aisle turntable, markdowns gallery, the printing till receipt, finale |
| `/aisles` | All 24 aisles with department filters (GSAP Flip) and a cursor-following preview |
| `/story` | House rules, the turntable, what the store is built with, what's next |

## How it's put together

```
src/lib
  gl/          field.ts (one persistent WebGL particle field) · shapes.ts (procedural point clouds) · store.ts
  motion/      scroll.ts (Lenis + GSAP) · scenes.ts (sections claim the particle field) · actions.ts (magnetic, tilt)
  theme.ts     section colour worlds: any element with data-theme="lilac" recolours the page while in view
  components/  Nav, Footer, Cursor, Preloader, Turntable, home/*
  catalog.json snapshot of the store catalog (npm run catalog to refresh)
```

- **Colours:** tokens live in `src/app.css`; the section palette lives in `src/lib/theme.ts`.
- **Catalog data:** `npm run catalog` re-pulls from the same DummyJSON source the store seeds from, so prices, counts and product links match.
- **Motion:** respects `prefers-reduced-motion`. The particle field drops to 9k points on phones and stops rendering when hidden.
