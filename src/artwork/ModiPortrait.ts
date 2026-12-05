/**
 * Original stylized vector illustration of Prime Minister Narendra Modi.
 * Constructed 100% programmatically via layered SVG paths, sculptural shading planes,
 * mathematical engraving beard/hair contour strokes, and chiaroscuro rim lighting.
 * Zero photographs or image assets used.
 */

function generateFineBeardAndHairStrokes(): string {
  const strokes: string[] = [];

  // Procedural fine silver-white engraving lines following the sculpted beard contour
  const beardArcs = 28;
  for (let i = 0; i < beardArcs; i++) {
    const t = i / (beardArcs - 1); // 0 left cheek -> 1 right cheek
    const u = t * 2 - 1; // -1..1
    const startX = 200 + u * 66;
    const startY = 236 + (1 - u * u) * 28;
    const endX = 200 + u * 48;
    const endY = 308 + (1 - u * u) * 32;
    const ctrlX = (startX + endX) * 0.5 + u * 5;
    const ctrlY = (startY + endY) * 0.5 + 8;
    const opacity = (0.22 + (1 - Math.abs(u)) * 0.28).toFixed(2);
    const strokeW = (0.9 + (i % 3) * 0.35).toFixed(2);
    strokes.push(
      `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}" stroke="#F8FAFC" stroke-opacity="${opacity}" stroke-width="${strokeW}" stroke-linecap="round" />`
    );
  }

  // Procedural neatly swept silver hair strands along the crown
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const x1 = 132 + t * 54;
    const y1 = 114 - Math.sin(t * Math.PI) * 26;
    const cx = 192 + t * 28;
    const cy = 74 + t * 14;
    const x2 = 248 + t * 24;
    const y2 = 96 + t * 34;
    const op = (0.2 + (1 - Math.abs(t - 0.45)) * 0.32).toFixed(2);
    strokes.push(
      `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#FFFFFF" stroke-opacity="${op}" stroke-width="1.15" stroke-linecap="round" />`
    );
  }

  return strokes.join('');
}

