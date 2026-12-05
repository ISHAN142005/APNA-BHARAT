import { SCENES, type TimelineSnapshot, type ViewportMode } from '../core/types';

export interface ControlBarHandlers {
  onTogglePlay: () => void;
  onReplay: () => void;
  onJumpScene: (index: number) => void;
  onSeekRatio: (ratio: number) => void;
  onToggleMode: (mode: ViewportMode) => void;
  onToggleCodePanel: () => boolean;
  onStartCleanRecord: () => void;
  onExitCleanRecord: () => void;
  onToggleAudio: () => boolean;
  onToggleReducedMotion: () => boolean;
}

export class ControlBar {
  private readonly root: HTMLElement;
  private readonly handlers: ControlBarHandlers;

  private readonly playBtn: HTMLButtonElement;
  private readonly modeBtn: HTMLButtonElement;
  private readonly codeBtn: HTMLButtonElement;
  private readonly audioBtn: HTMLButtonElement;
  private readonly motionBtn: HTMLButtonElement;
  private readonly progressFill: HTMLElement;
  private readonly timeLabel: HTMLElement;
  private readonly sceneTitleLabel: HTMLElement;
  private readonly scenePills: HTMLButtonElement[] = [];
  private readonly cleanToast: HTMLElement;
  private toastTimeout: number | null = null;
  private lastPlayIconState: boolean | null = null;
  private lastSceneIndex = -1;
  private lastTimeText = '';
  private lastMode: ViewportMode | null = null;

