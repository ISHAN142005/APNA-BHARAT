import type { SceneId, TimelineSnapshot } from '../core/types';

interface SceneCodeScript {
  sceneId: SceneId;
  filename: string;
  language: string;
  lines: readonly string[];
}

const SCENE_CODE_SCRIPTS: readonly SceneCodeScript[] = [
  {
    sceneId: 'boot',
    filename: 'kernel.ts',
    language: 'TypeScript',
    lines: [
      '// APNA BHARAT // Scene 01: System Boot',
      "import { createKernel, ParticleField } from '@bharat/core';",
      '',
      'const system = createKernel({',
      "  identity: 'APNA_BHARAT',",
      '  coords: [28.6139, 77.2090], // New Delhi',
      '  imageAssets: 0,             // 100% Pure Code',
      '});',
      '',
      "await system.boot('INITIALIZING APNA BHARAT...');",
      "await system.boot('LOADING NATIONAL IDENTITY...');",
      "await system.boot('ESTABLISHING CONNECTION...');",
      "await system.grant('ACCESS GRANTED.');",
      '',
      'export const field = new ParticleField(14500);',
    ],
  },
  {
    sceneId: 'tricolor',
    filename: 'tricolor.glsl',
    language: 'GLSL Shader',
    lines: [
      '// Scene 02: The Tricolor Awakens (WebGL2)',
      'uniform float uTime;',
      'uniform float uWaveStrength;',
      '',
      'const vec3 SAFFRON = vec3(1.00, 0.58, 0.14);',
      'const vec3 WHITE   = vec3(0.97, 0.98, 1.00);',
      'const vec3 GREEN   = vec3(0.08, 0.62, 0.16);',
      '',
      'void main() {',
      '  float wave = sin(pos.x * 0.48 - uTime * 2.35);',
      '  float fold = cos(pos.x * 0.25 - uTime * 1.40) * 0.45;',
      '  pos.z += (wave + fold) * 0.82 * uWaveStrength;',
      '',
      '  vColor = blendTricolor(pos.y, SAFFRON, WHITE, GREEN);',
      '  gl_PointSize = clamp(aSize * (38.0 / depth), 1.2, 34.0);',
      '}',
    ],
  },
  {
    sceneId: 'india',
    filename: 'IndiaMap.ts',
    language: 'TypeScript + SVG',
    lines: [
      '// Scene 03: Holographic India Vector Map',
      "import { INDIA_MAINLAND, INDIA_HUBS } from './indiaGeometry';",
      '',
      'export function renderIndiaHologram() {',
      '  const border = catmullRomSpline(INDIA_MAINLAND, 0.22);',
      '  const links = connectDigitalHubs([',
      "    'NEW DELHI', 'MUMBAI', 'BENGALURU',",
      "    'HYDERABAD', 'KOLKATA', 'SRINAGAR', 'GUWAHATI',",
      '  ]);',
      '',
      '  return composeHologramSVG({',
      "    stroke: tricolorGlow(border, '#FF9933', '#38BDF8', '#22C55E'),",
      '    scanBeam: verticalRadarSweep(3.8),',
      '    packets: animateFiberLinks(links),',
      "    motto: 'ONE NATION. ONE SPIRIT. INFINITE POSSIBILITIES.',",
      '  });',
      '}',
    ],
  },
  {
    sceneId: 'chakra',
    filename: 'AshokaChakra.ts',
    language: 'TypeScript + Math',
    lines: [
      '// Scene 04: Mathematically Exact 24-Spoke Chakra',
      'export const SPOKE_COUNT = 24;',
      '',
      'export function computeAshokaChakra(cx = 200, cy = 200) {',
      '  return Array.from({ length: SPOKE_COUNT }, (_, i) => {',
      '    const angle = (i * 2 * Math.PI) / SPOKE_COUNT; // 15°',
      '    const beadAngle = ((i + 0.5) * 2 * Math.PI) / 24;',
      '',
      '    return {',
      '      spoke: buildLotusSpoke(cx, cy, angle, 26, 148),',
      '      bead: polarCoord(cx, cy, 145.5, beadAngle),',
      "      aura: '#2563EB',",
      '    };',
      '  });',
      '}',
    ],
  },
  {
    sceneId: 'leadership',
    filename: 'ModiPortrait.ts',
    language: 'TypeScript + SVG',
    lines: [
      '// Scene 05: Procedural Chiaroscuro Vector Portrait',
      'export function createModiPortraitSVG() {',
      '  const beardStrokes = Array.from({ length: 28 }, (_, i) =>',
      "    quadraticEngraving(i / 27, { stroke: '#F8FAFC' })",
      '  );',
      '',
      '  return composeEditorialSVG([',
      "    studioRimHalo({ key: '#FF9933', gold: '#FBBF24' }),",
      "    sculptChiaroscuroFace({ warm: '#E2A880', shadow: '#3E2318' }),",
      '    sculptSilverHairAndBeard(beardStrokes),',
      '    renderSpectacles({ specularGlint: true }),',
      "    saffronNehruJacket({ buttons: 3, collar: 'bandhgala' }),",
      "    headline('NARENDRA MODI', 'Prime Minister of India'),",
      '  ]);',
      '}',
    ],
  },
  {
    sceneId: 'bjp',
    filename: 'BjpLotus.ts',
    language: 'TypeScript + SVG',
    lines: [
      '// Scene 06: Symmetrical BJP Lotus Emblem',
      'export function createBjpLotusSVG() {',
      '  const mandala = buildMandalaTicks(200, 200, 166, 176, 32);',
      '  const petals = [',
      "    crownPetal('M 200 72 C 234 128 242 204 200 278 Z'),",
      "    mirrorPair('inner',  { delay: 0.22, fill: '#FF6B00' }),",
      "    mirrorPair('middle', { delay: 0.36, fill: '#FF7A00' }),",
      "    mirrorPair('outer',  { delay: 0.50, fill: '#EA580C' }),",
      "    emeraldLeaves({ fill: '#138808', stroke: '#FFFFFF' }),",
      '  ];',
      '',
      '  return bloomVectorSymbol({',
      '    mandala, petals,',
      "    title: 'BHARATIYA JANATA PARTY',",
      '  });',
      '}',
    ],
  },
  {
    sceneId: 'finale',
    filename: 'GrandFinale.ts',
    language: 'TypeScript + WebGL',
    lines: [
      '// Scene 07: Grand Finale — Apna Bharat. Apni Pehchaan.',
      'export function composeGrandFinale(camera: Camera) {',
      "  camera.pullback({ z: 21.5, ease: 'cubicOut' });",
      '',
      '  return renderTableau({',
      '    particles: tricolorCosmicRibbons(14500),',
      '    national: [renderIndiaHologram(), computeAshokaChakra()],',
      '    leadership: createModiPortraitSVG(),',
      '    partyEmblem: distinctCard(createBjpLotusSVG()),',
      "    statement: 'APNA BHARAT. APNI PEHCHAAN.',",
      "    proof: 'ZERO IMAGES • 100% CODE-GENERATED',",
      '  });',
      '}',
    ],
  },
];

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const TOKEN_REGEX =
  /(\/\/.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:import|from|export|const|let|return|await|function|new|void|uniform|float|vec2|vec3|vec4)\b|\b(?:Array|Math|ParticleField|Camera|PerspectiveCamera)\b|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*(?=\s*\())/g;

