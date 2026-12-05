import * as THREE from 'three';
import { generateAllFormations, type ParticleFormation } from './ParticleFormations';
import { PARTICLE_FRAGMENT_SHADER, PARTICLE_VERTEX_SHADER } from './shaders';

export class ParticleSystem {
  public readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  public readonly count: number;

  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly formations: ParticleFormation[];

  private activeFromIndex = -1;
  private activeToIndex = -1;

  constructor(count: number) {
    this.count = count;
    this.formations = generateAllFormations(count);
    this.geometry = new THREE.BufferGeometry();

    const initial = this.formations[0];
    const next = this.formations[1];

    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Pseudo-random deterministic distribution
      const s1 = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
      const s2 = Math.abs(Math.sin(i * 93.9898 + 67.345) * 24634.6345) % 1;
      sizes[i] = 0.65 + Math.pow(s1, 2.2) * 2.15;
      seeds[i] = s2;
    }

    this.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(initial.positions), 3));
    this.geometry.setAttribute('aTargetPos', new THREE.BufferAttribute(new Float32Array(next.positions), 3));
    this.geometry.setAttribute('aColorA', new THREE.BufferAttribute(new Float32Array(initial.colors), 3));
    this.geometry.setAttribute('aColorB', new THREE.BufferAttribute(new Float32Array(next.colors), 3));
    this.geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    this.activeFromIndex = 0;
    this.activeToIndex = 1;

    this.material = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uWaveStrength: { value: 0 },
        uChakraSpin: { value: 0 },
        uPulseStrength: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uReducedMotion: { value: 0 },
        uPointScale: { value: 1.0 },
      },
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
  }

  public bindFormationPair(fromIndex: number, toIndex: number): void {
    const safeFrom = Math.max(0, Math.min(fromIndex, this.formations.length - 1));
    const safeTo = Math.max(0, Math.min(toIndex, this.formations.length - 1));

    if (safeFrom === this.activeFromIndex && safeTo === this.activeToIndex) {
      return;
    }

    const fromF = this.formations[safeFrom];
    const toF = this.formations[safeTo];

    const posAttr = this.geometry.getAttribute('position') as THREE.BufferAttribute;
    const targetAttr = this.geometry.getAttribute('aTargetPos') as THREE.BufferAttribute;
    const colAAttr = this.geometry.getAttribute('aColorA') as THREE.BufferAttribute;
    const colBAttr = this.geometry.getAttribute('aColorB') as THREE.BufferAttribute;

    (posAttr.array as Float32Array).set(fromF.positions);
    (targetAttr.array as Float32Array).set(toF.positions);
    (colAAttr.array as Float32Array).set(fromF.colors);
    (colBAttr.array as Float32Array).set(toF.colors);

    posAttr.needsUpdate = true;
    targetAttr.needsUpdate = true;
    colAAttr.needsUpdate = true;
    colBAttr.needsUpdate = true;

    this.activeFromIndex = safeFrom;
    this.activeToIndex = safeTo;
  }

  public updateUniforms(params: {
    elapsed: number;
    morph: number;
    waveStrength: number;
    chakraSpin: number;
    pulseStrength: number;
    reducedMotion: boolean;
    pointScale: number;
  }): void {
    const u = this.material.uniforms;
    u.uTime.value = params.elapsed;
    u.uMorph.value = params.morph;
    u.uWaveStrength.value = params.waveStrength;
    u.uChakraSpin.value = params.chakraSpin;
    u.uPulseStrength.value = params.pulseStrength;
    u.uReducedMotion.value = params.reducedMotion ? 1.0 : 0.0;
    u.uPointScale.value = params.pointScale;
  }

  public setPixelRatio(ratio: number): void {
    this.material.uniforms.uPixelRatio.value = Math.min(ratio, 2);
  }

  public dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
