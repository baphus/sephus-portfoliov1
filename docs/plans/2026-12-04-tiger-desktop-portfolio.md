# Tiger Desktop Portfolio Implementation Plan

**Goal:** Replace the desktop home experience with a responsive, static Mac OS X Tiger-inspired portfolio desktop while retaining existing mobile pages and shareable routes.

**Architecture:** `DesktopPortfolio` owns local browser state for windows, active stacking, wallpaper and UI preferences. Static portfolio data remains in existing `src/lib` modules; only selected Tiger assets are copied to `public/aqua/`. The root home page renders the desktop only at desktop width/fine pointer; existing pages continue for mobile and direct URLs.

**Tech stack:** Next.js 15, React 18, TypeScript, Tailwind CSS, Framer Motion, localStorage.

## Assets

- Copy user-supplied source assets to `public/aqua/wallpapers/` and `public/aqua/icons/`.
- Convert selected `.icns` assets to optimized PNG using local FFmpeg.
- Record exact sources and user-confirmed public-use permission in `docs/ASSET-SOURCE.md`.

## Stages

1. Add public asset subset and attribution record.
2. Add desktop model, boot overlay, persisted preference state, wallpaper selection and reset-layout behavior.
3. Add window system: focus stack, bounded title-bar dragging, close/minimize, Dock restore, keyboard actions.
4. Add desktop chrome: menu bar, Dock, desktop icons and settings window.
5. Mount concise static portfolio app contents: About, Projects, Experience, Skills, Education, Contact, Résumé.
6. Preserve standalone routes and mobile view; lazy-load project media when a detail window opens.
7. Verify TypeScript/build, reduced motion behavior, keyboard controls, and desktop visual behavior.