function highlightCodeLine(text: string): string {
  if (!text) return '';
  let result = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const safe = escapeHtml(token);
    if (token.startsWith('//')) {
      result += `<span class="tok-comment">${safe}</span>`;
    } else if (token.startsWith("'") || token.startsWith('"')) {
      result += `<span class="tok-string">${safe}</span>`;
    } else if (/^\d/.test(token)) {
      result += `<span class="tok-number">${safe}</span>`;
    } else if (
      /^(import|from|export|const|let|return|await|function|new|void|uniform|float|vec2|vec3|vec4)$/.test(
        token
      )
    ) {
      result += `<span class="tok-keyword">${safe}</span>`;
    } else if (/^(Array|Math|ParticleField|Camera|PerspectiveCamera)$/.test(token)) {
      result += `<span class="tok-type">${safe}</span>`;
    } else {
      result += `<span class="tok-fn">${safe}</span>`;
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    result += escapeHtml(text.slice(lastIndex));
  }

  return result;
}

export class LiveCodePanel {
  private readonly host: HTMLElement;
  private readonly tabLabelEl: HTMLElement;
  private readonly langLabelEl: HTMLElement;
  private readonly bodyEl: HTMLElement;
  private readonly lineCountEl: HTMLElement;

  private lastSceneIndex = -1;
  private lastTypedChars = -1;

