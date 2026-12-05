import type { TimelineSnapshot, ViewportMode } from '../core/types';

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

  private readonly modeBtn: HTMLButtonElement;
  private readonly codeBtn: HTMLButtonElement;
  private readonly audioBtn: HTMLButtonElement;
  private readonly motionBtn: HTMLButtonElement;
  private readonly cleanToast: HTMLElement;
  private toastTimeout: number | null = null;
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

          <button type="button" class="hud-btn hud-btn-primary" data-action="record" title="Hide UI and replay cleanly from start for recording">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="12" r="7" />
            </svg>
            <span>Record Play</span>
          </button>

          <button type="button" class="hud-btn hud-btn-icon" data-action="replay" title="Replay from start (R)" aria-label="Replay from start">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
            </svg>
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

      <button type="button" class="clean-exit-zone" data-action="exit-clean" aria-label="Exit clean recording mode"></button>
      <div class="clean-toast" data-clean-toast role="status">
        Clean Record Mode • Press ESC or tap top-left to restore controls
      </div>
    `;

    this.modeBtn = this.root.querySelector<HTMLButtonElement>('[data-action="mode"]')!;
    this.codeBtn = this.root.querySelector<HTMLButtonElement>('[data-action="code"]')!;
    this.audioBtn = this.root.querySelector<HTMLButtonElement>('[data-action="audio"]')!;
    this.motionBtn = this.root.querySelector<HTMLButtonElement>('[data-action="motion"]')!;
    this.cleanToast = this.root.querySelector<HTMLElement>('[data-clean-toast]')!;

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
    }, 1500);
  }

  public sync(snap: TimelineSnapshot): void {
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
