import {
  ANDAMAN_NICOBAR_ISLANDS,
  INDIA_CITIES,
  INDIA_MAINLAND_POINTS,
  INDIA_NETWORK_LINKS,
  INDIA_VIEWBOX,
  LAKSHADWEEP_ISLANDS,
  buildSmoothClosedPath,
} from './indiaGeometry';

export function createIndiaMapSVG(idPrefix = 'india'): string {
  const mainlandPath = buildSmoothClosedPath(INDIA_MAINLAND_POINTS, 0.22);

  const andamanPaths = ANDAMAN_NICOBAR_ISLANDS.map(
    (island) => `<path d="${buildSmoothClosedPath(island, 0.2)}" class="india-island-path" />`
  ).join('');

  const lakshadweepDots = LAKSHADWEEP_ISLANDS.map(
    (pt) => `<circle cx="${pt.x}" cy="${pt.y}" r="2.2" class="india-island-dot" />`
  ).join('');

  // Procedural lat/lon holographic grid inside clipped mainland
  const gridLines: string[] = [];
  for (let x = 50; x <= 470; x += 24) {
    gridLines.push(`<line x1="${x}" y1="12" x2="${x}" y2="532" class="india-grid-line" />`);
  }
  for (let y = 20; y <= 530; y += 24) {
    gridLines.push(`<line x1="36" y1="${y}" x2="480" y2="${y}" class="india-grid-line" />`);
  }

  // Curved fiber-optic network arcs between major cities + moving data pulse dots
  const cityById = new Map(INDIA_CITIES.map((c) => [c.id, c]));
  const linkElements = INDIA_NETWORK_LINKS.map(([fromId, toId], idx) => {
    const a = cityById.get(fromId);
    const b = cityById.get(toId);
    if (!a || !b) return '';
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Slight perpendicular arc curve for sleek global-network feel
    const cx = mx - dy * 0.14;
    const cy = my + dx * 0.14;
    const pathId = `${idPrefix}-link-${idx}`;
    const d = `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
    const dur = (2.1 + (idx % 5) * 0.45).toFixed(2);
    const delay = ((idx * 0.27) % 2.4).toFixed(2);

    return `
      <path id="${pathId}" d="${d}" class="india-network-arc" style="--arc-delay: ${(idx * 0.08).toFixed(2)}s" />
      <circle r="2.3" class="india-data-packet">
        <animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite" rotate="auto">
          <mpath href="#${pathId}" />
        </animateMotion>
      </circle>
    `;
  }).join('');

  // City telemetry beacons & clean labels for primary hubs
  const cityNodes = INDIA_CITIES.map((city, idx) => {
    const r = city.hub ? 4.2 : 2.7;
    const pulseR = city.hub ? 12 : 7;
    const labelOffset =
      city.id === 'mumbai' || city.id === 'ahmedabad' || city.id === 'kochi'
        ? { dx: -8, anchor: 'end' }
        : { dx: 8, anchor: 'start' };
    const label = city.hub
      ? `<text x="${city.x + labelOffset.dx}" y="${city.y + 3}" text-anchor="${labelOffset.anchor}" class="india-city-label">${city.name}</text>`
      : '';
    return `
      <g class="india-city-node" style="--node-delay: ${(0.25 + idx * 0.06).toFixed(2)}s">
        <circle cx="${city.x}" cy="${city.y}" r="${pulseR}" class="india-city-ring" />
        <circle cx="${city.x}" cy="${city.y}" r="${r}" class="india-city-core ${city.hub ? 'is-hub' : ''}" />
        ${label}
      </g>
    `;
  }).join('');

  return `
    <svg
      class="artwork-svg india-map-svg"
      viewBox="0 0 ${INDIA_VIEWBOX.width} ${INDIA_VIEWBOX.height}"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Holographic code-generated vector map of India with digital network connections"
    >
      <defs>
        <clipPath id="${idPrefix}-clip">
          <path d="${mainlandPath}" />
        </clipPath>

        <linearGradient id="${idPrefix}-tricolor-fill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF9933" stop-opacity="0.34" />
          <stop offset="38%" stop-color="#38BDF8" stop-opacity="0.18" />
          <stop offset="68%" stop-color="#0EA5E9" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#16A34A" stop-opacity="0.34" />
        </linearGradient>

        <linearGradient id="${idPrefix}-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FF9933" />
          <stop offset="48%" stop-color="#7DD3FC" />
          <stop offset="100%" stop-color="#22C55E" />
        </linearGradient>

        <linearGradient id="${idPrefix}-scan-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0" />
          <stop offset="50%" stop-color="#7DD3FC" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
        </linearGradient>

        <filter id="${idPrefix}-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Outer holographic telemetry reticle -->
      <g class="india-reticle" opacity="0.35">
        <circle cx="230" cy="272" r="236" stroke="#38BDF8" stroke-width="0.7" stroke-dasharray="4 8" />
        <circle cx="230" cy="272" r="204" stroke="#FF9933" stroke-width="0.6" stroke-dasharray="14 22" />
        <line x1="230" y1="10" x2="230" y2="34" stroke="#38BDF8" stroke-width="1" />
        <line x1="230" y1="510" x2="230" y2="536" stroke="#22C55E" stroke-width="1" />
      </g>

      <!-- Depth hologram shadow echo -->
      <path
        d="${mainlandPath}"
        transform="translate(6, 8)"
        fill="none"
        stroke="#0EA5E9"
        stroke-opacity="0.22"
        stroke-width="2"
      />

      <!-- Mainland translucent fill + clipped holographic grid & scan sweep -->
      <g clip-path="url(#${idPrefix}-clip)">
        <path d="${mainlandPath}" fill="url(#${idPrefix}-tricolor-fill)" />
        <g class="india-grid-layer">${gridLines.join('')}</g>
        <rect
          x="30"
          y="-80"
          width="460"
          height="90"
          fill="url(#${idPrefix}-scan-grad)"
          class="india-scan-beam"
        />
      </g>

      <!-- Soft neon bloom border + crisp primary border + animated light trail -->
      <path
        d="${mainlandPath}"
        stroke="url(#${idPrefix}-border-grad)"
        stroke-width="5"
        stroke-opacity="0.32"
        filter="url(#${idPrefix}-glow)"
      />
      <path
        d="${mainlandPath}"
        class="india-border-main"
        stroke="url(#${idPrefix}-border-grad)"
        stroke-width="2.2"
        stroke-linejoin="round"
        stroke-linecap="round"
        filter="url(#${idPrefix}-glow)"
      />
      <path
        d="${mainlandPath}"
        class="india-border-tracer"
        stroke="#FFFFFF"
        stroke-width="2.4"
        stroke-linecap="round"
        filter="url(#${idPrefix}-glow)"
      />

      <!-- Islands: Andaman & Nicobar + Lakshadweep -->
      <g class="india-islands" filter="url(#${idPrefix}-glow)">
        ${andamanPaths}
        ${lakshadweepDots}
      </g>

      <!-- Inter-city digital fiber network -->
      <g class="india-network-layer">
        ${linkElements}
      </g>

      <!-- Indian hub beacons -->
      <g class="india-cities-layer" filter="url(#${idPrefix}-glow)">
        ${cityNodes}
      </g>
    </svg>
  `;
}