export function createModiPortraitSVG(idPrefix = 'modi'): string {
  const fineStrokes = generateFineBeardAndHairStrokes();

  return `
    <svg
      class="artwork-svg modi-portrait-svg"
      viewBox="0 0 400 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Original stylized code-generated vector portrait illustration of Prime Minister Narendra Modi"
    >
      <defs>
        <!-- Cinematic editorial halo backdrop -->
        <radialGradient id="${idPrefix}-studio-halo" cx="54%" cy="38%" r="54%">
          <stop offset="0%" stop-color="#FF9933" stop-opacity="0.46" />
          <stop offset="48%" stop-color="#D97706" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#050814" stop-opacity="0" />
        </radialGradient>

        <!-- Sculptural skin shading with warm saffron key light on right & cool ambient shadow on left -->
        <linearGradient id="${idPrefix}-skin-base" x1="16%" y1="22%" x2="88%" y2="75%">
          <stop offset="0%" stop-color="#7B4E37" />
          <stop offset="34%" stop-color="#B97B56" />
          <stop offset="68%" stop-color="#E2A880" />
          <stop offset="100%" stop-color="#F6C99E" />
        </linearGradient>

        <linearGradient id="${idPrefix}-skin-shadow" x1="0%" y1="20%" x2="100%" y2="80%">
          <stop offset="0%" stop-color="#3E2318" stop-opacity="0.82" />
          <stop offset="55%" stop-color="#7A4932" stop-opacity="0.38" />
          <stop offset="100%" stop-color="#B87650" stop-opacity="0" />
        </linearGradient>

        <!-- Silver-white sculpted hair & iconic full beard -->
        <linearGradient id="${idPrefix}-hair-silver" x1="12%" y1="10%" x2="90%" y2="85%">
          <stop offset="0%" stop-color="#94A3B8" />
          <stop offset="36%" stop-color="#CBD5E1" />
          <stop offset="72%" stop-color="#F1F5F9" />
          <stop offset="100%" stop-color="#FFFBEB" />
        </linearGradient>

        <linearGradient id="${idPrefix}-beard-silver" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#CBD5E1" />
          <stop offset="40%" stop-color="#F1F5F9" />
          <stop offset="78%" stop-color="#E2E8F0" />
          <stop offset="100%" stop-color="#94A3B8" />
        </linearGradient>

        <linearGradient id="${idPrefix}-beard-depth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#475569" stop-opacity="0.65" />
          <stop offset="55%" stop-color="#94A3B8" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.1" />
        </linearGradient>

        <!-- Signature Saffron Nehru Jacket / Bandhgala Vest -->
        <linearGradient id="${idPrefix}-jacket-saffron" x1="10%" y1="0%" x2="92%" y2="100%">
          <stop offset="0%" stop-color="#9A3412" />
          <stop offset="38%" stop-color="#EA580C" />
          <stop offset="76%" stop-color="#FF8C1A" />
          <stop offset="100%" stop-color="#FDBA74" />
        </linearGradient>

        <!-- Crisp white kurta collar & sleeves -->
        <linearGradient id="${idPrefix}-kurta-white" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#CBD5E1" />
          <stop offset="52%" stop-color="#F8FAFC" />
          <stop offset="100%" stop-color="#FFF7ED" />
        </linearGradient>

        <!-- Spectacle lens subtle reflection -->
        <linearGradient id="${idPrefix}-lens-glint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34" />
          <stop offset="45%" stop-color="#38BDF8" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#FDE68A" stop-opacity="0.2" />
        </linearGradient>

        <!-- Golden rim highlight gradient -->
        <linearGradient id="${idPrefix}-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.65" />
          <stop offset="48%" stop-color="#FBBF24" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#FF7A00" stop-opacity="0.95" />
        </linearGradient>

        <!-- Portrait vignette bottom fade mask -->
        <linearGradient id="${idPrefix}-bottom-fade" x1="0%" y1="74%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
          <stop offset="82%" stop-color="#FFFFFF" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
        </linearGradient>
        <mask id="${idPrefix}-portrait-mask">
          <rect x="0" y="0" width="400" height="470" fill="url(#${idPrefix}-bottom-fade)" />
        </mask>

        <filter id="${idPrefix}-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Architectural editorial halo & geometric framing arcs -->
      <circle cx="204" cy="195" r="186" fill="url(#${idPrefix}-studio-halo)" />
      <g class="portrait-geo-frame" opacity="0.55">
        <circle cx="200" cy="202" r="168" stroke="url(#${idPrefix}-gold-rim)" stroke-width="1" stroke-dasharray="120 26 24 22" />
        <circle cx="200" cy="202" r="152" stroke="#F59E0B" stroke-opacity="0.26" stroke-width="0.8" stroke-dasharray="4 10" />
        <path d="M 52 382 L 76 382 M 324 382 L 348 382" stroke="#F59E0B" stroke-opacity="0.6" stroke-width="1.2" />
      </g>

      <!-- Main sculpted vector portrait group -->
      <g class="portrait-figure" mask="url(#${idPrefix}-portrait-mask)">
        <!-- Shoulders & Crisp White Kurta Base -->
        <path
          d="M 54 468 C 60 404, 88 364, 146 346 L 254 346 C 312 364, 340 404, 346 468 Z"
          fill="url(#${idPrefix}-kurta-white)"
        />

        <!-- Structured Saffron Nehru Jacket / Modi Waistcoat -->
        <path
          d="M 86 468 C 92 406, 114 364, 152 344 L 170 356 L 200 374 L 230 356 L 248 344 C 286 364, 308 406, 314 468 Z"
          fill="url(#${idPrefix}-jacket-saffron)"
        />
        <!-- Left shadow lapel depth on jacket -->
        <path
          d="M 86 468 C 92 406, 114 364, 152 344 L 182 368 L 194 468 Z"
          fill="#431407"
          fill-opacity="0.32"
        />
        <!-- High Mandarin Collar (Bandhgala) -->
        <path
          d="M 152 330 C 166 352, 184 364, 200 366 C 216 364, 234 352, 248 330 L 254 350 C 236 370, 218 380, 200 382 C 182 380, 164 370, 146 350 Z"
          fill="#F8FAFC"
        />
        <path
          d="M 150 344 C 168 364, 185 373, 200 375 C 215 373, 232 364, 250 344 L 252 358 C 234 378, 216 388, 200 389 C 184 388, 166 378, 148 358 Z"
          fill="#EA580C"
        />
        <!-- Jacket center placket seam & minimalist buttons -->
        <line x1="200" y1="382" x2="200" y2="465" stroke="#7C2D12" stroke-opacity="0.55" stroke-width="1.6" />
        <circle cx="200" cy="404" r="3.2" fill="#FED7AA" stroke="#7C2D12" stroke-width="1" />
        <circle cx="200" cy="430" r="3.2" fill="#FED7AA" stroke="#7C2D12" stroke-width="1" />
        <circle cx="200" cy="456" r="3.2" fill="#FED7AA" stroke="#7C2D12" stroke-width="1" />
        <!-- Crisp pocket square accent on chest -->
        <path d="M 244 416 L 266 408 L 272 418 L 246 422 Z" fill="#FFF7ED" fill-opacity="0.92" />
        <line x1="242" y1="421" x2="275" y2="418" stroke="#9A3412" stroke-width="1.5" />

        <!-- Neck & Collar Shadow -->
        <path
          d="M 164 306 L 160 344 C 178 362, 222 362, 240 344 L 236 306 Z"
          fill="url(#${idPrefix}-skin-base)"
        />
        <path
          d="M 164 310 C 178 334, 218 334, 236 310 L 236 332 C 216 346, 182 346, 164 332 Z"
          fill="#3E2318"
          fill-opacity="0.45"
        />

        <!-- Ears in dignified proportion -->
        <path
          d="M 124 196 C 114 198, 112 224, 121 242 C 125 248, 132 248, 135 242 L 134 200 Z"
          fill="#8C593F"
        />
        <path
          d="M 276 196 C 286 198, 288 224, 279 242 C 275 248, 268 248, 265 242 L 266 200 Z"
          fill="#E7B189"
        />

        <!-- Base Head Sculpted Silhouette -->
        <path
          d="M 130 162 C 128 112, 158 84, 200 84 C 242 84, 272 112, 270 162 C 271 214, 266 258, 248 292 C 234 318, 218 334, 200 335 C 182 334, 166 318, 152 292 C 134 258, 129 214, 130 162 Z"
          fill="url(#${idPrefix}-skin-base)"
        />

        <!-- Chiaroscuro Left-Side Editorial Shadow Plane -->
        <path
          d="M 130 162 C 128 112, 158 84, 200 84 L 194 128 C 174 148, 168 188, 174 230 L 188 286 L 200 335 C 182 334, 166 318, 152 292 C 134 258, 129 214, 130 162 Z"
          fill="url(#${idPrefix}-skin-shadow)"
        />

        <!-- Forehead subtle sculptural light highlight & serene brow lines -->
        <path
          d="M 168 134 C 186 124, 224 124, 248 142 C 254 156, 250 172, 236 176 C 216 168, 186 168, 166 174 Z"
          fill="#FDE6C4"
          fill-opacity="0.28"
        />
        <path d="M 166 149 Q 200 144 234 149" stroke="#7A4932" stroke-opacity="0.28" stroke-width="1.3" stroke-linecap="round" />
        <path d="M 174 160 Q 200 156 226 160" stroke="#7A4932" stroke-opacity="0.22" stroke-width="1.1" stroke-linecap="round" />

        <!-- Neatly Swept Iconic Silver-White Hair -->
        <path
          d="M 126 188 C 120 156, 122 114, 148 90 C 170 70, 208 66, 240 78 C 266 88, 278 118, 276 154 C 276 170, 273 184, 270 194 C 266 172, 264 146, 254 132 C 242 114, 218 108, 194 112 C 166 116, 144 128, 136 152 C 133 164, 131 178, 126 188 Z"
          fill="url(#${idPrefix}-hair-silver)"
        />
        <!-- Hair temple shadow & crisp side-part volume -->
        <path
          d="M 126 188 C 122 158, 126 122, 148 96 C 160 84, 174 78, 186 76 C 162 94, 148 116, 142 140 C 136 158, 132 174, 126 188 Z"
          fill="#475569"
          fill-opacity="0.44"
        />

        <!-- Dignified Silver-Grey Eyebrows -->
        <path
          d="M 150 183 C 162 175, 179 175, 191 182 C 180 183, 164 184, 151 188 Z"
          fill="#CBD5E1"
        />
        <path
          d="M 250 183 C 238 175, 221 175, 209 182 C 220 183, 236 184, 249 188 Z"
          fill="#E2E8F0"
        />

        <!-- Calm, Resolute Eyes -->
        <g class="portrait-eyes">
          <!-- Left Eye -->
          <path d="M 157 199 Q 172 190 187 199 Q 172 206 157 199 Z" fill="#F8FAFC" />
          <circle cx="172" cy="199" r="5.2" fill="#1E1B18" />
          <circle cx="174" cy="197.2" r="1.6" fill="#FFFFFF" />
          <path d="M 155 198 Q 172 188 189 198" stroke="#3E2318" stroke-width="2.1" stroke-linecap="round" />

          <!-- Right Eye -->
          <path d="M 213 199 Q 228 190 243 199 Q 228 206 213 199 Z" fill="#F8FAFC" />
          <circle cx="228" cy="199" r="5.2" fill="#1E1B18" />
          <circle cx="230" cy="197.2" r="1.6" fill="#FFFFFF" />
          <path d="M 211 198 Q 228 188 245 198" stroke="#3E2318" stroke-width="2.1" stroke-linecap="round" />
        </g>

        <!-- Sculpted Nose Bridge & Warm Lit Tip -->
        <path
          d="M 197 194 L 193 232 C 193 239, 199 242, 204 241 C 210 240, 213 235, 211 229 L 206 194 Z"
          fill="#EBB88F"
          fill-opacity="0.55"
        />
        <path
          d="M 196 196 L 191 232 C 190 237, 193 241, 198 242"
          stroke="#6A3E2A"
          stroke-opacity="0.65"
          stroke-width="1.8"
          stroke-linecap="round"
        />
        <path
          d="M 191 236 C 196 243, 206 243, 212 236"
          stroke="#5C3422"
          stroke-opacity="0.58"
          stroke-width="1.8"
          stroke-linecap="round"
        />

        <!-- Iconic Full, Neatly Trimmed Silver-White Beard -->
        <path
          d="M 130 218 C 134 226, 146 236, 162 246 C 176 254, 188 258, 200 258 C 212 258, 224 254, 238 246 C 254 236, 266 226, 270 218 C 272 254, 264 294, 244 322 C 230 340, 216 350, 200 351 C 184 350, 170 340, 156 322 C 136 294, 128 254, 130 218 Z"
          fill="url(#${idPrefix}-beard-silver)"
        />
        <!-- Sculptural left-side beard depth shading -->
        <path
          d="M 130 218 C 134 228, 148 240, 166 250 L 186 300 L 200 351 C 184 350, 170 340, 156 322 C 136 294, 128 254, 130 218 Z"
          fill="url(#${idPrefix}-beard-depth)"
        />

        <!-- Upper Cheek Warm Highlight -->
        <path
          d="M 222 218 C 236 216, 250 220, 256 230 C 246 240, 232 242, 220 236 Z"
          fill="#FDE6C4"
          fill-opacity="0.32"
        />

        <!-- Composed Gentle Dignified Smile -->
        <path
          d="M 178 272 C 190 278, 210 278, 222 272 C 214 282, 186 282, 178 272 Z"
          fill="#8C5340"
          fill-opacity="0.72"
        />
        <path
          d="M 176 271 Q 200 280 224 271"
          stroke="#4A271C"
          stroke-opacity="0.78"
          stroke-width="1.9"
          stroke-linecap="round"
        />

        <!-- Signature Silver-White Neatly Trimmed Mustache -->
        <path
          d="M 164 268 C 172 253, 188 249, 200 253 C 212 249, 228 253, 236 268 C 224 265, 212 264, 200 266 C 188 264, 176 265, 164 268 Z"
          fill="#F8FAFC"
        />
        <path
          d="M 166 267 C 176 259, 188 257, 200 259 C 212 257, 224 259, 234 267"
          stroke="#94A3B8"
          stroke-opacity="0.55"
          stroke-width="1.2"
          stroke-linecap="round"
        />

        <!-- Procedural fine silver engraving strokes for beard & hair texture -->
        <g class="portrait-fine-strokes">${fineStrokes}</g>

        <!-- Iconic Thin-Rimmed Rectangular Spectacles with Specular Sheen -->
        <g class="portrait-spectacles">
          <!-- Left Lens -->
          <rect
            x="146"
            y="186"
            width="46"
            height="27"
            rx="7"
            fill="url(#${idPrefix}-lens-glint)"
            stroke="#E2E8F0"
            stroke-width="2"
          />
          <!-- Right Lens -->
          <rect
            x="208"
            y="186"
            width="46"
            height="27"
            rx="7"
            fill="url(#${idPrefix}-lens-glint)"
            stroke="#FFF7ED"
            stroke-width="2"
          />
          <!-- Nose Bridge & Temples -->
          <path d="M 192 197 Q 200 193 208 197" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" />
          <line x1="130" y1="196" x2="146" y2="196" stroke="#CBD5E1" stroke-width="2" />
          <line x1="254" y1="196" x2="270" y2="196" stroke="#FEF3C7" stroke-width="2" />
          <!-- Subtle diagonal glass reflection -->
          <line x1="154" y1="208" x2="168" y2="191" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.6" stroke-linecap="round" />
          <line x1="218" y1="208" x2="232" y2="191" stroke="#FFFFFF" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round" />
        </g>

        <!-- Luminous Warm Saffron Rim-Light Contour (Draws on dynamically!) -->
        <path
          class="portrait-rim-trace"
          d="M 200 72 C 244 72, 276 106, 276 154 C 276 184, 274 226, 266 262 C 258 302, 236 336, 200 351"
          stroke="url(#${idPrefix}-gold-rim)"
          stroke-width="2.4"
          stroke-linecap="round"
          filter="url(#${idPrefix}-soft-glow)"
        />
        <path
          class="portrait-rim-trace-left"
          d="M 200 72 C 156 72, 124 106, 124 154 C 124 184, 126 226, 134 262 C 142 302, 164 336, 200 351"
          stroke="#38BDF8"
          stroke-opacity="0.52"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <path
          class="portrait-rim-trace-shoulders"
          d="M 86 456 C 94 404, 114 364, 152 344 M 248 344 C 286 364, 306 404, 314 456"
          stroke="#FBBF24"
          stroke-opacity="0.7"
          stroke-width="1.8"
          stroke-linecap="round"
          filter="url(#${idPrefix}-soft-glow)"
        />
      </g>
    </svg>
  `;
}
