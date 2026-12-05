import {
  INDIA_CITIES,
  INDIA_MAINLAND_POINTS,
  INDIA_VIEWBOX,
  isPointInPolygon,
} from '../artwork/indiaGeometry';

export interface ParticleFormation {
  positions: Float32Array;
  colors: Float32Array;
}

// Deterministic fast PRNG (Mulberry32) so formations are reproducible and testable
function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTE = {
  saffron: [1.0, 0.58, 0.14] as const,
  saffronBright: [1.0, 0.72, 0.25] as const,
  saffronDeep: [1.0, 0.41, 0.02] as const,
  white: [0.97, 0.98, 1.0] as const,
  green: [0.08, 0.62, 0.16] as const,
  greenBright: [0.16, 0.82, 0.34] as const,
  chakraBlue: [0.16, 0.48, 1.0] as const,
  chakraCyan: [0.24, 0.82, 1.0] as const,
  deepIndigo: [0.12, 0.22, 0.56] as const,
  gold: [1.0, 0.78, 0.32] as const,
};

function setParticle(
  positions: Float32Array,
  colors: Float32Array,
  index: number,
  x: number,
  y: number,
  z: number,
  color: readonly [number, number, number],
  brightness = 1
): void {
  const i3 = index * 3;
  positions[i3] = x;
  positions[i3 + 1] = y;
  positions[i3 + 2] = z;
  colors[i3] = Math.min(1, color[0] * brightness);
  colors[i3 + 1] = Math.min(1, color[1] * brightness);
  colors[i3 + 2] = Math.min(1, color[2] * brightness);
}

/**
 * Scene 01: Deep cybernetic telemetry dust & digital horizon matrix
 */
function buildBootFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(101);

  for (let i = 0; i < count; i++) {
    const r = rand();
    if (r < 0.55) {
      // Subtle 3D orbital cyber grid sphere
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 10 + rand() * 16;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) - 6;
      const col = rand() > 0.82 ? PALETTE.saffron : PALETTE.chakraCyan;
      setParticle(positions, colors, i, x, y, z, col, 0.28 + rand() * 0.42);
    } else {
      // Horizontal floor & ceiling digital telemetry streams
      const gx = (rand() - 0.5) * 32;
      const gz = -18 + rand() * 24;
      const layer = rand() > 0.5 ? 1 : -1;
      const gy = layer * (5.2 + rand() * 2.5);
      const col = rand() > 0.7 ? PALETTE.chakraBlue : PALETTE.chakraCyan;
      setParticle(positions, colors, i, gx, gy, gz, col, 0.22 + rand() * 0.35);
    }
  }
  return { positions, colors };
}

/**
 * Scene 02: Flowing 3D Indian Tricolor silk particle formation (Saffron / White / Green + Navy Chakra Core)
 */
function buildTricolorFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(202);

  const flagWidth = 17.5;
  const flagHeight = 10.8; // 3 bands x 3.6
  const chakraBudget = Math.floor(count * 0.08);
  const ambientBudget = Math.floor(count * 0.1);
  const flagBudget = count - chakraBudget - ambientBudget;

  let idx = 0;

  // Main Tricolor bands
  for (let i = 0; i < flagBudget; i++, idx++) {
    const u = rand(); // 0..1 horizontal
    const bandChoice = i % 3; // equal particle density across all 3 bands
    const bandV = rand(); // 0..1 within band

    const x = (u - 0.5) * flagWidth;
    let y = 0;
    let color: readonly [number, number, number] = PALETTE.white;

    if (bandChoice === 0) {
      // Top band: Deep Saffron
      y = flagHeight / 6 + bandV * (flagHeight / 3);
      color = rand() > 0.3 ? PALETTE.saffron : PALETTE.saffronBright;
    } else if (bandChoice === 1) {
      // Center band: Pure White
      y = -flagHeight / 6 + bandV * (flagHeight / 3);
      color = PALETTE.white;
    } else {
      // Bottom band: India Green
      y = -flagHeight / 2 + bandV * (flagHeight / 3);
      color = rand() > 0.35 ? PALETTE.green : PALETTE.greenBright;
    }

    const z = (rand() - 0.5) * 0.7;
    const edgeGlow = 0.85 + 0.22 * (1 - Math.abs(u - 0.5) * 1.4);
    setParticle(positions, colors, idx, x, y, z, color, edgeGlow);
  }

  // Luminous 24-spoke Ashoka Chakra core inside white band
  const chakraRadius = 1.48;
  for (let i = 0; i < chakraBudget; i++, idx++) {
    const t = rand();
    let x = 0;
    let y = 0;
    if (t < 0.45) {
      // Outer rim
      const angle = rand() * Math.PI * 2;
      const r = chakraRadius + (rand() - 0.5) * 0.08;
      x = Math.cos(angle) * r;
      y = Math.sin(angle) * r;
    } else {
      // 24 spokes
      const spoke = i % 24;
      const angle = (spoke / 24) * Math.PI * 2;
      const r = 0.16 + rand() * (chakraRadius - 0.18);
      x = Math.cos(angle) * r;
      y = Math.sin(angle) * r;
    }
    const z = 0.38 + (rand() - 0.5) * 0.12;
    setParticle(positions, colors, idx, x, y, z, PALETTE.chakraBlue, 1.15);
  }

  // Volumetric atmospheric stardust framing the flag
  for (; idx < count; idx++) {
    const angle = rand() * Math.PI * 2;
    const rad = 10 + rand() * 14;
    const x = Math.cos(angle) * rad * 1.25;
    const y = (rand() - 0.5) * 18;
    const z = -10 + rand() * 14;
    const col = y > 2 ? PALETTE.saffron : y < -2 ? PALETTE.greenBright : PALETTE.white;
    setParticle(positions, colors, idx, x, y, z, col, 0.35 + rand() * 0.35);
  }

  return { positions, colors };
}

