import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ASHOKA_CHAKRA_SPOKE_COUNT,
  computeAshokaChakraGeometry,
  createAshokaChakraSVG,
} from '../artwork/AshokaChakra';
import { createBjpLotusSVG } from '../artwork/BjpLotus';
import {
  INDIA_CITIES,
  INDIA_MAINLAND_POINTS,
  buildSmoothClosedPath,
  isPointInPolygon,
} from '../artwork/indiaGeometry';
import { createIndiaMapSVG } from '../artwork/IndiaMap';
import { createModiPortraitSVG } from '../artwork/ModiPortrait';
import { TimelineController } from '../core/timeline';
import { SCENES, TOTAL_DURATION } from '../core/types';
import { generateAllFormations } from '../webgl/ParticleFormations';

const ROOT_DIR = resolve(__dirname, '../..');

function walkFiles(dir: string, ignoreDirs = new Set(['node_modules', '.git', 'dist'])): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (ignoreDirs.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...walkFiles(full, ignoreDirs));
    } else {
      results.push(full);
    }
  }
  return results;
}

describe('APNA BHARAT — Mathematical & Code-Generated Integrity', () => {
  it('constructs an exact 24-spoke Ashoka Chakra spaced at 15-degree intervals', () => {
    const spokes = computeAshokaChakraGeometry();
    expect(ASHOKA_CHAKRA_SPOKE_COUNT).toBe(24);
    expect(spokes).toHaveLength(24);

    spokes.forEach((spoke, idx) => {
      expect(spoke.index).toBe(idx);
      expect(spoke.angleDeg).toBeCloseTo(idx * 15, 6);
      expect(spoke.pathD).toContain('M ');
      expect(spoke.pathD).toContain('Z');
    });

    const svg = createAshokaChakraSVG('test');
    const spokeMatches = svg.match(/data-spoke-index="/g) ?? [];
    expect(spokeMatches).toHaveLength(24);
  });

  it('places all Indian digital hub cities strictly inside the India mainland vector polygon', () => {
    expect(INDIA_MAINLAND_POINTS.length).toBeGreaterThan(70);
    const path = buildSmoothClosedPath(INDIA_MAINLAND_POINTS);
    expect(path.startsWith('M ')).toBe(true);
    expect(path.endsWith('Z')).toBe(true);

    for (const city of INDIA_CITIES) {
      expect(
        isPointInPolygon(city.x, city.y, INDIA_MAINLAND_POINTS),
        `Expected ${city.name} (${city.x}, ${city.y}) to lie inside mainland India polygon`
      ).toBe(true);
    }

    const svg = createIndiaMapSVG('test');
    expect(svg).toContain('NEW DELHI');
    expect(svg).toContain('BENGALURU');
  });

  it('generates original procedural SVG artwork for Narendra Modi and BJP Lotus with zero embedded images', () => {
    const modiSvg = createModiPortraitSVG('test');
    const bjpSvg = createBjpLotusSVG('test');

    expect(modiSvg).toContain('<svg');
    expect(modiSvg).toContain('portrait-spectacles');
    expect(modiSvg).not.toMatch(/<image\b|<img\b/i);

    expect(bjpSvg).toContain('<svg');
    expect(bjpSvg).toContain('petal-center');
    expect(bjpSvg).not.toMatch(/<image\b|<img\b/i);
  });

  it('generates finite 3D particle coordinates and valid RGB colors for all 7 scenes', () => {
    const count = 1200;
    const formations = generateAllFormations(count);
    expect(formations).toHaveLength(7);

    formations.forEach((f, sceneIdx) => {
      expect(f.positions.length).toBe(count * 3);
      expect(f.colors.length).toBe(count * 3);
      for (let i = 0; i < count * 3; i++) {
        expect(Number.isFinite(f.positions[i]), `Scene ${sceneIdx} pos[${i}]`).toBe(true);
        expect(Number.isFinite(f.colors[i]), `Scene ${sceneIdx} col[${i}]`).toBe(true);
        expect(f.colors[i]).toBeGreaterThanOrEqual(0);
        expect(f.colors[i]).toBeLessThanOrEqual(1);
      }
    });
  });

  it('choreographs 7 contiguous scenes cleanly with play, pause, jump, and replay controls', () => {
    expect(SCENES).toHaveLength(7);
    for (let i = 1; i < SCENES.length; i++) {
      expect(SCENES[i].start).toBeCloseTo(SCENES[i - 1].end, 5);
    }

    const timeline = new TimelineController(false, 'desktop');
    expect(timeline.getSnapshot().sceneId).toBe('boot');

    timeline.jumpToScene(3);
    expect(timeline.getSnapshot().sceneId).toBe('chakra');

    timeline.pause();
    const pausedT = timeline.getSnapshot().time;
    timeline.advance(0.05);
    expect(timeline.getSnapshot().time).toBe(pausedT);

    timeline.seek(TOTAL_DURATION + 5);
    expect(timeline.getSnapshot().sceneId).toBe('finale');
    expect(timeline.getSnapshot().isFinished).toBe(true);

    timeline.replay();
    expect(timeline.getSnapshot().sceneId).toBe('boot');
    expect(timeline.getSnapshot().time).toBe(0);
    expect(timeline.getSnapshot().isPlaying).toBe(true);
  });

  it('enforces the absolute zero-image-assets rule across the entire repository', () => {
    const files = walkFiles(ROOT_DIR);
    const forbiddenExt = /\.(png|jpe?g|webp|gif|bmp|avif|ico|tiff?)$/i;

    for (const file of files) {
      expect(forbiddenExt.test(file), `Forbidden image asset found: ${file}`).toBe(false);
    }

    const sourceFiles = files.filter((f) => /\.(ts|html|css)$/i.test(f) && !f.endsWith('.test.ts'));
    for (const file of sourceFiles) {
      const content = readFileSync(file, 'utf8');
      expect(content, `Unexpected <img> tag in ${file}`).not.toMatch(/<img\b/i);
      expect(content, `Unexpected raster image reference in ${file}`).not.toMatch(
        /\.(png|jpe?g|webp|gif)\b/i
      );
    }
  });
});
