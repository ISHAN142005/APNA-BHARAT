# APNA BHARAT 🇮🇳

> **"When you're a coder, but your heart belongs to Bharat."**

**APNA BHARAT** is a cinematic, interactive, **100% code-generated** digital experience built with **Three.js, custom GLSL shaders, procedural SVG vector geometry, CSS3 container-query choreography, and Web Audio API synthesis**.

> **Zero Image Assets Guarantee:** Every single visual element in this project — the 14,500+ morphing 3D particles, volumetric nebula backdrop, Tricolor silk wave physics, holographic India map, mathematically exact 24-spoke Ashoka Chakra, stylized sculptural vector portrait of Prime Minister Narendra Modi, BJP Lotus symbol, inline Indian Tricolor badge, and icons — is generated **entirely through code**. No `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.ico`, downloaded photographs, AI-generated imagery, or external image URLs exist anywhere in this repository. This guarantee is also enforced automatically by our Vitest test suite.

---

## Key Features

- **7-Scene Choreographed Cinema Sequence** (`49s` runtime + persistent living finale) with smooth GPU particle morphing, camera choreography, and lens-flare transitions.
- **Custom GLSL Shaders**:
  - Real-time curl-noise 3D particle morphing across 7 mathematical formations (`10,500–14,500` adaptive GPU particles).
  - Traveling 3D sinusoidal silk cloth wave physics for the Indian Tricolor.
  - Pure mathematical bokeh glow fragment shader (zero sprite textures).
  - Fractional Brownian Motion (FBM) volumetric nebula atmosphere shader that dynamically shifts palette per scene.
- **Original Procedural SVG Artworks**:
  - **Holographic India Map**: Code-generated mainland + Andaman & Nicobar + Lakshadweep geometry, clipped holographic grid, animated scan sweep, perimeter tracer beam, and animated inter-city fiber network across 12 major Indian hubs.
  - **24-Spoke Ashoka Chakra**: Mathematically computed at exact `15°` intervals (`24` tapered lotus-bud spokes + `24` scalloped inner-rim beads + sculpted hub) aligned concentrically with a rotating 3D WebGL particle Chakra and 24 volumetric blue light rays.
  - **Stylized Vector Portrait of Narendra Modi**: Original chiaroscuro vector illustration built from layered SVG gradients, sculptural shading planes, procedural fine silver hair/beard engraving strokes, thin-rimmed spectacles with specular glint, and animated golden rim-light tracing.
  - **BJP Lotus Symbol**: Symmetrical Bezier vector lotus in saffron, white, and emerald green with staggered petal bloom animations and counter-rotating sacred geometry mandala rings — visually kept distinct from national symbols.
- **Dedicated 9:16 Instagram Reel Mode (`1080×1920` composition)**:
  - One-click switch between **Desktop Cinema** and **9:16 Reel View** (auto-detected on portrait mobile screens).
  - **Reel Record Play** mode restarts from Scene 01 with **zero visible UI chrome** for clean, distraction-free screen recording.
  - CSS Container Queries (`container-type: size`) and aspect-aware Three.js camera framing ensure razor-sharp mobile typography and zero clipping.
- **100% Procedural Web Audio Synth** (optional, muted by default): Synthesizes terminal keystrokes, Tanpura-inspired warm drone fifths, deep sub-bass transitions, and per-scene harmonic chords with zero audio files.
- **Accessibility & Performance**: Supports `prefers-reduced-motion: reduce` (plus manual toggle), adaptive particle counts, responsive `ResizeObserver` WebGL backing buffer sizing, and clean resource disposal.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Build & Dev | Vite 6, TypeScript 5.7 (strict mode) |
| 3D & Shaders | Three.js (WebGL2), Custom GLSL Vertex & Fragment Shaders |
| Vector Art | Programmatic SVG Paths, Catmull-Rom Splines, Trigonometric Geometry |
| Layout & Motion | CSS3 Container Queries (`cqw`/`cqh`), Keyframe Choreography, Glassmorphic HUD |
| Procedural Audio | Web Audio API (`OscillatorNode`, `BiquadFilterNode`, `GainNode`) |
| Automated QA | Vitest 3 (geometry, timeline, particle finiteness & zero-image enforcement tests) |

---

## The 7 Cinematic Scenes

| Scene | Title | Duration | Visual Highlights |
| :---: | --- | :---: | --- |
| **01** | **SYSTEM BOOT** | `00:00 – 00:06.5` | Black-screen futuristic OS terminal (`BHARAT://CORE.OS`), realistic character typing (`INITIALIZING APNA BHARAT...`, `LOADING NATIONAL IDENTITY...`, `ESTABLISHING CONNECTION...`, `ACCESS GRANTED.`), blinking phosphor cursor, CRT scanlines, live hex telemetry. |
| **02** | **THE TRICOLOR AWAKENS** | `00:06.5 – 00:13.0` | Thousands of GPU particles swirl out of the boot matrix into an undulating 3D saffron, white, and green Tricolor ribbon with glowing central Chakra core and the signature quote *"When you're a coder, but your heart belongs to Bharat."* |
| **03** | **THE INDIA REVEAL** | `00:13.0 – 00:20.5` | Particles coalesce into a glowing holographic 3D silhouette of India layered with precision SVG cartography, animated city fiber links, radar sweep, and **ONE NATION. ONE SPIRIT. INFINITE POSSIBILITIES.** |
| **04** | **ASHOKA CHAKRA** | `00:20.5 – 00:27.0` | Concentric dual-engine reveal of the mathematically accurate 24-spoke Ashoka Chakra with controlled clockwise rotation, 24 volumetric cobalt light rays, and spiraling sapphire particle trails. |
| **05** | **LEADERSHIP REVEAL** | `00:27.0 – 00:34.0` | Warm saffron-gold editorial studio stage revealing the original code-generated stylized vector portrait of **NARENDRA MODI — Prime Minister of India** with animated golden rim tracing and rising embers. |
| **06** | **BJP IDENTITY** | `00:34.0 – 00:40.5` | Dedicated geometric chamber presenting the code-generated **BJP Lotus** SVG with staggered dimensional petal bloom, rotating mandala rings, saffron/emerald particle pulse, and **BHARATIYA JANATA PARTY** typography. |
| **07** | **GRAND FINALE** | `00:40.5 – 00:49.0+` | Dramatic camera pullback uniting the holographic India map, Ashoka Chakra, sweeping Tricolor cosmic ribbons, Narendra Modi portrait, and distinct BJP Lotus emblem card above **APNA BHARAT. APNI PEHCHAAN.** with an inline code-generated SVG Tricolor badge. |

