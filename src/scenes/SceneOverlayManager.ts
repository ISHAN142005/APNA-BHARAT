import { createAshokaChakraSVG } from '../artwork/AshokaChakra';
import { createBjpLotusSVG } from '../artwork/BjpLotus';
import { createIndiaMapSVG } from '../artwork/IndiaMap';
import { createModiPortraitSVG } from '../artwork/ModiPortrait';
import { smoothstep } from '../core/timeline';
import type { SceneId, TimelineSnapshot } from '../core/types';
import { BootTerminal } from './BootTerminal';

export class SceneOverlayManager {
  private readonly root: HTMLElement;
  private readonly flashLayer: HTMLElement | null;
  private readonly sceneEls = new Map<SceneId, HTMLElement>();
  private readonly bootTerminal: BootTerminal;
  private activeSceneId: SceneId | null = null;
  private onKeystrokeCallback: (() => void) | null = null;

  constructor(root: HTMLElement, flashLayer: HTMLElement | null) {
    this.root = root;
    this.flashLayer = flashLayer;

    this.root.innerHTML = `
      <!-- SCENE 01: SYSTEM BOOT -->
      <section class="scene-layer scene-boot" data-scene="boot" aria-label="Scene 1: System Boot">
        <div class="boot-container" id="boot-terminal-host"></div>
      </section>

      <!-- SCENE 02: THE TRICOLOR AWAKENS -->
      <section class="scene-layer scene-tricolor" data-scene="tricolor" aria-label="Scene 2: The Tricolor Awakens">
        <div class="tricolor-stage">
          <div class="scene-kicker">SCENE 02 // QUANTUM PARTICLE MATRIX</div>
          <div class="tricolor-caption-card">
            <p class="tricolor-concept">
              &ldquo;When you&rsquo;re a coder, but your heart belongs to <span class="highlight-bharat">Bharat</span>.&rdquo;
            </p>
            <div class="tricolor-accent-rule" aria-hidden="true">
              <span class="rule-saffron"></span>
              <span class="rule-white"></span>
              <span class="rule-green"></span>
            </div>
          </div>
        </div>
      </section>

      <!-- SCENE 03: THE INDIA REVEAL -->
      <section class="scene-layer scene-india" data-scene="india" aria-label="Scene 3: The India Reveal">
        <div class="india-stage">
          <div class="scene-kicker">SCENE 03 // HOLOGRAPHIC CARTOGRAPHY</div>
          <div class="india-map-frame">
            ${createIndiaMapSVG('scene3-india')}
          </div>
          <div class="india-statement-block">
            <h2 class="cinematic-headline india-headline">
              ONE NATION. ONE SPIRIT. <span class="text-gradient-tricolor">INFINITE POSSIBILITIES.</span>
            </h2>
          </div>
        </div>
      </section>

      <!-- SCENE 04: ASHOKA CHAKRA -->
      <section class="scene-layer scene-chakra" data-scene="chakra" aria-label="Scene 4: Ashoka Chakra">
        <div class="chakra-stage">
          <div class="scene-kicker">SCENE 04 // 24-SPOKE MATHEMATICAL GEOMETRY</div>
          <div class="chakra-visual-frame">
            ${createAshokaChakraSVG('scene4-chakra')}
          </div>
          <div class="chakra-caption">
            <h2 class="cinematic-headline chakra-headline">ASHOKA CHAKRA</h2>
            <p class="cinematic-subline">24 SPOKES OF DHARMA • MOTION • PROGRESS</p>
          </div>
        </div>
      </section>

      <!-- SCENE 05: LEADERSHIP REVEAL -->
      <section class="scene-layer scene-leadership" data-scene="leadership" aria-label="Scene 5: Leadership Reveal">
        <div class="leadership-stage">
          <div class="scene-kicker">SCENE 05 // VECTOR CHIAROSCURO ILLUSTRATION</div>
          <div class="portrait-visual-frame">
            ${createModiPortraitSVG('scene5-modi')}
          </div>
          <div class="leadership-typography">
            <h2 class="editorial-name">NARENDRA MODI</h2>
            <div class="editorial-divider" aria-hidden="true"></div>
            <p class="editorial-role">Prime Minister of India</p>
          </div>
        </div>
      </section>

      <!-- SCENE 06: BJP IDENTITY -->
      <section class="scene-layer scene-bjp" data-scene="bjp" aria-label="Scene 6: BJP Identity">
        <div class="bjp-stage">
          <div class="scene-kicker bjp-kicker">SCENE 06 // POLITICAL IDENTITY EMBLEM</div>
          <div class="bjp-lotus-frame">
            ${createBjpLotusSVG('scene6-bjp')}
          </div>
          <div class="bjp-typography">
            <h2 class="bjp-headline">BHARATIYA JANATA PARTY</h2>
            <div class="bjp-accent-bar" aria-hidden="true">
              <span class="bjp-bar-saffron"></span>
              <span class="bjp-bar-green"></span>
            </div>
            <p class="bjp-subline">DISTINCT PARTY IDENTITY • CODE-GENERATED VECTOR SYMBOL</p>
          </div>
        </div>
      </section>

      <!-- SCENE 07: GRAND FINALE -->
      <section class="scene-layer scene-finale" data-scene="finale" aria-label="Scene 7: Grand Finale">
        <div class="finale-stage">
          <div class="finale-visual-tableau">
            <!-- National Layer: Holographic India Map & Ashoka Chakra -->
            <div class="finale-national-layer">
              <div class="finale-chakra-backdrop" aria-hidden="true">
                ${createAshokaChakraSVG('finale-chakra')}
              </div>
              <div class="finale-india-backdrop" aria-hidden="true">
                ${createIndiaMapSVG('finale-india')}
              </div>
            </div>

            <!-- Leadership Centerpiece -->
            <div class="finale-portrait-center">
              ${createModiPortraitSVG('finale-modi')}
            </div>

            <!-- Distinct Party Emblem Medallion (Visually separated from National Symbols) -->
            <div class="finale-party-card" aria-label="BJP Lotus Emblem">
              <div class="finale-lotus-wrap">
                ${createBjpLotusSVG('finale-bjp')}
              </div>
              <span class="finale-party-label">BJP</span>
            </div>
          </div>

          <div class="finale-typography">
            <div class="finale-tricolor-pill" aria-hidden="true">
              <span class="pill-s"></span>
              <span class="pill-w"></span>
              <span class="pill-g"></span>
            </div>
            <h1 class="finale-statement">
              <span class="finale-line">APNA BHARAT.</span>
              <span class="finale-line">
                <span class="text-gradient-tricolor">APNI PEHCHAAN.</span>
                <span class="finale-flag-badge" role="img" aria-label="Indian National Flag">
                  <svg viewBox="0 0 36 24" width="36" height="24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="0.5" y="0.5" width="35" height="23" rx="3.5" fill="#FFFFFF" stroke="rgba(255,255,255,0.45)" stroke-width="1" />
                    <path d="M 1 4 C 1 2.3 2.3 1 4 1 L 32 1 C 33.7 1 35 2.3 35 4 L 35 8.5 L 1 8.5 Z" fill="#FF9933" />
                    <path d="M 1 15.5 L 35 15.5 L 35 20 C 35 21.7 33.7 23 32 23 L 4 23 C 2.3 23 1 21.7 1 20 Z" fill="#138808" />
                    <circle cx="18" cy="12" r="2.9" fill="none" stroke="#000080" stroke-width="0.9" />
                    <circle cx="18" cy="12" r="0.65" fill="#000080" />
                  </svg>
                </span>
              </span>
            </h1>
            <p class="finale-tagline">When you&rsquo;re a coder, but your heart belongs to Bharat.</p>
            <p class="finale-disclaimer">
              100% Code-Generated WebGL &amp; Vector Geometry • Zero Image Assets • Independent Creative Tribute
            </p>
          </div>
        </div>
      </section>
    `;

    const ids: SceneId[] = ['boot', 'tricolor', 'india', 'chakra', 'leadership', 'bjp', 'finale'];
    for (const id of ids) {
      const el = this.root.querySelector<HTMLElement>(`[data-scene="${id}"]`);
      if (el) this.sceneEls.set(id, el);
    }

    const bootHost = this.root.querySelector<HTMLElement>('#boot-terminal-host');
    if (!bootHost) {
      throw new Error('Boot terminal host not found');
    }
    this.bootTerminal = new BootTerminal(bootHost);
  }