/**
 * Scene 03: Holographic 3D India map outline, interior elevation matrix & glowing city beacons
 */
function buildIndiaFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(303);

  const scale = 0.0172;
  const cx = INDIA_VIEWBOX.width * 0.5;
  const cy = INDIA_VIEWBOX.height * 0.5;
  const yLift = 0.55;

  const toWorld = (px: number, py: number): [number, number] => [
    (px - cx) * scale,
    -(py - cy) * scale + yLift,
  ];

  const borderBudget = Math.floor(count * 0.46);
  const interiorBudget = Math.floor(count * 0.34);
  const cityBudget = Math.floor(count * 0.1);
  let idx = 0;

  // 1. Dense luminous border trace
  const pts = INDIA_MAINLAND_POINTS;
  for (let i = 0; i < borderBudget; i++, idx++) {
    const segIndex = Math.floor(rand() * pts.length);
    const p1 = pts[segIndex];
    const p2 = pts[(segIndex + 1) % pts.length];
    const t = rand();
    const px = p1.x + (p2.x - p1.x) * t + (rand() - 0.5) * 2.2;
    const py = p1.y + (p2.y - p1.y) * t + (rand() - 0.5) * 2.2;
    const [wx, wy] = toWorld(px, py);
    const wz = (rand() - 0.5) * 0.45;

    // Subtle tricolor gradient latitude tinting along border
    const normY = py / INDIA_VIEWBOX.height;
    const col =
      normY < 0.34 ? PALETTE.saffronBright : normY < 0.66 ? PALETTE.chakraCyan : PALETTE.greenBright;
    setParticle(positions, colors, idx, wx, wy, wz, col, 1.05);
  }

  // 2. Interior holographic terrain point cloud
  let attempts = 0;
  let filled = 0;
  while (filled < interiorBudget && attempts < interiorBudget * 12) {
    attempts++;
    const px = 42 + rand() * 432;
    const py = 16 + rand() * 510;
    if (isPointInPolygon(px, py, pts)) {
      const [wx, wy] = toWorld(px, py);
      // Slight topographic height wave
      const elevation = Math.sin(wx * 0.7) * Math.cos(wy * 0.7) * 0.35 + (rand() - 0.5) * 0.2;
      const col = rand() > 0.72 ? PALETTE.chakraCyan : PALETTE.deepIndigo;
      setParticle(positions, colors, idx++, wx, wy, elevation - 0.25, col, 0.65 + rand() * 0.4);
      filled++;
    }
  }

  // 3. Glowing vertical telemetry columns at Indian hubs
  for (let i = 0; i < cityBudget && idx < count; i++, idx++) {
    const city = INDIA_CITIES[i % INDIA_CITIES.length];
    const [wx, wy] = toWorld(city.x, city.y);
    const angle = rand() * Math.PI * 2;
    const rad = rand() * (city.hub ? 0.24 : 0.14);
    const wz = 0.15 + rand() * (city.hub ? 1.7 : 0.9);
    const col = city.hub ? PALETTE.saffronBright : PALETTE.white;
    setParticle(
      positions,
      colors,
      idx,
      wx + Math.cos(angle) * rad,
      wy + Math.sin(angle) * rad,
      wz,
      col,
      1.15
    );
  }

  // 4. Orbital holographic ring around India
  for (; idx < count; idx++) {
    const angle = rand() * Math.PI * 2;
    const rad = 8.4 + (rand() - 0.5) * 4.5;
    const x = Math.cos(angle) * rad;
    const y = Math.sin(angle) * rad * 0.92;
    const z = -4.5 + (rand() - 0.5) * 5.0;
    setParticle(positions, colors, idx, x, y, z, PALETTE.chakraCyan, 0.35 + rand() * 0.3);
  }

  return { positions, colors };
}