---

## Installation & Local Development

### Prerequisites
- **Node.js** `v20+` (tested on `v24.16.0`)
- **npm** `v10+`

### Setup
```bash
git clone https://github.com/ISHAN142005/APNA-BHARAT.git
cd APNA-BHARAT
npm install
```

### Run Locally (Development Server)
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.
- You can also open directly in 9:16 Reel mode via `http://localhost:5173/?mode=reel`.

### Run Automated Tests
```bash
npm test
```

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## Instagram Reel Recording Instructions (9:16 — 1080×1920)

1. Open the app locally (`npm run dev` or `npm run preview`).
2. **Option A — Browser DevTools Exact 1080×1920 Capture (Best Quality)**:
   - Open Chrome DevTools → Toggle Device Toolbar → set custom dimensions to `1080 × 1920` (or `540 × 960` at DPR `2`).
   - Click the orange **Reel Record Play** button in the top-right bar.
   - All UI chrome hides automatically, and the full 49-second sequence plays cleanly from Scene 01 black screen through the Scene 07 Grand Finale.
   - Record with OBS Studio / Windows Game Bar / QuickTime.
3. **Option B — Desktop 9:16 Preview Frame**:
   - Click **9:16 Reel** (or press `V`) to frame the stage in a centered 9:16 composition, then click **Reel Record Play**.
4. **Optional Sound**: Click the speaker icon (or press `M`) before starting **Reel Record Play** to include the procedural Web Audio cinema soundscape.
5. **Restore Controls**: Press `Esc` or tap the invisible top-left corner at any time.

### Keyboard Shortcuts
- `Space` — Play / Pause
- `R` — Replay from Scene 01
- `1`–`7` — Jump directly to Scene 01–07
- `C` — Toggle Bloom-style Left-Side Live Code IDE Panel
- `V` — Toggle Desktop / 9:16 Reel View
- `M` — Toggle Procedural Cinema Audio
- `Esc` — Exit Clean Reel Record Mode

---

## Project Architecture

```text
APNA-BHARAT/
├── index.html                        # Semantic root, inline SVG favicon, webfont links
├── package.json                      # Dependencies & scripts (dev, build, preview, test)
├── tsconfig.json                     # Strict TypeScript configuration
├── vite.config.ts                    # Vite bundler configuration
└── src/
    ├── main.ts                       # App bootstrap, ResizeObserver, keyboard & animation loop
    ├── core/
    │   ├── types.ts                  # Scene definitions & timeline contracts
    │   ├── timeline.ts               # Deterministic 7-scene timeline state machine & easings
    │   └── audioEngine.ts            # 100% procedural Web Audio API synthesizer
    ├── webgl/
    │   ├── shaders.ts                # Custom GLSL vertex/fragment shaders (particles + FBM nebula)
    │   ├── ParticleFormations.ts     # Mathematical 3D coordinate & color generators for all 7 scenes
    │   ├── ParticleSystem.ts         # GPU BufferGeometry morphing particle engine
    │   └── SceneEngine.ts            # Three.js renderer, camera choreography, orbital rings & rays
    ├── artwork/
    │   ├── indiaGeometry.ts          # Vector coordinates for India mainland, islands & city network
    │   ├── IndiaMap.ts               # Holographic India SVG map generator
    │   ├── AshokaChakra.ts           # Mathematically exact 24-spoke Ashoka Chakra SVG generator
    │   ├── ModiPortrait.ts           # Original stylized vector SVG portrait of Narendra Modi
    │   └── BjpLotus.ts               # Original symmetrical BJP Lotus SVG emblem generator
    ├── scenes/
    │   ├── BootTerminal.ts           # Scene 01 deterministic terminal typing & telemetry
    │   └── SceneOverlayManager.ts    # Synchronizes all 7 SVG/typography scene layers
    ├── ui/
    │   └── ControlBar.ts             # Minimal glassmorphic transport HUD & Clean Reel Record mode
    ├── styles/
    │   ├── main.css                  # Design tokens, 9:16 Reel stage shell & HUD styling
    │   └── scenes.css                # 7-scene animations, container queries & reduced motion rules
    └── __tests__/
        └── geometry.test.ts          # Automated verification suite (24 spokes, zero images, geometry)
```

---

## Disclaimer

This project is an **independent creative-coding tribute** created purely for artistic and technical demonstration. It is **not** an official website of the Government of India or the Bharatiya Janata Party. National symbols and political party branding are intentionally kept visually distinct throughout the experience.
