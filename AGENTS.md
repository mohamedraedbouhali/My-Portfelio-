## Project Summary
A high-performance, modern personal portfolio for an AI & Data Science Engineer. It features a sophisticated tech aesthetic with particles, glassmorphism, 3D card effects, and interactive elements like custom cursors and typing animations.

## Tech Stack
- HTML5
- CSS3 (Custom variables, animations, Flexbox, Grid)
- JavaScript (Vanilla, Intersection Observer, raw WebGL — no libraries, no build step)
- Font Awesome 6.5 (Icons)
- Google Fonts (Plus Jakarta Sans, Space Grotesk, JetBrains Mono, IBM Plex Sans Arabic)

## Architecture
- `index.html` — home page (Hero, About, Experience, Projects, Skills, Education, Certifications, GitHub, Contact). English text lives in the HTML.
- `project.html?id=<projectId>` — case-study page rendered by `assets/js/project.js`.
- `assets/css/main.css` — the whole design system (tokens on `:root`, both pages, responsive + RTL).
- `assets/js/projects.js` — single source of truth for all projects (cards, spotlight rows and case studies). Text fields are strings or `{ en, fr, es, de, ar }`.
- `assets/js/i18n.js` — UI translations keyed by `data-i18n` / `data-i18n-attr`. English comes from the HTML; add every new key to fr, es, de and ar.
- `assets/js/scene.js` — WebGL background on one canvas: low-res aurora (offscreen texture) + particle system that morphs between shapes on the GPU. Each `<section>` picks its shape with `data-shape`, `data-shape-anchor`, `data-shape-size`, `data-shape-alpha`.
- `assets/js/common.js` — shared `App` object (i18n, cursor, magnetic, tilt, reveal, counters, page transitions, lightbox, toast).
- `assets/js/main.js` — home-page behaviour (preloader, roles, projects + filters, timeline, tag sphere, live GitHub repos).
- `cv/` — the downloadable CV PDFs (EN + FR), linked from the hero and contact sections.
- `photos/` — original full-size images, grouped into `profile/`, `certificates/`, `logos/` and `projects/`. The pages use optimised WebP copies from `assets/img/` (same base names); `photos/profile/profile.png` is also the social-share image (`og:image`). The favicon lives at `assets/img/favicon.png`.
- Five languages (EN/FR/ES/DE/AR); Arabic switches the document to RTL, so use logical CSS properties (`inset-inline-*`, `margin-inline-*`).

## User Preferences
- Prefers modern, dark tech aesthetic
- High interactivity (custom cursor, hover effects)
- Clean, responsive design for all devices
- Direct contact options with easy copy-to-clipboard functionality

## Project Guidelines
- Maintain glassmorphism design consistency
- Use CSS variables for all core colors and transitions
- Keep JS lightweight and performant (Vanilla JS only)
- Ensure high accessibility and responsive layout

## Common Patterns
- Reveal-on-scroll animations on headings only (`.reveal`, uses the `translate` property so it never fights `transform`). Large cards appear without a reveal — see Performance Rules.
- Magnetic button effects for primary CTAs (`.magnetic`)
- 3D tilt effects on cards (`data-tilt="<max degrees>"` + optional `.glare` child); the 3D transform is only applied while hovered (`.tilt-on`)
- Background particle interaction with mouse movement and section-based shape morphing
- On phones / tablets (≤1024px) the hero sphere is anchored to `#heroOrb` (inside the `<h1>`, beside the name) so it never sits behind the paragraph text
- Animated counters via `data-to` (+ optional `data-prefix` / `data-suffix`)
- Respect `prefers-reduced-motion` and keep content visible if JavaScript fails

## Performance Rules (measured on the owner's laptop — Intel UHD integrated GPU)
The WebGL background redraws every frame, so anything that depends on what is behind it is recomputed every frame.
- No `backdrop-filter` and no `mix-blend-mode` anywhere — fake glass with near-opaque fills (`.glass`).
- No large blurred `box-shadow`s (keep blur ≤ ~44px) and no hover glows; use border-colour changes.
- No scroll-reveal on large blocks: each one is rasterised twice (own layer, then back into the page).
- Animate only `transform` / `opacity`. Elements whose transform changes every scroll frame need `will-change: transform`.
- Never read layout (`getBoundingClientRect`, `offsetTop`, `scrollHeight`) inside scroll/frame loops — measure in `App.onLayout` and use cached numbers with `App.scrollY`.
- Hover is disabled while scrolling (`html.is-scrolling .page { pointer-events: none }`).
- Images are served as WebP from `assets/img/` (originals stay in `photos/`); add `loading="lazy" decoding="async"`. Personal details on certificate scans (e.g. the date of birth on the onSET certificate) are blurred in the web copy only.
- `scene.js` runs everywhere: software-rendered WebGL gets the lightest quality level; on a real GPU the sphere keeps all particles and only lowers resolution when idle frames are slow.
- The hero's 3D orbit rings and grid floor animate with `transform` only. The floating hero badges (Agentic RAG, R², Red Hat) and the nav logo were removed at the owner's request — don't bring them back.