/**
 * Scene 04: Mathematically accurate 24-spoke 3D Ashoka Chakra with cobalt blue energy trails
 */
function buildChakraFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(404);

  const outerR = 4.15;
  const innerHubR = 0.72;
  const yLift = 0.45;
  const spokesBudget = Math.floor(count * 0.42);
  const rimBudget = Math.floor(count * 0.26);
  const beadsBudget = Math.floor(count * 0.1);
  let idx = 0;

  // 1. 24 Tapered Spokes (exact 15-degree mathematical spacing)
  for (let i = 0; i < spokesBudget; i++, idx++) {
    const spokeIdx = i % 24;
    const baseAngle = (spokeIdx / 24) * Math.PI * 2;
    const t = rand(); // 0 at hub, 1 at rim
    const r = innerHubR + t * (outerR - innerHubR);
    // Authentic diamond taper: widens around t=0.45, tapers finely at ends
    const widthProfile = Math.sin(t * Math.PI) * 0.12;
    const perpOffset = (rand() - 0.5) * widthProfile;

    const cosA = Math.cos(baseAngle);
    const sinA = Math.sin(baseAngle);
    const x = cosA * r - sinA * perpOffset;
    const y = sinA * r + cosA * perpOffset + yLift;
    const z = (rand() - 0.5) * 0.24;

    const col = t > 0.72 ? PALETTE.chakraCyan : PALETTE.chakraBlue;
    setParticle(positions, colors, idx, x, y, z, col, 0.95 + (1 - Math.abs(t - 0.5)) * 0.25);
  }

  // 2. Double concentric outer rim + inner hub ring
  for (let i = 0; i < rimBudget; i++, idx++) {
    const angle = rand() * Math.PI * 2;
    const isHub = rand() < 0.18;
    const r = isHub
      ? innerHubR * (0.75 + rand() * 0.28)
      : outerR + (rand() < 0.5 ? 0 : 0.34) + (rand() - 0.5) * 0.1;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r + yLift;
    const z = (rand() - 0.5) * 0.3;
    const col = isHub ? PALETTE.white : PALETTE.chakraBlue;
    setParticle(positions, colors, idx, x, y, z, col, 1.05);
  }

  // 3. 24 Scalloped beads along inner rim between spokes
  for (let i = 0; i < beadsBudget; i++, idx++) {
    const beadIdx = i % 24;
    const angle = ((beadIdx + 0.5) / 24) * Math.PI * 2;
    const bx = Math.cos(angle) * (outerR - 0.16);
    const by = Math.sin(angle) * (outerR - 0.16) + yLift;
    const a2 = rand() * Math.PI * 2;
    const rr = rand() * 0.14;
    setParticle(
      positions,
      colors,
      idx,
      bx + Math.cos(a2) * rr,
      by + Math.sin(a2) * rr,
      (rand() - 0.5) * 0.2,
      PALETTE.chakraCyan,
      1.15
    );
  }

  // 4. Spiraling blue energy trails radiating outward
  for (; idx < count; idx++) {
    const arm = idx % 24;
    const t = rand();
    const spiralAngle = (arm / 24) * Math.PI * 2 + t * 1.15;
    const r = outerR + 0.55 + t * 7.2;
    const x = Math.cos(spiralAngle) * r;
    const y = Math.sin(spiralAngle) * r + yLift;
    const z = -1.2 - t * 4.5 + (rand() - 0.5) * 0.8;
    const col = rand() > 0.45 ? PALETTE.chakraCyan : PALETTE.chakraBlue;
    setParticle(positions, colors, idx, x, y, z, col, (1 - t * 0.65) * 0.8);
  }

  return { positions, colors };
}

