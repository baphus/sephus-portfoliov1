# Mac OS X Aqua motion research

**Scope:** portfolio visual language and interaction motion.  
**Target:** faithful **Mac OS X 10.2 Jaguar / 10.3 Panther** with selected 10.4 Tiger interaction ideas, not a modern glassmorphism reinterpretation.  
**Date:** 2026-12-03

## Source screens to study

| Screen / asset | Era | What to study | Portfolio use |
|---|---:|---|---|
| [Mac OS X 10.2 Jaguar gallery](https://guidebookgallery.org/screenshots/macosx102) | 2002 | Blue Aqua desktop, brushed-metal title bars, pinstripes, sidebar selection blue, restrained shadows | Base desktop, window chrome, selected filter state |
| [Mac OS X 10.3 Panther gallery](https://guidebookgallery.org/screenshots/macosx103) | 2003 | Finder column/list hierarchy, real scrollbars, simple toolbar grouping | Project browser and skills list structure |
| [Mac OS X 10.4 Tiger gallery](https://guidebookgallery.org/screenshots/macosx104) | 2005 | Dashboard widgets, Exposé window overview, Spotlight search | Optional project preview, contact search / command affordance; use sparingly |
| [Apple macOS design guidance](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) | current, principles remain useful | Clear hierarchy, direct manipulation, motion that explains state changes | Motion safety checks and interaction feedback |
| [Apple Mac OS X product archive](https://web.archive.org/web/20021001000000*/http://www.apple.com/macosx/) | 2001–2002 | Original Apple product imagery and Aqua advertising composition | Reference imagery only; do not copy Apple assets or brand marks |

> Screenshot galleries are visual reference sources. Apple assets, logos, Finder icons, and screenshots should not be shipped as portfolio decoration without rights clearance. Recreate period-appropriate geometry/CSS; do not pass Apple UI as the portfolio product.

## What makes Aqua feel right

1. **Objects are physical, not atmospheric.** Windows sit on a desktop, have title bars, traffic lights, content areas, toolbar/status strips, and a clear active state.
2. **Gloss responds to action.** Buttons depress; dock items magnify around pointer; menus open quickly. There is little idle animation.
3. **Depth is ordered.** A window comes forward, inactive windows recede, and an overview spatially organizes them. Random floating cards and ambient parallax break this rule.
4. **Texture is low-amplitude.** Pinstripes, bevel highlights, subtle blue desktop lighting, and brushed surfaces add tactility without competing with content.
5. **Utility beats ornament.** Finder selection, disclosure triangles, progress feedback, list rows, and window transitions have a task reason.

## Current site audit

### Already aligned

- `src/app/globals.css`: Aqua Blue desktop, pinstripes, 10px window radius, title bars, glossy controls, traffic lights, and visible scrollbars.
- `src/components/menu-bar.tsx`: menu-bar clock, View preferences, desktop-style menus.
- `src/components/navbar.tsx`: dock magnification with neighbor falloff and active indicator.
- `src/components/floating-portfolio-artifact.tsx`: layered Aqua windows and deliberate first-screen depth.
- Motion preference already exists: `src/components/site-preferences.tsx` and `html[data-animations='off']`.

### Breaks period fidelity / costs attention

| Area | Current behavior | Why it misses Aqua | Recommendation |
|---|---|---|---|
| Hero artifact | perpetual bob, rotation, mouse tilt, sunglasses entrance | Too much simultaneous non-task motion; tilt is modern product-site language | Keep layered-window reveal. Stop idle bob/tilt after entrance. Remove sunglasses unless deliberately treated as a personal easter egg. |
| Scroll reveals | most sections fade upward with same easing | Modern landing-page choreography, not window-system behavior | Reveal as a short window-open or content-load event, once only. Keep return navigation near-instant. |
| Project cards | generic card entrance/hover | Misses Finder/browser model | Make filters select project windows; open selected project into focused window/dialog from card geometry. |
| Dialogs / menus | generic scale/zoom utility transitions | Can read as shadcn rather than Aqua | Tighten to 120–180 ms opacity + 2–4 px vertical motion. No elastic bounce. |
| Marquees | continuous technology rows | Distracts and does not map to an Aqua object | Replace with horizontally scrollable/list-style skills or pause permanently unless content needs it. |

## Motion system to add

All timings below must honor existing **Animations** preference and `prefers-reduced-motion`.

### 1. Window focus — highest value

**Use:** project card click, contact panel, portfolio dialog.  
**Motion:** selected window moves from its originating project/card toward centered focused state; backdrop dims by 12–18%; other windows desaturate/scale down 1–2%.  
**Timing:** 220–280 ms, `cubic-bezier(.2,.8,.2,1)`.  
**Why:** direct equivalent of bringing a window forward. Makes navigation legible.

### 2. Exposé project overview — only Portfolio page

**Use:** project grid load and filter changes.  
**Motion:** windows enter with 30–50 ms stagger, 8–12 px rise, 0.98 to 1 scale. Filter changes use shared layout movement, not separate fade-outs.  
**Hover:** 1–2 px lift plus titlebar/hairline brightening.  
**Do not:** make cards drift, rotate, or run continually.

### 3. Dock launch feedback

**Use:** existing bottom dock.  
**Motion:** preserve existing pointer magnification. On navigation, active indicator fades/slides to new item in 120–150 ms; clicked icon gives one short 0.96 press then returns.  
**Do not:** emulate a bouncing Dock badge; it implies a running app and becomes noisy during navigation.

### 4. Content loading — window shade

**Use:** accordions, project disclosures, optional biography details.  
**Motion:** height + opacity expansion from titlebar, 160–220 ms, `overflow: clip`; triangle rotates 90 degrees.  
**Why:** recognizes classic Mac disclosure behavior without pretending window controls work.

### 5. Finder selection states

**Use:** skills groups, certifications, contact methods, portfolio filter.  
**Motion:** selected-row blue gradient crossfade under 100 ms; list selection moves between rows.  
**Why:** state feedback, not ornament.

### 6. Startup sequence — optional and bounded

**Use:** first visit home only.  
**Motion:** 500–700 ms total: desktop appears, hero copy fades in, one main window resolves from 0.98 scale / 10 px below.  
**Do not:** fake an Apple boot screen, startup chime, Finder desktop, or Apple logo. It delays content and risks confusing branding.

## Effects worth adding

- **Desktop depth:** a fixed, extremely subtle top-light / vignette behind content; current background already close. Do not add animated blobs.
- **Active/inactive windows:** focused surface gets normal contrast; decorative/rear windows have slightly reduced saturation and shadow. Useful in hero and project detail state.
- **Aqua button press:** 1 px downward movement plus reduced top highlight on `:active`; current jelly controls are foundation.
- **Toolbar / status strip:** where a card has browsing/filtering behavior, show a simple functional toolbar or status count, not invented controls.
- **Selection blue:** use for one active item at a time. Saturated color must signify selection, focus, progress, or CTA.

## Effects to avoid

- Cursor-follow glow, 3D tilt, random particle fields, aurora gradients, shiny blobs.
- Infinite floating except where a single background object has no content/interaction burden.
- Animated numeric skill bars, fake system telemetry, boot screens, fake notifications, faux browser chrome.
- Dead traffic-light controls. Existing `AquaWindow` keeps these decorative and inaccessible, which is correct.
- Excess animation on touch devices. The dock magnification already correctly gates itself to fine pointers.

## Recommended first build

1. **Portfolio Exposé + focus transition:** improve `src/components/portfolio.tsx` and `src/components/project-detail-dialog.tsx` using installed Framer Motion only.
2. **Global Aqua motion tokens:** add duration/easing tokens and reduce generic fade-up distances in `src/app/globals.css` / components. Keep current preference gate.
3. **Hero restraint:** change `src/components/floating-portfolio-artifact.tsx` from constant float/tilt to entry-only motion; retain layered windows.
4. **Dock active feedback:** small addition in `src/components/navbar.tsx`.
5. **Optional startup sequence:** only after above feels right; first visit only, no new dependency.

## Success criteria

- Viewer can explain what moved and why: selection, focus, navigation, reveal.
- No looping decorative motion competes with reading.
- Every added transition completes within 300 ms, except one first-visit intro capped at 700 ms.
- Keyboard and reduced-motion interaction retain clear focus and immediate state change.
- No Apple-owned graphical assets are copied into production.
