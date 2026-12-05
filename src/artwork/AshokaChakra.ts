export const ASHOKA_CHAKRA_SPOKE_COUNT = 24;

export interface ChakraSpokeGeometry {
  index: number;
  angleDeg: number;
  pathD: string;
  beadCx: number;
  beadCy: number;
}

/**
 * Generates exact mathematical geometry for all 24 tapered lotus-bud spokes
 * and 24 scalloped inner-rim beads of the Ashoka Chakra.
 */
export function computeAshokaChakraGeometry(
  cx = 200,
  cy = 200,
  hubR = 26,
  rimInnerR = 148
): ChakraSpokeGeometry[] {
  const spokes: ChakraSpokeGeometry[] = [];
  const spokeLen = rimInnerR - hubR;

  for (let i = 0; i < ASHOKA_CHAKRA_SPOKE_COUNT; i++) {
    const angleDeg = (i * 360) / ASHOKA_CHAKRA_SPOKE_COUNT;
    const angle = (angleDeg * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const perpX = -sin;
    const perpY = cos;

    // Key points along radial spoke:
    // base -> subtle pinch -> lotus-bud swell at 56% -> razor tip at rim
    const r0 = hubR - 1;
    const rPinch = hubR + spokeLen * 0.22;
    const rSwell = hubR + spokeLen * 0.56;
    const rTip = rimInnerR + 1.5;

    const wBase = 2.0;
    const wPinch = 1.6;
    const wSwell = 5.4;

    const pt = (r: number, w: number): string =>
      `${(cx + cos * r + perpX * w).toFixed(2)} ${(cy + sin * r + perpY * w).toFixed(2)}`;

    const pathD = [
      `M ${pt(r0, -wBase)}`,
      `L ${pt(rPinch, -wPinch)}`,
      `Q ${pt(rSwell, -wSwell)} ${pt(rTip, 0)}`,
      `Q ${pt(rSwell, wSwell)} ${pt(rPinch, wPinch)}`,
      `L ${pt(r0, wBase)}`,
      'Z',
    ].join(' ');

    // Halfway bead between spoke i and spoke i+1 on inner rim
    const beadAngle = ((i + 0.5) * Math.PI * 2) / ASHOKA_CHAKRA_SPOKE_COUNT;
    const beadCx = Number((cx + Math.cos(beadAngle) * (rimInnerR - 2.5)).toFixed(2));
    const beadCy = Number((cy + Math.sin(beadAngle) * (rimInnerR - 2.5)).toFixed(2));

    spokes.push({
      index: i,
      angleDeg,
      pathD,
      beadCx,
      beadCy,
    });
  }

  return spokes;
}

export function createAshokaChakraSVG(idPrefix = 'chakra'): string {
  const cx = 200;
  const cy = 200;
  const spokes = computeAshokaChakraGeometry(cx, cy, 26, 148);

  const spokePaths = spokes
    .map(
      (s) =>
        `<path d="${s.pathD}" data-spoke-index="${s.index}" class="chakra-spoke" fill="url(#${idPrefix}-spoke-grad)" />`
    )
    .join('');

  const beadDots = spokes
    .map(
      (s) =>
        `<circle cx="${s.beadCx}" cy="${s.beadCy}" r="4.8" class="chakra-bead" fill="url(#${idPrefix}-rim-grad)" />`
    )
    .join('');

  return `
    <svg
      class="artwork-svg ashoka-chakra-svg"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mathematically constructed 24-spoke Ashoka Chakra"
    >
      <defs>
        <radialGradient id="${idPrefix}-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.45" />
          <stop offset="55%" stop-color="#1D4ED8" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#000080" stop-opacity="0" />
        </radialGradient>

        <linearGradient id="${idPrefix}-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7DD3FC" />
          <stop offset="35%" stop-color="#2563EB" />
          <stop offset="70%" stop-color="#1E3A8A" />
          <stop offset="100%" stop-color="#60A5FA" />
        </linearGradient>

        <radialGradient id="${idPrefix}-spoke-grad" cx="50%" cy="50%" r="50%">
          <stop offset="15%" stop-color="#93C5FD" />
          <stop offset="55%" stop-color="#2563EB" />
          <stop offset="92%" stop-color="#38BDF8" />
        </radialGradient>

        <radialGradient id="${idPrefix}-hub-grad" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#E0F2FE" />
          <stop offset="45%" stop-color="#3B82F6" />
          <stop offset="100%" stop-color="#000080" />
        </radialGradient>

        <filter id="${idPrefix}-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Radial illumination halo -->
      <circle cx="${cx}" cy="${cy}" r="194" fill="url(#${idPrefix}-aura)" class="chakra-aura-pulse" />

      <!-- Outer luminous energy orbital trails (counter-rotating) -->
      <g class="chakra-energy-orbit-outer">
        <circle
          cx="${cx}"
          cy="${cy}"
          r="182"
          stroke="#38BDF8"
          stroke-width="1.4"
          stroke-opacity="0.55"
          stroke-dasharray="48 18 12 22"
          stroke-linecap="round"
        />
        <circle
          cx="${cx}"
          cy="${cy}"
          r="172"
          stroke="#60A5FA"
          stroke-width="1"
          stroke-opacity="0.4"
          stroke-dasharray="16 28"
        />
      </g>

      <!-- Main rotating 24-spoke Ashoka Chakra wheel -->
      <g class="chakra-wheel-group" filter="url(#${idPrefix}-glow)">
        <!-- Outer metallic rim -->
        <circle cx="${cx}" cy="${cy}" r="158" stroke="url(#${idPrefix}-rim-grad)" stroke-width="14" />
        <circle cx="${cx}" cy="${cy}" r="165" stroke="#BAE6FD" stroke-width="1.4" stroke-opacity="0.7" />
        <circle cx="${cx}" cy="${cy}" r="149" stroke="#1D4ED8" stroke-width="2" />

        <!-- 24 scalloped inner beads -->
        <g class="chakra-beads-group">${beadDots}</g>

        <!-- 24 mathematically exact spokes -->
        <g class="chakra-spokes-group" data-spoke-count="${ASHOKA_CHAKRA_SPOKE_COUNT}">
          ${spokePaths}
        </g>

        <!-- Sculpted central hub -->
        <circle cx="${cx}" cy="${cy}" r="28" fill="url(#${idPrefix}-hub-grad)" stroke="#BAE6FD" stroke-width="2" />
        <circle cx="${cx}" cy="${cy}" r="15" fill="#0A1B4D" stroke="#60A5FA" stroke-width="1.6" />
        <circle cx="${cx}" cy="${cy}" r="6" fill="#E0F2FE" />
      </g>
    </svg>
  `;
}