/**
 * Scene 05: Editorial golden-saffron chiaroscuro halo & rising embers framing Leadership Reveal
 */
function buildLeadershipFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(505);

  const haloBudget = Math.floor(count * 0.48);
  const ringBudget = Math.floor(count * 0.24);
  let idx = 0;

  // 1. Warm rim halo framing the portrait silhouette (leaving dark center clear for SVG readability)
  for (let i = 0; i < haloBudget; i++, idx++) {
    const angle = rand() * Math.PI * 2;
    const r = 4.6 + Math.pow(rand(), 0.75) * 5.2;
    const x = Math.cos(angle) * r * 0.92;
    const y = Math.sin(angle) * r * 1.05 + 0.5;
    const z = -3.8 + (rand() - 0.5) * 3.0;
    const isRight = x > 0;
    const col = isRight
      ? rand() > 0.35
        ? PALETTE.saffronBright
        : PALETTE.gold
      : rand() > 0.5
        ? PALETTE.chakraCyan
        : PALETTE.gold;
    setParticle(positions, colors, idx, x, y, z, col, 0.48 + (1 - (r - 4.6) / 5.2) * 0.55);
  }

  // 2. Architectural geometric halo arcs
  for (let i = 0; i < ringBudget; i++, idx++) {
    const angle = rand() * Math.PI * 2;
    const ring = i % 3;
    const r = ring === 0 ? 5.2 : ring === 1 ? 6.6 : 8.1;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r + 0.5;
    const z = -2.6 - ring * 0.9;
    const col = ring === 0 ? PALETTE.gold : PALETTE.saffron;
    setParticle(positions, colors, idx, x, y, z, col, 0.55);
  }

  // 3. Rising luminous golden embers across the stage
  for (; idx < count; idx++) {
    const x = (rand() - 0.5) * 22;
    const y = (rand() - 0.5) * 16;
    const z = -8 + rand() * 10;
    // Keep foreground directly in front of portrait clear
    const pushOut = Math.hypot(x, y) < 4.2 ? 5.5 : 0;
    const col = rand() > 0.3 ? PALETTE.saffron : PALETTE.gold;
    setParticle(positions, colors, idx, x, y, z - pushOut, col, 0.32 + rand() * 0.48);
  }

  return { positions, colors };
}

/**
 * Scene 06: Dimensional Saffron, White & Emerald Lotus Mandala Particle Bloom (BJP Identity)
 */
function buildBjpLotusFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(606);

  const petalBudget = Math.floor(count * 0.54);
  const mandalaBudget = Math.floor(count * 0.24);
  let idx = 0;

  // 1. Symmetric blooming lotus petal curves (polar rose + upright lotus silhouette)
  const petalAngles = [
    Math.PI / 2, // Center crown petal
    Math.PI / 2 - 0.42,
    Math.PI / 2 + 0.42,
    Math.PI / 2 - 0.86,
    Math.PI / 2 + 0.86,
    Math.PI / 2 - 1.32,
    Math.PI / 2 + 1.32,
  ];

  for (let i = 0; i < petalBudget; i++, idx++) {
    const pIdx = i % petalAngles.length;
    const baseA = petalAngles[pIdx];
    const t = rand(); // 0 at lotus heart -> 1 at petal tip
    const petalLen = pIdx === 0 ? 6.2 : pIdx <= 2 ? 5.8 : pIdx <= 4 ? 5.3 : 4.6;
    const spread = Math.sin(t * Math.PI) * 0.34;
    const side = (rand() - 0.5) * 2;
    // Concentrate particles near petal edge for luminous contour look
    const edgeBias = Math.sign(side) * Math.pow(Math.abs(side), 0.45);
    const angle = baseA + edgeBias * spread;
    const r = 0.8 + t * petalLen;

    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r - 1.5;
    const z = -1.6 + Math.sin(t * Math.PI) * 0.85 - Math.abs(pIdx) * 0.14;

    // Saffron upper petals, vibrant green base/outer leaves, white glowing rims
    let col: readonly [number, number, number] = PALETTE.saffronDeep;
    if (Math.abs(edgeBias) > 0.86) {
      col = PALETTE.white;
    } else if (pIdx >= 5 && t < 0.55) {
      col = PALETTE.greenBright;
    } else if (t > 0.5) {
      col = PALETTE.saffronBright;
    }
    setParticle(positions, colors, idx, x, y, z, col, 0.85 + t * 0.25);
  }

  // 2. Rotating sacred geometry concentric rings behind lotus
  for (let i = 0; i < mandalaBudget; i++, idx++) {
    const ring = i % 2;
    const angle = rand() * Math.PI * 2;
    const polyWave = 1 + 0.08 * Math.cos(angle * 8);
    const r = (ring === 0 ? 6.4 : 8.2) * polyWave;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const z = -3.8 - ring * 1.2;
    const col = ring === 0 ? PALETTE.saffron : PALETTE.greenBright;
    setParticle(positions, colors, idx, x, y, z, col, 0.65);
  }

  // 3. Radiant saffron & emerald energy sparks expanding outward
  for (; idx < count; idx++) {
    const angle = rand() * Math.PI * 2;
    const r = 7.2 + rand() * 9.5;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const z = -5 + (rand() - 0.5) * 6;
    const col = y < -1.5 ? PALETTE.greenBright : rand() > 0.25 ? PALETTE.saffron : PALETTE.white;
    setParticle(positions, colors, idx, x, y, z, col, 0.4 + rand() * 0.45);
  }

  return { positions, colors };
}

