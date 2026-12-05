export interface Point2D {
  x: number;
  y: number;
}

export interface IndiaCityNode {
  id: string;
  name: string;
  x: number;
  y: number;
  hub?: boolean;
}

export const INDIA_VIEWBOX = {
  width: 500,
  height: 550,
} as const;

/**
 * Code-generated geographical vector polygon for mainland India
 * in a 500x550 coordinate space (clockwise from northern Ladakh apex).
 */
export const INDIA_MAINLAND_POINTS: readonly Point2D[] = [
  // Jammu, Kashmir & Ladakh Crown
  { x: 176, y: 18 },
  { x: 194, y: 23 },
  { x: 212, y: 33 },
  { x: 226, y: 45 },
  { x: 236, y: 61 },
  { x: 229, y: 76 },
  { x: 237, y: 90 },
  { x: 222, y: 103 },
  // Himachal & Uttarakhand
  { x: 214, y: 118 },
  { x: 226, y: 132 },
  { x: 240, y: 145 },
  { x: 249, y: 160 },
  // Gangetic Plains northern border
  { x: 270, y: 174 },
  { x: 294, y: 184 },
  { x: 317, y: 190 },
  { x: 340, y: 192 },
  // Sikkim
  { x: 349, y: 180 },
  { x: 356, y: 172 },
  { x: 364, y: 181 },
  { x: 363, y: 196 },
  // North Bengal / Assam Dooars
  { x: 378, y: 198 },
  { x: 394, y: 193 },
  // Arunachal Pradesh & Seven Sisters
  { x: 410, y: 177 },
  { x: 431, y: 165 },
  { x: 454, y: 164 },
  { x: 469, y: 176 },
  { x: 463, y: 194 },
  { x: 449, y: 207 },
  { x: 444, y: 225 },
  { x: 435, y: 242 },
  { x: 426, y: 260 },
  { x: 418, y: 267 },
  { x: 411, y: 251 },
  { x: 405, y: 237 },
  { x: 396, y: 247 },
  { x: 388, y: 238 },
  { x: 392, y: 221 },
  { x: 375, y: 224 },
  { x: 363, y: 218 },
  // West Bengal & Sundarbans
  { x: 356, y: 233 },
  { x: 358, y: 253 },
  { x: 346, y: 267 },
  // Odisha & Andhra East Coast
  { x: 329, y: 275 },
  { x: 314, y: 292 },
  { x: 299, y: 310 },
  { x: 281, y: 328 },
  { x: 262, y: 345 },
  { x: 244, y: 361 },
  { x: 232, y: 378 },
  { x: 228, y: 401 },
  { x: 226, y: 423 },
  // Tamil Nadu Coast down to Kanyakumari
  { x: 221, y: 446 },
  { x: 211, y: 468 },
  { x: 198, y: 490 },
  { x: 184, y: 507 },
  { x: 172, y: 521 },
  // Kerala & Karnataka West Coast
  { x: 161, y: 506 },
  { x: 151, y: 484 },
  { x: 142, y: 458 },
  { x: 133, y: 430 },
  { x: 125, y: 402 },
  { x: 118, y: 373 },
  { x: 113, y: 344 },
  // Maharashtra Konkan Coast
  { x: 109, y: 317 },
  { x: 107, y: 293 },
  // Gujarat: Gulf of Khambhat, Kathiawar & Kutch
  { x: 111, y: 275 },
  { x: 103, y: 262 },
  { x: 91, y: 275 },
  { x: 73, y: 277 },
  { x: 59, y: 265 },
  { x: 56, y: 248 },
  { x: 73, y: 241 },
  { x: 61, y: 233 },
  { x: 45, y: 227 },
  { x: 45, y: 214 },
  { x: 61, y: 205 },
  { x: 79, y: 206 },
  // Rajasthan & Punjab Western Frontier
  { x: 84, y: 191 },
  { x: 78, y: 173 },
  { x: 87, y: 156 },
  { x: 103, y: 142 },
  { x: 119, y: 128 },
  { x: 133, y: 111 },
  { x: 141, y: 95 },
  { x: 149, y: 81 },
  // Western Kashmir & Northern Arc
  { x: 141, y: 65 },
  { x: 137, y: 50 },
  { x: 148, y: 35 },
  { x: 162, y: 23 },
];