  public setOnKeystroke(cb: () => void): void {
    this.onKeystrokeCallback = cb;
  }

  public triggerSceneFlash(accentColor: string, reducedMotion: boolean): void {
    if (!this.flashLayer || reducedMotion) return;
    this.flashLayer.style.setProperty('--flash-color', accentColor);
    this.flashLayer.classList.remove('is-flashing');
    // Force reflow to restart flash animation cleanly
    void this.flashLayer.offsetWidth;
    this.flashLayer.classList.add('is-flashing');
  }

  public update(snap: TimelineSnapshot): void {
    if (this.activeSceneId !== snap.sceneId) {
      this.activeSceneId = snap.sceneId;
      if (snap.sceneId === 'boot') {
        this.bootTerminal.reset();
      }
      for (const [id, el] of this.sceneEls.entries()) {
        const isActive = id === snap.sceneId;
        el.classList.toggle('is-active', isActive);
        el.setAttribute('aria-hidden', String(!isActive));
      }
    }

    // Crisp cinematic fade envelope (fast 0.45s entrance, smooth crossfade exit, persistent finale)
    const activeEl = this.sceneEls.get(snap.sceneId);
    if (activeEl) {
      const fadeIn =
        snap.sceneId === 'boot'
          ? smoothstep(0, 0.04, snap.sceneProgress)
          : smoothstep(0, 0.08, snap.sceneProgress);
      const fadeOut = snap.sceneId === 'finale' ? 1.0 : 1.0 - smoothstep(0.05, 0.85, snap.transitionBlend);
      const opacity = Math.max(0, Math.min(1, fadeIn * fadeOut));
      activeEl.style.opacity = opacity.toFixed(3);
      activeEl.style.setProperty('--scene-p', snap.sceneProgress.toFixed(4));
    }

    if (snap.sceneId === 'boot') {
      const typed = this.bootTerminal.update(snap.sceneProgress);
      if (typed && this.onKeystrokeCallback) {
        this.onKeystrokeCallback();
      }
    }
  }
}
