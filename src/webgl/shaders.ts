export const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uWaveStrength;
  uniform float uChakraSpin;
  uniform float uPulseStrength;
  uniform float uPixelRatio;
  uniform float uReducedMotion;
  uniform float uPointScale;

  attribute vec3 aTargetPos;
  attribute vec3 aColorA;
  attribute vec3 aColorB;
  attribute float aSize;
  attribute float aSeed;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  // Smooth trigonometric swirl for organic 3D morph transitions
  vec3 curlOffset(vec3 p, float t, float seed) {
    float s = seed * 6.2831853;
    return vec3(
      sin(p.y * 0.42 + t * 1.4 + s) * cos(p.z * 0.35 + t * 0.9),
      cos(p.x * 0.38 - t * 1.1 + s) * sin(p.z * 0.4 + t * 1.2),
      sin(p.x * 0.32 + p.y * 0.32 + t * 1.3 + s)
    );
  }

  void main() {
    float motionMul = mix(1.0, 0.22, uReducedMotion);

    // Individual staggered easing so particles flow like liquid light
    float stagger = (aSeed - 0.5) * 0.28;
    float localMorph = clamp((uMorph * 1.28) - 0.14 + stagger, 0.0, 1.0);
    float smoothM = localMorph * localMorph * (3.0 - 2.0 * localMorph);

    vec3 pos = mix(position, aTargetPos, smoothM);

    // Spiraling turbulence peak midway through morphing
    float midPeak = sin(smoothM * 3.14159265);
    vec3 swirl = curlOffset(pos, uTime * 0.85, aSeed) * midPeak * 2.4 * motionMul;
    pos += swirl;

    // Gentle living ambient drift
    float driftAmp = 0.08 * motionMul;
    pos.x += sin(uTime * 0.9 + aSeed * 19.0) * driftAmp;
    pos.y += cos(uTime * 0.75 + aSeed * 23.0) * driftAmp;
    pos.z += sin(uTime * 0.65 + aSeed * 31.0) * driftAmp;

    // Silk tricolor wave displacement (Scene 02 & Finale accent)
    if (uWaveStrength > 0.001) {
      float wave1 = sin(pos.x * 0.48 - uTime * 2.35 * motionMul + pos.y * 0.16);
      float wave2 = cos(pos.x * 0.25 - uTime * 1.4 * motionMul) * 0.45;
      float clothZ = (wave1 + wave2) * 0.82 * uWaveStrength;
      pos.z += clothZ;
      pos.y += sin(pos.x * 0.35 - uTime * 2.1 * motionMul) * 0.18 * uWaveStrength;
    }

    // Controlled 3D Chakra spin around its lifted center (Scene 04)
    if (uChakraSpin > 0.001) {
      float angle = uTime * 0.38 * motionMul * uChakraSpin;
      float c = cos(angle);
      float s = sin(angle);
      vec2 center = vec2(0.0, 0.45);
      vec2 rel = pos.xy - center;
      pos.xy = mat2(c, -s, s, c) * rel + center;
    }

    // Radial energy bloom pulse (Scene 06)
    if (uPulseStrength > 0.001) {
      float dist = length(pos.xy);
      float ripple = sin(dist * 0.9 - uTime * 3.2 * motionMul) * 0.16 * uPulseStrength;
      vec2 dir = dist > 0.001 ? normalize(pos.xy) : vec2(0.0, 1.0);
      pos.xy += dir * ripple;
      pos.z += cos(dist * 0.7 - uTime * 2.4 * motionMul) * 0.22 * uPulseStrength;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(1.5, -mvPosition.z);
    float twinkle = 0.76 + 0.24 * sin(uTime * (2.2 + aSeed * 3.5) * motionMul + aSeed * 41.0);

    // Slight depth-of-field bokeh size expansion
    float pointSize = aSize * uPointScale * uPixelRatio * (38.0 / depth) * (0.9 + 0.2 * twinkle);
    gl_PointSize = clamp(pointSize, 1.2, 34.0);

    vColor = mix(aColorA, aColorB, smoothM);
    // Highlight silk wave crests subtly
    if (uWaveStrength > 0.001) {
      float crest = 0.5 + 0.5 * sin(pos.x * 0.48 - uTime * 2.35 * motionMul);
      vColor *= (0.88 + 0.28 * crest * uWaveStrength);
    }

    vSparkle = twinkle;
    vAlpha = clamp(1.18 - depth * 0.018, 0.22, 1.0);
  }
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float distSq = dot(uv, uv);
    if (distSq > 0.25) discard;

    // Hot luminous core + volumetric atmospheric halo (pure mathematical shader)
    float core = exp(-distSq * 36.0);
    float halo = exp(-distSq * 9.5) * 0.58;
    float intensity = (core + halo) * vSparkle;

    vec3 finalColor = vColor * (0.85 + core * 0.95) + vec3(core * 0.28);
    float alpha = clamp(intensity * vAlpha, 0.0, 1.0);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const NEBULA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

export const NEBULA_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uPrimaryGlow;
  uniform vec3 uSecondaryGlow;
  uniform vec3 uTertiaryGlow;
  uniform float uIntensity;
  uniform vec2 uResolution;
  uniform float uReducedMotion;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = uTime * mix(0.14, 0.02, uReducedMotion);
    float n1 = fbm(p * 1.9 + vec2(t, -t * 0.6));
    float n2 = fbm(p * 3.1 - vec2(t * 0.7, t * 0.4) + n1 * 0.65);

    // Radial glow pools for cinematic studio depth
    float centerGlow = exp(-dot(p, p) * 2.4);
    float upperGlow = exp(-dot(p - vec2(0.0, 0.28), p - vec2(0.0, 0.28)) * 3.1);
    float lowerGlow = exp(-dot(p - vec2(0.0, -0.32), p - vec2(0.0, -0.32)) * 3.1);

    vec3 baseBg = vec3(0.010, 0.015, 0.032);
    vec3 col = baseBg;
    col += uPrimaryGlow * upperGlow * (0.28 + 0.35 * n1) * uIntensity;
    col += uSecondaryGlow * centerGlow * (0.24 + 0.34 * n2) * uIntensity;
    col += uTertiaryGlow * lowerGlow * (0.26 + 0.32 * n1) * uIntensity;

    // Subtle deep-space vignette
    float vig = smoothstep(1.35, 0.18, length(p));
    col *= (0.52 + 0.48 * vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;
