import './styles/main.css';
import './styles/scenes.css';

import { ProceduralAudioEngine } from './core/audioEngine';
import { TimelineController } from './core/timeline';
import { SCENES, type ViewportMode } from './core/types';
import { SceneOverlayManager } from './scenes/SceneOverlayManager';
import { ControlBar } from './ui/ControlBar';
import { LiveCodePanel } from './ui/LiveCodePanel';
import { SceneEngine } from './webgl/SceneEngine';

function detectInitialMode(): ViewportMode {
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'reel') return 'reel';
  if (params.get('mode') === 'desktop') return 'desktop';
  return window.innerHeight > window.innerWidth * 1.15 ? 'reel' : 'desktop';
}

function bootstrap(): void {
  const appRoot = document.getElementById('app');
  const stageFrame = document.getElementById('stage-frame');
  const codePanelHost = document.getElementById('code-panel-host');
  const canvas = document.getElementById('webgl-canvas') as HTMLCanvasElement | null;
  const sceneOverlayRoot = document.getElementById('scene-overlay');
  const flashLayer = document.getElementById('flash-layer');
  const hudRoot = document.getElementById('hud-root');

  if (!appRoot || !stageFrame || !codePanelHost || !canvas || !sceneOverlayRoot || !hudRoot) {
    throw new Error('APNA BHARAT failed to mount required DOM nodes.');
  }

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const initialMode = detectInitialMode();
  const params = new URLSearchParams(window.location.search);
  let codePanelEnabled = params.get('code') !== '0';

  const timeline = new TimelineController(prefersReduced, initialMode);
  const audio = new ProceduralAudioEngine();
  const engine = new SceneEngine(canvas);
  const overlay = new SceneOverlayManager(sceneOverlayRoot, flashLayer);
  const liveCodePanel = new LiveCodePanel(codePanelHost);

  appRoot.dataset.mode = initialMode;
  appRoot.dataset.reducedMotion = String(prefersReduced);
  appRoot.dataset.cleanRecord = 'false';
  appRoot.dataset.codePanel = String(codePanelEnabled);

  const syncStageDimensions = (): void => {
    const rect = stageFrame.getBoundingClientRect();
    engine.resize(rect.width, rect.height);
  };

  const applyMode = (mode: ViewportMode): void => {
    timeline.setMode(mode);
    appRoot.dataset.mode = mode;
    // Allow CSS transition to settle cleanly while updating renderer size
    requestAnimationFrame(syncStageDimensions);
    window.setTimeout(syncStageDimensions, 260);
    window.setTimeout(syncStageDimensions, 500);
  };

  const setCleanRecord = (enabled: boolean): void => {
    timeline.setCleanRecordMode(enabled);
    appRoot.dataset.cleanRecord = String(enabled);
    requestAnimationFrame(syncStageDimensions);
    window.setTimeout(syncStageDimensions, 320);
  };

  const toggleCodePanel = (): boolean => {
    codePanelEnabled = !codePanelEnabled;
    appRoot.dataset.codePanel = String(codePanelEnabled);
    controlBar.setCodePanelActive(codePanelEnabled);
    requestAnimationFrame(syncStageDimensions);
    window.setTimeout(syncStageDimensions, 260);
    window.setTimeout(syncStageDimensions, 480);
    return codePanelEnabled;
  };

  overlay.setOnKeystroke(() => {
    audio.playTerminalTick();
  });

  timeline.onSceneChange((prevScene, nextScene, sceneIndex) => {
    const sceneDef = SCENES[sceneIndex];
    if (prevScene !== null) {
      overlay.triggerSceneFlash(sceneDef.accentColor, timeline.getReducedMotion());
    }
    audio.playSceneTransition(nextScene);
  });

  const controlBar = new ControlBar(hudRoot, {
    onTogglePlay: () => {
      timeline.togglePlay();
    },
    onReplay: () => {
      timeline.replay();
    },
    onJumpScene: (index) => {
      timeline.jumpToScene(index);
    },
    onSeekRatio: (ratio) => {
      timeline.seek(ratio * timeline.getSnapshot().duration);
    },
    onToggleMode: (nextMode) => {
      applyMode(nextMode);
    },
    onToggleCodePanel: () => toggleCodePanel(),
    onStartCleanRecord: () => {
      setCleanRecord(true);
      timeline.replay();
    },
    onExitCleanRecord: () => {
      setCleanRecord(false);
    },
    onToggleAudio: () => audio.toggle(),
    onToggleReducedMotion: () => {
      const next = !timeline.getReducedMotion();
      timeline.setReducedMotion(next);
      appRoot.dataset.reducedMotion = String(next);
      return next;
    },
  });

  controlBar.setCodePanelActive(codePanelEnabled);

  // Keyboard shortcuts for smooth cinema & reel recording workflow
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.code === 'Space') {
      e.preventDefault();
      timeline.togglePlay();
    } else if (e.key === 'r' || e.key === 'R') {
      timeline.replay();
    } else if (e.key === 'v' || e.key === 'V') {
      applyMode(timeline.getMode() === 'reel' ? 'desktop' : 'reel');
    } else if (e.key === 'c' || e.key === 'C') {
      toggleCodePanel();
    } else if (e.key === 'm' || e.key === 'M') {
      audio.toggle();
    } else if (e.key === 'Escape') {
      if (timeline.getCleanRecordMode()) {
        setCleanRecord(false);
      }
    } else if (e.key >= '1' && e.key <= '7') {
      timeline.jumpToScene(Number(e.key) - 1);
    }
  });

  // Subtle pointer parallax on desktop
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      engine.setPointer(nx, ny);
    },
    { passive: true }
  );

  // ResizeObserver ensures crisp WebGL backing buffer on window or 9:16 stage resize
  const resizeObserver = new ResizeObserver(() => {
    syncStageDimensions();
  });
  resizeObserver.observe(stageFrame);
  window.addEventListener('resize', syncStageDimensions, { passive: true });
  syncStageDimensions();

  // Master 60fps requestAnimationFrame loop
  let lastFrameMs = performance.now();
  let wallClockSec = 0;

  const tick = (nowMs: number): void => {
    const dt = (nowMs - lastFrameMs) / 1000;
    lastFrameMs = nowMs;
    wallClockSec += Math.min(dt, 0.08);

    const snap = timeline.advance(dt);
    engine.render(snap, wallClockSec);
    overlay.update(snap);
    liveCodePanel.update(snap, codePanelEnabled);
    controlBar.sync(snap);

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);

  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    resizeObserver.disconnect();
    engine.dispose();
    audio.dispose();
  });
}

bootstrap();