export const ANDAMAN_NICOBAR_ISLANDS: readonly Point2D[][] = [
  [
    { x: 389, y: 392 },
    { x: 395, y: 398 },
    { x: 393, y: 416 },
    { x: 387, y: 412 },
  ],
  [
    { x: 390, y: 424 },
    { x: 396, y: 430 },
    { x: 393, y: 446 },
    { x: 388, y: 442 },
  ],
  [
    { x: 395, y: 462 },
    { x: 400, y: 468 },
    { x: 398, y: 478 },
    { x: 393, y: 474 },
  ],
  [
    { x: 399, y: 486 },
    { x: 405, y: 494 },
    { x: 402, y: 505 },
    { x: 396, y: 499 },
  ],
];

export const LAKSHADWEEP_ISLANDS: readonly Point2D[] = [
  { x: 105, y: 454 },
  { x: 112, y: 464 },
  { x: 103, y: 472 },
  { x: 110, y: 482 },
  { x: 106, y: 492 },
];

export const INDIA_CITIES: readonly IndiaCityNode[] = [
  { id: 'srinagar', name: 'SRINAGAR', x: 166, y: 60 },
  { id: 'delhi', name: 'NEW DELHI', x: 186, y: 166, hub: true },
  { id: 'jaipur', name: 'JAIPUR', x: 158, y: 196 },
  { id: 'ahmedabad', name: 'AHMEDABAD', x: 106, y: 238 },
  { id: 'varanasi', name: 'VARANASI', x: 272, y: 204 },
  { id: 'guwahati', name: 'GUWAHATI', x: 404, y: 206 },
  { id: 'kolkata', name: 'KOLKATA', x: 341, y: 250, hub: true },
  { id: 'mumbai', name: 'MUMBAI', x: 116, y: 312, hub: true },
  { id: 'hyderabad', name: 'HYDERABAD', x: 202, y: 348, hub: true },
  { id: 'bengaluru', name: 'BENGALURU', x: 175, y: 422, hub: true },
  { id: 'chennai', name: 'CHENNAI', x: 219, y: 422 },
  { id: 'kochi', name: 'KOCHI', x: 156, y: 482 },
];

export const INDIA_NETWORK_LINKS: readonly [string, string][] = [
  ['srinagar', 'delhi'],
  ['delhi', 'jaipur'],
  ['delhi', 'varanasi'],
  ['delhi', 'mumbai'],
  ['delhi', 'hyderabad'],
  ['jaipur', 'ahmedabad'],
  ['ahmedabad', 'mumbai'],
  ['varanasi', 'kolkata'],
  ['varanasi', 'guwahati'],
  ['kolkata', 'guwahati'],
  ['kolkata', 'hyderabad'],
  ['mumbai', 'hyderabad'],
  ['mumbai', 'bengaluru'],
  ['hyderabad', 'bengaluru'],
  ['hyderabad', 'chennai'],
  ['bengaluru', 'chennai'],
  ['bengaluru', 'kochi'],
  ['chennai', 'kochi'],
];

/**
 * Generates a smooth closed SVG path using Catmull-Rom to cubic Bezier conversion.
 */
export function buildSmoothClosedPath(points: readonly Point2D[], tension = 0.25): string {
  const n = points.length;
  if (n < 3) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];

    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return `${d} Z`;
}

/**
 * Ray-casting point-in-polygon check for procedural sampling inside India's borders.
 */
export function isPointInPolygon(x: number, y: number, poly: readonly Point2D[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;

    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}
