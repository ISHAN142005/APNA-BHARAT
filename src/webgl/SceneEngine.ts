import * as THREE from 'three';
import { smoothstep } from '../core/timeline';
import type { TimelineSnapshot } from '../core/types';
import { ParticleSystem } from './ParticleSystem';
import { NEBULA_FRAGMENT_SHADER, NEBULA_VERTEX_SHADER } from './shaders';

interface SceneAtmosphere {
  primary: THREE.Color;
  secondary: THREE.Color;
  tertiary: THREE.Color;
  intensity: number;
  cameraPos: THREE.Vector3;
  cameraLook: THREE.Vector3;
}

const SCENE_ATMOSPHERES: SceneAtmosphere[] = [
  // 0: Boot
  {
    primary: new THREE.Color('#0ea5e9'),
    secondary: new THREE.Color('#082f49'),
    tertiary: new THREE.Color('#1e3a8a'),
    intensity: 0.42,
    cameraPos: new THREE.Vector3(0, 0.2, 20),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
  // 1: Tricolor Awakens
  {
    primary: new THREE.Color('#ff7b1c'),
    secondary: new THREE.Color('#1d4ed8'),
    tertiary: new THREE.Color('#138808'),
    intensity: 0.95,
    cameraPos: new THREE.Vector3(0, 0.3, 18.2),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
  // 2: India Reveal
  {
    primary: new THREE.Color('#ff9933'),
    secondary: new THREE.Color('#06b6d4'),
    tertiary: new THREE.Color('#10b981'),
    intensity: 0.85,
    cameraPos: new THREE.Vector3(0.2, -0.2, 16.5),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
  // 3: Ashoka Chakra
  {
    primary: new THREE.Color('#2563eb'),
    secondary: new THREE.Color('#38bdf8'),
    tertiary: new THREE.Color('#1e3a8a'),
    intensity: 1.05,
    cameraPos: new THREE.Vector3(0, 0, 15.8),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
  // 4: Leadership Reveal
  {
    primary: new THREE.Color('#f59e0b'),
    secondary: new THREE.Color('#b45309'),
    tertiary: new THREE.Color('#0f172a'),
    intensity: 0.88,
    cameraPos: new THREE.Vector3(0, 0.4, 17.5),
    cameraLook: new THREE.Vector3(0, 0.2, 0),
  },
  // 5: BJP Identity
  {
    primary: new THREE.Color('#ff6b00'),
    secondary: new THREE.Color('#ff9933'),
    tertiary: new THREE.Color('#15803d'),
    intensity: 1.0,
    cameraPos: new THREE.Vector3(0, -0.2, 17.2),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
  // 6: Grand Finale
  {
    primary: new THREE.Color('#ff8811'),
    secondary: new THREE.Color('#1d4ed8'),
    tertiary: new THREE.Color('#16a34a'),
    intensity: 1.05,
    cameraPos: new THREE.Vector3(0, 0, 21.5),
    cameraLook: new THREE.Vector3(0, 0, 0),
  },
];

export class SceneEngine {
  private renderer: THREE.WebGLRenderer | null = null;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly particles: ParticleSystem;

  private readonly nebulaMaterial: THREE.ShaderMaterial;
  private readonly orbitalGroup: THREE.Group;
  private readonly chakraRaysGroup: THREE.Group;
  private readonly orbitalMaterials: THREE.LineBasicMaterial[] = [];
  private readonly rayMaterials: THREE.MeshBasicMaterial[] = [];

  private readonly targetCamPos = new THREE.Vector3(0, 0, 20);
  private readonly currentCamPos = new THREE.Vector3(0, 0, 20);
  private readonly tmpColor1 = new THREE.Color();
  private readonly tmpColor2 = new THREE.Color();
  private readonly tmpColor3 = new THREE.Color();

  private pointerX = 0;
  private pointerY = 0;
  private width = 1280;
  private height = 720;
  private webglAvailable = true;

  constructor(canvas: HTMLCanvasElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 120);
    this.camera.position.copy(this.currentCamPos);

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      this.renderer.setClearColor(0x03050a, 1);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
    } catch {
      this.webglAvailable = false;
    }

    // 1. Procedural Fullscreen Nebula Backdrop
    const nebulaGeo = new THREE.PlaneGeometry(2, 2);
    this.nebulaMaterial = new THREE.ShaderMaterial({
      vertexShader: NEBULA_VERTEX_SHADER,
      fragmentShader: NEBULA_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPrimaryGlow: { value: new THREE.Color('#0ea5e9') },
        uSecondaryGlow: { value: new THREE.Color('#082f49') },
        uTertiaryGlow: { value: new THREE.Color('#1e3a8a') },
        uIntensity: { value: 0.45 },
        uResolution: { value: new THREE.Vector2(1280, 720) },
        uReducedMotion: { value: 0 },
      },
    });
    const nebulaMesh = new THREE.Mesh(nebulaGeo, this.nebulaMaterial);
    nebulaMesh.frustumCulled = false;
    nebulaMesh.renderOrder = -10;
    this.scene.add(nebulaMesh);

    // 2. GPU Particle Engine (adaptive count for smooth 60fps across desktop & mobile)
    const cores = navigator.hardwareConcurrency || 4;
    const particleCount = cores <= 4 ? 10500 : 14500;
    this.particles = new ParticleSystem(particleCount);
    this.scene.add(this.particles.points);

    // 3. Procedural 3D Orbital Hologram Rings
    this.orbitalGroup = this.buildOrbitalRings();
    this.scene.add(this.orbitalGroup);

    // 4. Procedural 24 Volumetric Ashoka Chakra Light Rays
    this.chakraRaysGroup = this.buildChakraVolumetricRays();
    this.scene.add(this.chakraRaysGroup);
  }

  private buildOrbitalRings(): THREE.Group {
    const group = new THREE.Group();
    const specs = [
      { radius: 7.4, color: 0x38bdf8, tiltX: 0.42, tiltY: 0.2 },
      { radius: 8.6, color: 0xff9933, tiltX: -0.58, tiltY: 0.36 },
      { radius: 9.8, color: 0x22c55e, tiltX: 0.26, tiltY: -0.48 },
    ];

    for (const spec of specs) {
      const segments = 128;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i < segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * spec.radius, Math.sin(a) * spec.radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      this.orbitalMaterials.push(mat);
      const loop = new THREE.LineLoop(geo, mat);
      loop.rotation.set(spec.tiltX, spec.tiltY, 0);
      group.add(loop);
    }

    group.position.z = -3.2;
    return group;
  }

  private buildChakraVolumetricRays(): THREE.Group {
    const group = new THREE.Group();
    const rayGeo = new THREE.PlaneGeometry(0.11, 8.8);
    rayGeo.translate(0, 4.9, 0);

    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0x2563eb,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      this.rayMaterials.push(mat);
      const mesh = new THREE.Mesh(rayGeo, mat);
      mesh.rotation.z = (i / 24) * Math.PI * 2;
      group.add(mesh);
    }

    group.position.z = -2.2;
    return group;
  }

  public setPointer(normX: number, normY: number): void {
    this.pointerX = normX;
    this.pointerY = normY;
  }

  public resize(width: number, height: number): void {
    this.width = Math.max(1, Math.floor(width));
    this.height = Math.max(1, Math.floor(height));
    const aspect = this.width / this.height;

    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (this.renderer) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.width, this.height, false);
    }

    this.particles.setPixelRatio(dpr);
    this.nebulaMaterial.uniforms.uResolution.value.set(this.width * dpr, this.height * dpr);
  }

  public render(snap: TimelineSnapshot, wallClockSeconds: number): void {
    if (!this.webglAvailable || !this.renderer) return;

    const motionMul = snap.reducedMotion ? 0.18 : 1.0;
    const aspect = this.width / Math.max(1, this.height);
    // Automatically frame 9:16 portrait reels cleanly without clipping horizontal formations
    const aspectDistanceMul = aspect < 1 ? Math.min(1.62, 1.08 / Math.max(0.52, aspect)) : 1.0;

    // 1. Bind & morph particle formations seamlessly
    this.particles.bindFormationPair(snap.sceneIndex, snap.nextSceneIndex);

    const isTricolor = snap.sceneIndex === 1;
    const isNextTricolor = snap.nextSceneIndex === 1;
    const waveStrength = isTricolor
      ? 1.0 - snap.transitionBlend * 0.65
      : isNextTricolor
        ? snap.transitionBlend * 0.9
        : snap.sceneIndex === 6
          ? 0.42
          : 0.0;

    const isChakra = snap.sceneIndex === 3;
    const isNextChakra = snap.nextSceneIndex === 3;
    const chakraSpin = isChakra
      ? 1.0 - snap.transitionBlend * 0.5
      : isNextChakra
        ? snap.transitionBlend
        : 0.0;

    const isBjp = snap.sceneIndex === 5;
    const pulseStrength = isBjp ? 1.0 - snap.transitionBlend * 0.5 : 0.0;

    const pointScale = aspect < 1 ? 0.88 : 1.04;
    this.particles.updateUniforms({
      elapsed: wallClockSeconds,
      morph: snap.transitionBlend,
      waveStrength,
      chakraSpin,
      pulseStrength,
      reducedMotion: snap.reducedMotion,
      pointScale,
    });

    // 2. Interpolate Nebula Atmosphere colors
    const atmA = SCENE_ATMOSPHERES[snap.sceneIndex];
    const atmB = SCENE_ATMOSPHERES[snap.nextSceneIndex];
    const blend = snap.transitionBlend;

    this.tmpColor1.copy(atmA.primary).lerp(atmB.primary, blend);
    this.tmpColor2.copy(atmA.secondary).lerp(atmB.secondary, blend);
    this.tmpColor3.copy(atmA.tertiary).lerp(atmB.tertiary, blend);

    const nu = this.nebulaMaterial.uniforms;
    nu.uTime.value = wallClockSeconds;
    nu.uPrimaryGlow.value.copy(this.tmpColor1);
    nu.uSecondaryGlow.value.copy(this.tmpColor2);
    nu.uTertiaryGlow.value.copy(this.tmpColor3);
    nu.uIntensity.value = THREE.MathUtils.lerp(atmA.intensity, atmB.intensity, blend);
    nu.uReducedMotion.value = snap.reducedMotion ? 1.0 : 0.0;

    // 3. Cinematic Camera Choreography per scene
    this.targetCamPos.copy(atmA.cameraPos).lerp(atmB.cameraPos, blend);
    this.targetCamPos.z *= aspectDistanceMul;

    const sp = snap.sceneProgress;
    if (snap.sceneIndex === 0) {
      // Slow tension push-in during boot
      this.targetCamPos.z -= sp * 2.2 * motionMul;
    } else if (snap.sceneIndex === 1) {
      // Sweeping orbital crane across the flowing Tricolor
      this.targetCamPos.x += Math.sin(sp * Math.PI) * 2.6 * motionMul;
      this.targetCamPos.y += Math.cos(sp * Math.PI) * 0.85 * motionMul;
    } else if (snap.sceneIndex === 2) {
      // Dramatic approach toward India hologram
      this.targetCamPos.z += (1 - smoothstep(0, 0.85, sp)) * 3.8 * motionMul;
      this.targetCamPos.x += Math.sin(wallClockSeconds * 0.35) * 0.9 * motionMul;
    } else if (snap.sceneIndex === 3) {
      // Subtle heroic push into Ashoka Chakra
      this.targetCamPos.z -= smoothstep(0, 1, sp) * 1.4 * motionMul;
    } else if (snap.sceneIndex === 4) {
      // Dignified steady editorial drift
      this.targetCamPos.x += Math.sin(wallClockSeconds * 0.28) * 0.55 * motionMul;
    } else if (snap.sceneIndex === 5) {
      // Dimensional slight arc around BJP lotus
      this.targetCamPos.y += Math.sin(sp * Math.PI) * 0.65 * motionMul;
    } else if (snap.sceneIndex === 6) {
      // Grand Finale majestic pullback
      const pullback = smoothstep(0, 0.85, sp);
      this.targetCamPos.z += (-3.5 + pullback * 4.5) * motionMul;
      this.targetCamPos.x += Math.sin(wallClockSeconds * 0.22) * 0.7 * motionMul;
      this.targetCamPos.y += Math.cos(wallClockSeconds * 0.18) * 0.4 * motionMul;
    }

    // Subtle pointer parallax on desktop when not in clean reel mode
    if (!snap.cleanRecordMode && !snap.reducedMotion) {
      this.targetCamPos.x += this.pointerX * 0.85;
      this.targetCamPos.y += -this.pointerY * 0.55;
    }

    this.currentCamPos.lerp(this.targetCamPos, 0.065);
    this.camera.position.copy(this.currentCamPos);
    this.camera.lookAt(0, 0, 0);

    // 4. Procedural Orbital Rings visibility & rotation
    const orbitalTargetOpacity =
      snap.sceneIndex === 2
        ? 0.24
        : snap.sceneIndex === 3
          ? 0.18
          : snap.sceneIndex === 5
            ? 0.22
            : snap.sceneIndex === 6
              ? 0.2
              : 0.04;

    this.orbitalGroup.children.forEach((child, i) => {
      child.rotation.z += (0.002 + i * 0.0012) * (i % 2 === 0 ? 1 : -1) * motionMul;
      child.rotation.y += 0.0008 * motionMul;
      const mat = this.orbitalMaterials[i];
      mat.opacity += (orbitalTargetOpacity - mat.opacity) * 0.08;
    });

    // 5. 24 Volumetric Chakra Rays (active in Scene 04, soft echo in Finale)
    const rayTargetOpacity =
      snap.sceneIndex === 3
        ? 0.14 * smoothstep(0, 0.25, sp) * (1 - blend)
        : snap.sceneIndex === 6
          ? 0.045
          : 0;
    this.chakraRaysGroup.rotation.z = -wallClockSeconds * 0.16 * motionMul;
    this.rayMaterials.forEach((mat, i) => {
      const shimmer = 0.75 + 0.25 * Math.sin(wallClockSeconds * 2.4 + i * 0.7);
      const target = rayTargetOpacity * shimmer;
      mat.opacity += (target - mat.opacity) * 0.1;
    });

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.particles.dispose();
    this.nebulaMaterial.dispose();
    this.orbitalMaterials.forEach((m) => m.dispose());
    this.rayMaterials.forEach((m) => m.dispose());
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }
}