  constructor(root: HTMLElement, handlers: ControlBarHandlers) {
    this.root = root;
    this.handlers = handlers;

    this.root.innerHTML = `
      <div class="hud-top-bar">
        <div class="hud-brand-pill">
          <span class="hud-tricolor-dot" aria-hidden="true"></span>
          <span class="hud-brand-name">APNA BHARAT</span>
          <span class="hud-brand-tag">100% CODE</span>
        </div>

        <div class="hud-top-actions">
          <button type="button" class="hud-btn is-active" data-action="code" title="Toggle Left-Side Live Code Panel (C)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <span>Live Code</span>
          </button>

          <button type="button" class="hud-btn" data-action="mode" title="Switch Desktop / 9:16 Reel View (V)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <line x1="12" y1="18" x2="12" y2="18.01" stroke-width="2.5" stroke-linecap="round" />
            </svg>
            <span data-mode-text>9:16 Reel</span>
          </button>

          <button type="button" class="hud-btn hud-btn-primary" data-action="record" title="Clean Full Replay with zero UI for Instagram Reel Recording">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="7" />
            </svg>
            <span>Reel Record Play</span>
          </button>

          <button type="button" class="hud-btn hud-btn-icon" data-action="audio" title="Toggle Procedural Cinema Synth (M)" aria-label="Toggle Sound">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          </button>

          <button type="button" class="hud-btn hud-btn-icon" data-action="motion" title="Toggle Reduced Motion" aria-label="Toggle Reduced Motion">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12h8" />
            </svg>
          </button>
        </div>
      </div>

      <div class="hud-bottom-dock">
        <div class="hud-transport-row">
          <div class="hud-transport-left">
            <button type="button" class="hud-btn hud-btn-icon" data-action="play" title="Play / Pause (Space)" aria-label="Play or Pause">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            </button>

            <button type="button" class="hud-btn hud-btn-icon" data-action="replay" title="Replay Sequence (R)" aria-label="Replay from beginning">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="1 4 1 10 7 10" />
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
              </svg>
            </button>

            <div class="hud-now-playing">
              <span class="hud-scene-title" data-scene-title>01 // SYSTEM BOOT</span>
              <span class="hud-time" data-time-label>00:00 / 00:49</span>
            </div>
          </div>

          <div class="hud-scene-pills" role="tablist" aria-label="Jump to cinematic scene">
            ${SCENES.map(
              (s) => `
                <button
                  type="button"
                  class="hud-scene-pill"
                  data-scene-jump="${s.index}"
                  title="Scene ${s.code}: ${s.title} (Key ${s.index + 1})"
                >
                  ${s.code}
                </button>
              `
            ).join('')}
          </div>
        </div>

        <div class="hud-scrubber" data-scrubber role="slider" aria-label="Timeline progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
          <div class="hud-scrubber-fill" data-progress-fill></div>
        </div>
      </div>

      <button type="button" class="clean-exit-zone" data-action="exit-clean" aria-label="Exit clean recording mode"></button>
      <div class="clean-toast" data-clean-toast role="status">
        Clean Record Playback • Press ESC or tap top-left to restore UI
      </div>
    `;

    this.playBtn = this.root.querySelector<HTMLButtonElement>('[data-action="play"]')!;
    this.modeBtn = this.root.querySelector<HTMLButtonElement>('[data-action="mode"]')!;
    this.codeBtn = this.root.querySelector<HTMLButtonElement>('[data-action="code"]')!;
    this.audioBtn = this.root.querySelector<HTMLButtonElement>('[data-action="audio"]')!;
    this.motionBtn = this.root.querySelector<HTMLButtonElement>('[data-action="motion"]')!;
    this.progressFill = this.root.querySelector<HTMLElement>('[data-progress-fill]')!;
    this.timeLabel = this.root.querySelector<HTMLElement>('[data-time-label]')!;
    this.sceneTitleLabel = this.root.querySelector<HTMLElement>('[data-scene-title]')!;
    this.cleanToast = this.root.querySelector<HTMLElement>('[data-clean-toast]')!;

    this.root.querySelectorAll<HTMLButtonElement>('[data-scene-jump]').forEach((btn) => {
      this.scenePills.push(btn);
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sceneJump);
        this.handlers.onJumpScene(idx);
      });
    });

    this.playBtn.addEventListener('click', () => this.handlers.onTogglePlay());
    this.root
      .querySelector<HTMLButtonElement>('[data-action="replay"]')
      ?.addEventListener('click', () => this.handlers.onReplay());

    this.modeBtn.addEventListener('click', () => {
      const next: ViewportMode = this.modeBtn.dataset.currentMode === 'reel' ? 'desktop' : 'reel';
      this.handlers.onToggleMode(next);
    });

    this.codeBtn.addEventListener('click', () => {
      const enabled = this.handlers.onToggleCodePanel();
      this.codeBtn.classList.toggle('is-active', enabled);
    });

    this.root
      .querySelector<HTMLButtonElement>('[data-action="record"]')
      ?.addEventListener('click', () => {
        this.handlers.onStartCleanRecord();
        this.showCleanToast();
      });

    this.root
      .querySelector<HTMLButtonElement>('[data-action="exit-clean"]')
      ?.addEventListener('click', () => this.handlers.onExitCleanRecord());

    this.audioBtn.addEventListener('click', () => {
      const active = this.handlers.onToggleAudio();
      this.audioBtn.classList.toggle('is-active', active);
    });

    this.motionBtn.addEventListener('click', () => {
      const active = this.handlers.onToggleReducedMotion();
      this.motionBtn.classList.toggle('is-active', active);
    });

    const scrubber = this.root.querySelector<HTMLElement>('[data-scrubber]');
    scrubber?.addEventListener('click', (e) => {
      const rect = scrubber.getBoundingClientRect();
      const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
      this.handlers.onSeekRatio(Math.max(0, Math.min(1, ratio)));
    });
  }

  public setCodePanelActive(enabled: boolean): void {
    this.codeBtn.classList.toggle('is-active', enabled);
  }

  public showCleanToast(): void {
    this.cleanToast.classList.add('is-visible');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.cleanToast.classList.remove('is-visible');
    }, 1800);
  }

  private formatSeconds(sec: number): string {
    const s = Math.floor(sec);
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  public sync(snap: TimelineSnapshot): void {
    const scene = SCENES[snap.sceneIndex];
    if (this.lastSceneIndex !== snap.sceneIndex) {
      this.lastSceneIndex = snap.sceneIndex;
      this.sceneTitleLabel.textContent = `${scene.code} // ${scene.title}`;
      this.scenePills.forEach((pill, i) => {
        pill.classList.toggle('is-active', i === snap.sceneIndex);
      });
    }

    const timeText = `${this.formatSeconds(snap.time)} / ${this.formatSeconds(snap.duration)}`;
    if (timeText !== this.lastTimeText) {
      this.lastTimeText = timeText;
      this.timeLabel.textContent = timeText;
    }

    this.progressFill.style.transform = `scaleX(${snap.progress.toFixed(4)})`;

    const showingPause = snap.isPlaying && !snap.isFinished;
    if (this.lastPlayIconState !== showingPause) {
      this.lastPlayIconState = showingPause;
      this.playBtn.innerHTML = showingPause
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
    }

    if (this.lastMode !== snap.mode) {
      this.lastMode = snap.mode;
      this.modeBtn.dataset.currentMode = snap.mode;
      const modeText = this.modeBtn.querySelector<HTMLElement>('[data-mode-text]');
      if (modeText) {
        modeText.textContent = snap.mode === 'reel' ? 'Desktop View' : '9:16 Reel';
      }
      this.modeBtn.classList.toggle('is-active', snap.mode === 'reel');
    }

    this.motionBtn.classList.toggle('is-active', snap.reducedMotion);
    this.root.classList.toggle('is-clean-record', snap.cleanRecordMode);
  }
}
