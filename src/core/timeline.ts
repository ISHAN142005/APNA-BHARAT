import { SCENES, TOTAL_DURATION, type SceneId, type TimelineSnapshot, type ViewportMode } from './types';

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

export function easeInOutQuart(t: number): number {
  const u = clamp(t, 0, 1);
  return u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2;
}

export interface SceneChangeCallback {
  (prevScene: SceneId | null, nextScene: SceneId, sceneIndex: number): void;
}

export class TimelineController {
  private time = 0;
  private isPlaying = true;
  private isFinished = false;
  private reducedMotion = false;
  private mode: ViewportMode = 'desktop';
  private cleanRecordMode = false;
  private lastSceneId: SceneId | null = null;
  private sceneChangeListeners = new Set<SceneChangeCallback>();

  constructor(initialReducedMotion = false, initialMode: ViewportMode = 'desktop') {
    this.reducedMotion = initialReducedMotion;
    this.mode = initialMode;
  }

  public onSceneChange(cb: SceneChangeCallback): () => void {
    this.sceneChangeListeners.add(cb);
    return () => this.sceneChangeListeners.delete(cb);
  }

  public advance(deltaSeconds: number): TimelineSnapshot {
    const safeDelta = Math.min(Math.max(deltaSeconds, 0), 0.1);
    if (this.isPlaying && !this.isFinished) {
      this.time += safeDelta;
      if (this.time >= TOTAL_DURATION) {
        this.time = TOTAL_DURATION;
        this.isFinished = true;
      }
    }

    const snap = this.getSnapshot();
    if (snap.sceneId !== this.lastSceneId) {
      const prev = this.lastSceneId;
      this.lastSceneId = snap.sceneId;
      for (const listener of this.sceneChangeListeners) {
        listener(prev, snap.sceneId, snap.sceneIndex);
      }
    }
    return snap;
  }

  public getSnapshot(): TimelineSnapshot {
    const clampedTime = clamp(this.time, 0, TOTAL_DURATION);
    let sceneIndex = SCENES.length - 1;
    for (let i = 0; i < SCENES.length; i++) {
      if (clampedTime < SCENES[i].end || i === SCENES.length - 1) {
        sceneIndex = i;
        break;
      }
    }

    const scene = SCENES[sceneIndex];
    const sceneProgress = clamp((clampedTime - scene.start) / scene.duration, 0, 1);
    const nextSceneIndex = Math.min(sceneIndex + 1, SCENES.length - 1);

    // Smooth cross-morph blend during the final 1.2s of each scene
    const transitionWindow = 1.2;
    const timeUntilEnd = scene.end - clampedTime;
    const transitionBlend =
      sceneIndex < SCENES.length - 1
        ? smoothstep(transitionWindow, 0, timeUntilEnd)
        : 0;

    return {
      time: clampedTime,
      duration: TOTAL_DURATION,
      progress: clampedTime / TOTAL_DURATION,
      sceneIndex,
      sceneId: scene.id,
      sceneProgress,
      nextSceneIndex,
      transitionBlend,
      isPlaying: this.isPlaying,
      isFinished: this.isFinished,
      reducedMotion: this.reducedMotion,
      mode: this.mode,
      cleanRecordMode: this.cleanRecordMode,
    };
  }

  public play(): void {
    if (this.isFinished) {
      this.time = 0;
      this.isFinished = false;
    }
    this.isPlaying = true;
  }

  public pause(): void {
    this.isPlaying = false;
  }

  public togglePlay(): boolean {
    if (this.isPlaying && !this.isFinished) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public replay(): void {
    this.time = 0;
    this.isFinished = false;
    this.isPlaying = true;
    this.lastSceneId = null;
  }

  public seek(seconds: number): void {
    this.time = clamp(seconds, 0, TOTAL_DURATION);
    this.isFinished = this.time >= TOTAL_DURATION;
    this.lastSceneId = null;
  }

  public jumpToScene(index: number): void {
    const safeIndex = clamp(index, 0, SCENES.length - 1);
    const offset = safeIndex === 0 ? 0.0 : 0.65;
    this.time = SCENES[safeIndex].start + offset;
    this.isFinished = false;
    this.isPlaying = true;
    this.lastSceneId = null;
  }

  public setMode(mode: ViewportMode): void {
    this.mode = mode;
  }

  public getMode(): ViewportMode {
    return this.mode;
  }

  public setReducedMotion(enabled: boolean): void {
    this.reducedMotion = enabled;
  }

  public getReducedMotion(): boolean {
    return this.reducedMotion;
  }

  public setCleanRecordMode(enabled: boolean): void {
    this.cleanRecordMode = enabled;
  }

  public getCleanRecordMode(): boolean {
    return this.cleanRecordMode;
  }
}