  constructor(host: HTMLElement) {
    this.host = host;
    this.host.innerHTML = `
      <div class="code-ide-window">
        <div class="code-ide-titlebar">
          <div class="code-ide-dots" aria-hidden="true">
            <span class="ide-dot-saffron"></span>
            <span class="ide-dot-white"></span>
            <span class="ide-dot-green"></span>
          </div>
          <div class="code-ide-tab">
            <span class="code-tab-dot" aria-hidden="true"></span>
            <span data-code-filename>kernel.ts</span>
          </div>
          <span class="code-ide-badge">LIVE CODE</span>
        </div>

        <div class="code-ide-breadcrumb">
          <span>APNA-BHARAT</span>
          <span class="crumb-sep">/</span>
          <span>src</span>
          <span class="crumb-sep">/</span>
          <span class="crumb-active" data-code-crumb>kernel.ts</span>
        </div>

        <div class="code-ide-body" data-code-body aria-live="off"></div>

        <div class="code-ide-statusbar">
          <span class="status-branch">
            <span class="status-live-dot" aria-hidden="true"></span>
            main • 0 images
          </span>
          <span data-code-lines>Ln 1</span>
          <span data-code-lang>TypeScript</span>
        </div>
      </div>
    `;

    this.tabLabelEl = this.host.querySelector<HTMLElement>('[data-code-filename]')!;
    this.langLabelEl = this.host.querySelector<HTMLElement>('[data-code-lang]')!;
    this.bodyEl = this.host.querySelector<HTMLElement>('[data-code-body]')!;
    this.lineCountEl = this.host.querySelector<HTMLElement>('[data-code-lines]')!;
  }

  public update(snap: TimelineSnapshot, enabled: boolean): void {
    if (!enabled) return;

    const script = SCENE_CODE_SCRIPTS[snap.sceneIndex] ?? SCENE_CODE_SCRIPTS[0];
    const fullText = script.lines.join('\n');
    // Finish typing smoothly by 76% of each scene so viewers read the finished code cleanly
    const typingProgress = Math.min(1, snap.sceneProgress / 0.76);
    const visibleChars = Math.floor(typingProgress * fullText.length);

    if (snap.sceneIndex === this.lastSceneIndex && visibleChars === this.lastTypedChars) {
      return;
    }

    if (snap.sceneIndex !== this.lastSceneIndex) {
      this.lastSceneIndex = snap.sceneIndex;
      this.tabLabelEl.textContent = script.filename;
      this.langLabelEl.textContent = script.language;
      const crumb = this.host.querySelector<HTMLElement>('[data-code-crumb]');
      if (crumb) crumb.textContent = script.filename;
    }

    this.lastTypedChars = visibleChars;

    const sliced = fullText.slice(0, visibleChars);
    const visibleLines = sliced.split('\n');
    const activeLineIdx = Math.max(0, visibleLines.length - 1);
    const totalLines = script.lines.length;

    let html = '';
    for (let i = 0; i < totalLines; i++) {
      const isRevealed = i < visibleLines.length;
      const isActive = i === activeLineIdx;
      const rawLine = isRevealed ? visibleLines[i] : '';
      const highlighted = isRevealed ? highlightCodeLine(rawLine) : '';
      const caret = isActive ? '<span class="code-caret" aria-hidden="true"></span>' : '';

      html += `
        <div class="code-line ${isActive ? 'is-active-line' : ''} ${!isRevealed ? 'is-pending-line' : ''}">
          <span class="code-ln">${String(i + 1).padStart(2, ' ')}</span>
          <span class="code-content">${highlighted}${caret}</span>
        </div>
      `;
    }

    this.bodyEl.innerHTML = html;
    this.lineCountEl.textContent = `Ln ${activeLineIdx + 1}, Col ${(visibleLines[activeLineIdx]?.length ?? 0) + 1}`;
  }
}
