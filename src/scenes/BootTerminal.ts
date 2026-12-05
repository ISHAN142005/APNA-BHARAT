export interface BootLineSpec {
  text: string;
  start: number;
  end: number;
  status?: 'ok' | 'granted';
}

const BOOT_LINES: readonly BootLineSpec[] = [
  { text: 'INITIALIZING APNA BHARAT...', start: 0.04, end: 0.25, status: 'ok' },
  { text: 'LOADING NATIONAL IDENTITY...', start: 0.28, end: 0.50, status: 'ok' },
  { text: 'ESTABLISHING CONNECTION...', start: 0.54, end: 0.74, status: 'ok' },
  { text: 'ACCESS GRANTED.', start: 0.78, end: 0.89, status: 'granted' },
];

export class BootTerminal {
  private readonly lineEls: HTMLElement[] = [];
  private readonly badgeEls: HTMLElement[] = [];
  private readonly progressFill: HTMLElement | null;
  private readonly progressPct: HTMLElement | null;
  private readonly telemetryHex: HTMLElement | null;
  private lastCharCount = 0;

  constructor(container: HTMLElement) {
    container.innerHTML = `
      <div class="boot-shell">
        <div class="boot-header">
          <div class="boot-dots" aria-hidden="true">
            <span class="dot-saffron"></span>
            <span class="dot-white"></span>
            <span class="dot-green"></span>
          </div>
          <span class="boot-sys-id">BHARAT://CORE.OS v2.026</span>
          <span class="boot-coords">28.6139° N • 77.2090° E</span>
        </div>

        <div class="boot-body">
          ${BOOT_LINES.map(
            (line, i) => `
              <div class="boot-row ${line.status === 'granted' ? 'boot-row-granted' : ''}" data-boot-row="${i}">
                <span class="boot-prompt">&gt;</span>
                <span class="boot-text" data-boot-text="${i}"></span>
                <span class="boot-status" data-boot-badge="${i}"></span>
              </div>
            `
          ).join('')}
        </div>

        <div class="boot-footer">
          <div class="boot-progress-meta">
            <span class="boot-telemetry-hex" data-boot-hex>0x00F4 • KERNEL SYNC</span>
            <span class="boot-progress-pct" data-boot-pct>00%</span>
          </div>
          <div class="boot-progress-track">
            <div class="boot-progress-fill" data-boot-fill></div>
          </div>
        </div>
      </div>
    `;

    for (let i = 0; i < BOOT_LINES.length; i++) {
      const textEl = container.querySelector<HTMLElement>(`[data-boot-text="${i}"]`);
      const badgeEl = container.querySelector<HTMLElement>(`[data-boot-badge="${i}"]`);
      if (textEl) this.lineEls.push(textEl);
      if (badgeEl) this.badgeEls.push(badgeEl);
    }

    this.progressFill = container.querySelector<HTMLElement>('[data-boot-fill]');
    this.progressPct = container.querySelector<HTMLElement>('[data-boot-pct]');
    this.telemetryHex = container.querySelector<HTMLElement>('[data-boot-hex]');
  }

  /**
   * Updates terminal display deterministically from sceneProgress (0..1).
   * Returns true if a new character was typed on this frame (for optional audio tick).
   */
  public update(sceneProgress: number): boolean {
    let totalChars = 0;
    let activeCursorIndex = -1;

    for (let i = 0; i < BOOT_LINES.length; i++) {
      const spec = BOOT_LINES[i];
      const textEl = this.lineEls[i];
      const badgeEl = this.badgeEls[i];
      if (!textEl || !badgeEl) continue;

      if (sceneProgress < spec.start) {
        textEl.textContent = '';
        textEl.classList.remove('is-typing', 'is-complete');
        badgeEl.textContent = '';
        badgeEl.classList.remove('is-visible', 'is-granted');
        continue;
      }

      const localT = Math.min(1, (sceneProgress - spec.start) / (spec.end - spec.start));
      const charCount = Math.floor(localT * spec.text.length);
      totalChars += charCount;

      textEl.textContent = spec.text.slice(0, charCount);

      if (localT < 1) {
        activeCursorIndex = i;
        textEl.classList.add('is-typing');
        textEl.classList.remove('is-complete');
        badgeEl.textContent = '';
        badgeEl.classList.remove('is-visible', 'is-granted');
      } else {
        textEl.classList.remove('is-typing');
        textEl.classList.add('is-complete');
        if (spec.status === 'granted') {
          badgeEl.textContent = '[VERIFIED]';
          badgeEl.classList.add('is-visible', 'is-granted');
        } else {
          badgeEl.textContent = '[OK]';
          badgeEl.classList.add('is-visible');
        }
      }
    }

    // Keep blinking cursor visible on the final line once completed
    if (activeCursorIndex === -1 && sceneProgress >= BOOT_LINES[BOOT_LINES.length - 1].end) {
      this.lineEls[BOOT_LINES.length - 1]?.classList.add('is-typing');
    } else if (activeCursorIndex === -1 && sceneProgress < BOOT_LINES[0].start) {
      this.lineEls[0]?.classList.add('is-typing');
    }

    const pct = Math.min(100, Math.round(Math.min(1, sceneProgress / 0.88) * 100));
    if (this.progressFill) {
      this.progressFill.style.transform = `scaleX(${pct / 100})`;
    }
    if (this.progressPct) {
      this.progressPct.textContent = `${String(pct).padStart(2, '0')}%`;
    }
    if (this.telemetryHex) {
      const hexCode = (0x10a0 + Math.floor(sceneProgress * 4095)).toString(16).toUpperCase();
      this.telemetryHex.textContent =
        pct >= 100
          ? '0xBHARAT • NEURAL LINK LOCKED'
          : `0x${hexCode} • COMPILING PROCEDURAL MATRIX`;
    }

    const typedNewChar = totalChars > this.lastCharCount;
    this.lastCharCount = totalChars;
    return typedNewChar;
  }

  public reset(): void {
    this.lastCharCount = 0;
  }
}