/**
 * Scene 07: Grand Finale — Majestic cosmic tricolor aurora ribbons + luminous orbital frame
 */
function buildFinaleFormation(count: number): ParticleFormation {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const rand = createRng(707);

  const ribbonBudget = Math.floor(count * 0.58);
  const ringBudget = Math.floor(count * 0.22);
  let idx = 0;

  // 1. Sweeping 3D Tricolor cosmic ribbons framing the top & bottom of the grand tableau
  for (let i = 0; i < ribbonBudget; i++, idx++) {
    const band = i % 3; // 0 saffron, 1 white, 2 green
    const u = rand() * 2 - 1; // -1..1
    const x = u * 15.5;
    const arch = Math.cos(u * Math.PI * 0.65) * 2.6;
    const ribbonOffset = band === 0 ? 5.6 : band === 1 ? 0.0 : -5.6;
    const spreadY = (rand() - 0.5) * (band === 1 ? 1.1 : 1.75);
    const y = ribbonOffset + (band === 0 ? arch * 0.6 : band === 2 ? -arch * 0.6 : Math.sin(u * 3.14) * 1.2) + spreadY;
    const z = -4.2 - Math.abs(u) * 3.2 + (rand() - 0.5) * 1.2;

    const col =
      band === 0
        ? rand() > 0.35
          ? PALETTE.saffron
          : PALETTE.saffronBright
        : band === 1
          ? PALETTE.white
          : rand() > 0.35
            ? PALETTE.green
            : PALETTE.greenBright;
    const alphaMul = band === 1 ? 0.48 : 0.92;
    setParticle(positions, colors, idx, x, y, z, col, alphaMul);
  }

  // 2. Grand halo behind the unified India + Leadership composition
  for (let i = 0; i < ringBudget; i++, idx++) {
    const angle = rand() * Math.PI * 2;
    const r = 6.2 + (rand() - 0.5) * 0.6;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const z = -5.5 + (rand() - 0.5) * 1.0;
    const col =
      y > 1.8 ? PALETTE.saffronBright : y < -1.8 ? PALETTE.greenBright : PALETTE.chakraCyan;
    setParticle(positions, colors, idx, x, y, z, col, 0.72);
  }

  // 3. Deep starfield depth
  for (; idx < count; idx++) {
    const x = (rand() - 0.5) * 34;
    const y = (rand() - 0.5) * 26;
    const z = -15 + rand() * 14;
    const col = rand() > 0.66 ? PALETTE.saffronBright : rand() > 0.33 ? PALETTE.white : PALETTE.chakraCyan;
    setParticle(positions, colors, idx, x, y, z, col, 0.3 + rand() * 0.45);
  }

  return { positions, colors };
}

export function generateAllFormations(count: number): ParticleFormation[] {
  return [
    buildBootFormation(count),
    buildTricolorFormation(count),
    buildIndiaFormation(count),
    buildChakraFormation(count),
    buildLeadershipFormation(count),
    buildBjpLotusFormation(count),
    buildFinaleFormation(count),
  ];
}
