/**
 * Original code-generated SVG vector symbol of the BJP Lotus.
 * Constructed with mathematically symmetrical Bezier lotus petals,
 * saffron/white/green identity gradients, and rotating geometric mandala rings.
 */

function buildMandalaTicks(cx: number, cy: number, r1: number, r2: number, count: number): string {
  const lines: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * r1;
    const y1 = cy + Math.sin(a) * r1;
    const x2 = cx + Math.cos(a) * r2;
    const y2 = cy + Math.sin(a) * r2;
    const isMajor = i % 4 === 0;
    lines.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#FF9933' : '#22C55E'}" stroke-opacity="${isMajor ? '0.58' : '0.32'}" stroke-width="${isMajor ? '1.5' : '0.9'}" />`
    );
  }
  return lines.join('');
}

export function createBjpLotusSVG(idPrefix = 'bjp'): string {
  const ticks = buildMandalaTicks(200, 200, 166, 176, 32);

  return `
    <svg
      class="artwork-svg bjp-lotus-svg"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Code-generated vector lotus symbol representing the Bharatiya Janata Party"
    >
      <defs>
        <radialGradient id="${idPrefix}-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FF7A00" stop-opacity="0.48" />
          <stop offset="56%" stop-color="#FF5500" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#138808" stop-opacity="0" />
        </radialGradient>

        <!-- Dimensional Saffron Petal Gradients -->
        <linearGradient id="${idPrefix}-saffron-center" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFB347" />
          <stop offset="45%" stop-color="#FF7A00" />
          <stop offset="100%" stop-color="#D9480F" />
        </linearGradient>

        <linearGradient id="${idPrefix}-saffron-side" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="#FFA94D" />
          <stop offset="52%" stop-color="#FF6B00" />
          <stop offset="100%" stop-color="#C2410C" />
        </linearGradient>

        <linearGradient id="${idPrefix}-saffron-outer" x1="0%" y1="20%" x2="100%" y2="85%">
          <stop offset="0%" stop-color="#FF922B" />
          <stop offset="60%" stop-color="#EA580C" />
          <stop offset="100%" stop-color="#9A3412" />
        </linearGradient>

        <!-- Authentic Emerald Green Base & Leaf Gradients -->
        <linearGradient id="${idPrefix}-green-base" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#22C55E" />
          <stop offset="52%" stop-color="#138808" />
          <stop offset="100%" stop-color="#0F5C08" />
        </linearGradient>

        <filter id="${idPrefix}-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Warm radial illumination -->
      <circle cx="200" cy="204" r="192" fill="url(#${idPrefix}-aura)" />

      <!-- Rotating Geometric Sacred Mandala Rings -->
      <g class="lotus-mandala-outer">
        <circle cx="200" cy="200" r="180" stroke="#FF9933" stroke-opacity="0.32" stroke-width="1.2" stroke-dasharray="22 14" />
        ${ticks}
      </g>
      <g class="lotus-mandala-inner">
        <polygon
          points="200,36 316,84 364,200 316,316 200,364 84,316 36,200 84,84"
          stroke="#FF9933"
          stroke-opacity="0.28"
          stroke-width="1.1"
          fill="none"
        />
        <polygon
          points="200,48 308,92 352,200 308,308 200,352 92,308 48,200 92,92"
          transform="rotate(22.5 200 200)"
          stroke="#22C55E"
          stroke-opacity="0.26"
          stroke-width="1"
          fill="none"
        />
      </g>

      <!-- Main Symmetrical BJP Lotus Emblem -->
      <g class="lotus-emblem-group" filter="url(#${idPrefix}-glow)">
        <!-- Green Stem & Symmetrical Cradling Leaves at Base -->
        <g class="lotus-base-leaves">
          <!-- Central Stem -->
          <path
            d="M 193 294 L 207 294 L 209 340 C 204 344, 196 344, 191 340 Z"
            fill="url(#${idPrefix}-green-base)"
            stroke="#FFFFFF"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <!-- Left Emerald Leaf -->
          <path
            d="M 194 316 C 162 320, 126 312, 102 292 C 126 286, 160 288, 194 298 Z"
            fill="url(#${idPrefix}-green-base)"
            stroke="#FFFFFF"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <!-- Right Emerald Leaf -->
          <path
            d="M 206 316 C 238 320, 274 312, 298 292 C 274 286, 240 288, 206 298 Z"
            fill="url(#${idPrefix}-green-base)"
            stroke="#FFFFFF"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
          <!-- Green Calyx Pedestal -->
          <path
            d="M 142 280 C 166 300, 234 300, 258 280 C 238 288, 162 288, 142 280 Z"
            fill="url(#${idPrefix}-green-base)"
            stroke="#FFFFFF"
            stroke-width="2.4"
            stroke-linejoin="round"
          />
        </g>

        <!-- Layer 1: Wide Outer Blooming Petals (Left & Right) -->
        <path
          class="lotus-petal petal-outer-l"
          d="M 192 276 C 142 282, 86 266, 62 224 C 102 214, 148 228, 186 258 Z"
          fill="url(#${idPrefix}-saffron-outer)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          class="lotus-petal petal-outer-r"
          d="M 208 276 C 258 282, 314 266, 338 224 C 298 214, 252 228, 214 258 Z"
          fill="url(#${idPrefix}-saffron-outer)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />

        <!-- Layer 2: Middle Sweeping Petals (Left & Right) -->
        <path
          class="lotus-petal petal-mid-l"
          d="M 194 272 C 144 266, 98 228, 86 164 C 128 172, 164 204, 192 252 Z"
          fill="url(#${idPrefix}-saffron-side)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          class="lotus-petal petal-mid-r"
          d="M 206 272 C 256 266, 302 228, 314 164 C 272 172, 236 204, 208 252 Z"
          fill="url(#${idPrefix}-saffron-side)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />

        <!-- Layer 3: Inner Upright Flanking Petals (Left & Right) -->
        <path
          class="lotus-petal petal-inner-l"
          d="M 198 272 C 158 248, 134 190, 140 116 C 172 142, 192 186, 199 250 Z"
          fill="url(#${idPrefix}-saffron-side)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          class="lotus-petal petal-inner-r"
          d="M 202 272 C 242 248, 266 190, 260 116 C 228 142, 208 186, 201 250 Z"
          fill="url(#${idPrefix}-saffron-side)"
          stroke="#FFFFFF"
          stroke-width="3"
          stroke-linejoin="round"
        />

        <!-- Layer 4: Crown Central Pointed Lotus Petal -->
        <path
          class="lotus-petal petal-center"
          d="M 200 72 C 234 128, 242 204, 200 278 C 158 204, 166 128, 200 72 Z"
          fill="url(#${idPrefix}-saffron-center)"
          stroke="#FFFFFF"
          stroke-width="3.2"
          stroke-linejoin="round"
        />
        <!-- Subtle central luminous vein -->
        <path
          d="M 200 94 L 200 264"
          stroke="#FFF7ED"
          stroke-opacity="0.58"
          stroke-width="1.6"
          stroke-linecap="round"
        />

        <!-- Front Foreground Cupped Base Petals for Dimensional Depth -->
        <path
          class="lotus-petal petal-front-l"
          d="M 198 278 C 166 286, 132 278, 114 252 C 144 250, 174 258, 198 278 Z"
          fill="url(#${idPrefix}-saffron-center)"
          stroke="#FFFFFF"
          stroke-width="2.6"
          stroke-linejoin="round"
        />
        <path
          class="lotus-petal petal-front-r"
          d="M 202 278 C 234 286, 268 278, 286 252 C 256 250, 226 258, 202 278 Z"
          fill="url(#${idPrefix}-saffron-center)"
          stroke="#FFFFFF"
          stroke-width="2.6"
          stroke-linejoin="round"
        />
      </g>
    </svg>
  `;
}
