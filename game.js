(() => {
  'use strict';

  // ==================== CONSTANTS & STORAGE ====================
  const STORAGE_KEY = 'g1372_luthier_clepsydra_v1';
  const VIRTUAL_H = 720;
  const GRAVITY = 1480;
  const JUMP_VEL = -565;
  const COYOTE_TIME = 0.11;
  const JUMP_BUFFER = 0.12;
  const FIXED_DT = 1 / 60;

  const FRET_RATES = {
    1: { label: 'Slow +', rate: 9.5, pitch: 293.66 },   // D4
    2: { label: 'Fast +', rate: 25.0, pitch: 369.99 },  // F#4
    3: { label: 'Drain -', rate: -23.0, pitch: 220.0 }  // A3
  };

  // ==================== LEVEL DEFINITIONS ====================
  // Virtual baseline floor is y = 600; max jump height ~108px.
  const LEVELS = [
    {
      id: 0,
      badge: 'BENCH 01',
      name: 'Calm Acoustic Workbench',
      difficulty: 'GUIDED',
      diffClass: 'diff-guided',
      desc: 'Guided starter stage: practice using the soundboard-fret clepsydra to time gate openings to matching vessel levels across a calm section of acoustic workshop benches.',
      width: 1780,
      tensionRate: 0, // Calm starter stage!
      spawn: { x: 80, y: 540 },
      exit: { x: 1640, y: 440, w: 66, h: 100 },
      platforms: [
        { x: 0, y: 600, w: 430, h: 140 },
        { x: 500, y: 545, w: 370, h: 195 },
        { x: 940, y: 490, w: 380, h: 250 },
        { x: 1390, y: 540, w: 390, h: 200 }
      ],
      movingPlatforms: [],
      boostStrips: [],
      rigs: [
        { id: 1, x: 575, y: 545, start: 18, target: 62, tolerance: 12, fret: 1, gateId: 1 },
        { id: 2, x: 1020, y: 490, start: 86, target: 40, tolerance: 10, fret: 3, gateId: 2 }
      ],
      gates: [
        { id: 1, x: 800, y: 425, w: 28, h: 120 },
        { id: 2, x: 1250, y: 370, w: 28, h: 120 }
      ],
      dampers: [],
      signs: [
        { x: 180, y: 525, title: 'STEP 1: BENCH TRAVERSAL', text: 'Move [A/D] & Jump [SPACE] onto the first soundboard bench.' },
        { x: 640, y: 415, title: 'STEP 2: METER SIPHON', text: 'Use [1] Slow / [2] Fast / [3] Drain (or [E]), then press [F] when GREEN!' },
        { x: 1075, y: 365, title: 'STEP 3: DRAIN & MATCH', text: 'Vessel starts high! Select Fret [3] to drain to 40%, then [F] Open Gate.' },
        { x: 1510, y: 455, title: 'WORKSHOP EXIT', text: 'Optional: Tap [Q] or [SHIFT] to test Rosin vs Lacquer friction!' }
      ]
    },
    {
      id: 1,
      badge: 'BENCH 02',
      name: 'Rosin & Lacquer Benches',
      difficulty: 'HARD',
      diffClass: 'diff-hard',
      desc: 'Alternate between Zero-Friction lacquer glides to cross wide chasms and High-Friction rosin stops on narrow fret pegs before dissonant strings tighten.',
      width: 2180,
      tensionRate: 1.35,
      spawn: { x: 75, y: 540 },
      exit: { x: 2040, y: 440, w: 66, h: 100 },
      platforms: [
        { x: 0, y: 600, w: 420, h: 140 },
        { x: 490, y: 565, w: 360, h: 175 },
        { x: 1080, y: 550, w: 135, h: 190 },
        { x: 1310, y: 510, w: 135, h: 230 },
        { x: 1535, y: 540, w: 645, h: 200 }
      ],
      movingPlatforms: [],
      boostStrips: [
        { x: 525, y: 559, w: 295, dir: 1 }
      ],
      rigs: [
        { id: 1, x: 215, y: 600, start: 12, target: 58, tolerance: 10, fret: 2, gateId: 1 },
        { id: 2, x: 1625, y: 540, start: 82, target: 32, tolerance: 9, fret: 3, gateId: 2 }
      ],
      gates: [
        { id: 1, x: 365, y: 480, w: 28, h: 120 },
        { id: 2, x: 1905, y: 420, w: 28, h: 120 }
      ],
      dampers: [
        { id: 1, x: 1378, y: 465 }
      ],
      signs: [
        { x: 670, y: 475, title: 'ZERO-FRICTION GLIDE', text: 'Switch to Zero-Friction [Q] on the cyan strip to clear the 230px gap!' },
        { x: 1148, y: 465, title: 'ROSIN BRAKE', text: 'Toggle High-Friction [Q] mid-air to stick narrow pegs!' }
      ]
    },
    {
      id: 2,
      badge: 'BENCH 03',
      name: 'Twin Siphon Counterpoint',
      difficulty: 'HARD',
      diffClass: 'diff-hard',
      desc: 'Climb stepped acoustic soundboards, align twin clepsydra vessels with tighter tolerances, and glide across an elevated sky bridge.',
      width: 2320,
      tensionRate: 1.65,
      spawn: { x: 75, y: 540 },
      exit: { x: 2180, y: 450, w: 66, h: 100 },
      platforms: [
        { x: 0, y: 600, w: 370, h: 140 },
        { x: 445, y: 530, w: 165, h: 210 },
        { x: 680, y: 460, w: 220, h: 280 },
        { x: 970, y: 460, w: 290, h: 28 },
        { x: 1485, y: 495, w: 235, h: 245 },
        { x: 1795, y: 550, w: 525, h: 190 }
      ],
      movingPlatforms: [],
      boostStrips: [
        { x: 995, y: 454, w: 240, dir: 1 }
      ],
      rigs: [
        { id: 1, x: 745, y: 460, start: 10, target: 74, tolerance: 8, fret: 2, gateId: 1 },
        { id: 2, x: 1865, y: 550, start: 92, target: 28, tolerance: 8, fret: 3, gateId: 2 }
      ],
      gates: [
        { id: 1, x: 855, y: 340, w: 28, h: 120 },
        { id: 2, x: 2055, y: 430, w: 28, h: 120 }
      ],
      dampers: [
        { id: 1, x: 528, y: 485 },
        { id: 2, x: 1590, y: 450 }
      ],
      signs: [
        { x: 1110, y: 380, title: 'ELEVATED SKY GLIDE', text: 'Zero-Friction [Q] across the 225px gap -> Brake on landing!' }
      ]
    },
    {
      id: 3,
      badge: 'BENCH 04',
      name: 'Tension Crescendo',
      difficulty: 'HARD',
      diffClass: 'diff-hard',
      desc: 'Moving workshop lifts, triple clepsydra gates, and accelerating string tension demand fluid transitions between rosin precision and lacquer speed.',
      width: 2520,
      tensionRate: 1.95,
      spawn: { x: 70, y: 540 },
      exit: { x: 2395, y: 430, w: 66, h: 100 },
      platforms: [
        { x: 0, y: 600, w: 350, h: 140 },
        { x: 810, y: 520, w: 270, h: 220 },
        { x: 1340, y: 410, w: 310, h: 28 },
        { x: 1885, y: 485, w: 155, h: 255 },
        { x: 2115, y: 530, w: 405, h: 210 }
      ],
      movingPlatforms: [
        { x: 420, y: 560, w: 135, h: 24, x1: 420, y1: 560, x2: 615, y2: 560, speed: 105 },
        { x: 1145, y: 520, w: 125, h: 24, x1: 1145, y1: 535, x2: 1145, y2: 415, speed: 78 }
      ],
      boostStrips: [
        { x: 1375, y: 404, w: 250, dir: 1 }
      ],
      rigs: [
        { id: 1, x: 195, y: 600, start: 22, target: 68, tolerance: 8, fret: 2, gateId: 1 },
        { id: 2, x: 875, y: 520, start: 88, target: 45, tolerance: 7.5, fret: 3, gateId: 2 },
        { id: 3, x: 2170, y: 530, start: 10, target: 52, tolerance: 7.5, fret: 2, gateId: 3 }
      ],
      gates: [
        { id: 1, x: 305, y: 480, w: 28, h: 120 },
        { id: 2, x: 1035, y: 400, w: 28, h: 120 },
        { id: 3, x: 2305, y: 410, w: 28, h: 120 }
      ],
      dampers: [
        { id: 1, x: 580, y: 495 },
        { id: 2, x: 1500, y: 365 },
        { id: 3, x: 1962, y: 440 }
      ],
      signs: []
    },
    {
      id: 4,
      badge: 'BENCH 05',
      name: "Grand Luthier's Clepsydra",
      difficulty: 'MASTER',
      diffClass: 'diff-master',
      desc: 'Four precision clepsydra gates, high-speed alternating friction corridors, and relentless dissonant string tension across the master workshop.',
      width: 2840,
      tensionRate: 2.15,
      spawn: { x: 70, y: 540 },
      exit: { x: 2705, y: 410, w: 66, h: 100 },
      platforms: [
        { x: 0, y: 600, w: 340, h: 140 },
        { x: 425, y: 540, w: 280, h: 200 },
        { x: 940, y: 515, w: 120, h: 225 },
        { x: 1135, y: 465, w: 280, h: 275 },
        { x: 1715, y: 455, w: 285, h: 28 },
        { x: 2240, y: 510, w: 600, h: 230 }
      ],
      movingPlatforms: [
        { x: 1485, y: 495, w: 125, h: 24, x1: 1485, y1: 525, x2: 1485, y2: 430, speed: 90 }
      ],
      boostStrips: [
        { x: 455, y: 534, w: 225, dir: 1 },
        { x: 1745, y: 449, w: 230, dir: 1 }
      ],
      rigs: [
        { id: 1, x: 185, y: 600, start: 15, target: 76, tolerance: 7, fret: 2, gateId: 1 },
        { id: 2, x: 540, y: 540, start: 85, target: 35, tolerance: 7, fret: 3, gateId: 2 },
        { id: 3, x: 1220, y: 465, start: 14, target: 60, tolerance: 7, fret: 2, gateId: 3 },
        { id: 4, x: 2345, y: 510, start: 90, target: 46, tolerance: 7, fret: 3, gateId: 4 }
      ],
      gates: [
        { id: 1, x: 295, y: 480, w: 28, h: 120 },
        { id: 2, x: 665, y: 420, w: 28, h: 120 },
        { id: 3, x: 1370, y: 345, w: 28, h: 120 },
        { id: 4, x: 2560, y: 390, w: 28, h: 120 }
      ],
      dampers: [
        { id: 1, x: 1000, y: 470 },
        { id: 2, x: 1548, y: 380 },
        { id: 3, x: 2455, y: 465 }
      ],
      signs: []
    }
  ];

  // ==================== AUDIO ENGINE (WEB AUDIO SYNTH) ====================
  class AcousticAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.volume = 0.75;
      this.dripAccum = 0;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freq, duration = 0.14, type = 'triangle', gainPeak = 0.2, slideTo = null) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak * this.volume, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    jump() {
      this.playTone(230, 0.13, 'triangle', 0.16, 410);
    }

    land() {
      this.playTone(120, 0.07, 'sine', 0.12, 75);
    }

    fretPluck(fret) {
      const f = FRET_RATES[fret] ? FRET_RATES[fret].pitch : 330;
      this.playTone(f, 0.22, 'triangle', 0.22, f * 0.99);
      this.playTone(f * 2, 0.11, 'sine', 0.08);
    }

    drip(isDrain) {
      const base = isDrain ? 520 : 780;
      this.playTone(base, 0.06, 'sine', 0.06, isDrain ? 380 : 960);
    }

    gateOpen() {
      this.playTone(440, 0.25, 'triangle', 0.2);
      setTimeout(() => this.playTone(554.37, 0.26, 'triangle', 0.18), 55);
      setTimeout(() => this.playTone(659.25, 0.36, 'sine', 0.22), 110);
    }

    gateMismatch() {
      this.playTone(155, 0.18, 'sawtooth', 0.14, 130);
      this.playTone(164, 0.18, 'sawtooth', 0.12, 138);
    }

    frictionToggle(isZero) {
      if (isZero) {
        this.playTone(340, 0.16, 'sine', 0.16, 660);
      } else {
        this.playTone(420, 0.14, 'triangle', 0.18, 190);
      }
    }

    damperPickup() {
      this.playTone(587.33, 0.16, 'sine', 0.18);
      setTimeout(() => this.playTone(880, 0.24, 'sine', 0.18), 60);
    }

    penalty() {
      this.playTone(140, 0.28, 'sawtooth', 0.18, 95);
    }

    victory() {
      [440, 554.37, 659.25, 880].forEach((freq, i) => {
        setTimeout(() => this.playTone(freq, 0.34, 'triangle', 0.2), i * 85);
      });
    }

    gameover() {
      [260, 220, 175, 130].forEach((freq, i) => {
        setTimeout(() => this.playTone(freq, 0.3, 'sawtooth', 0.15), i * 95);
      });
    }
  }

  // ==================== PERSISTENCE ====================
  function defaultSave() {
    return {
      unlockedUpTo: 0,
      bestScores: {},
      bestTimes: {},
      settings: {
        sound: true,
        volume: 75,
        shake: true,
        unlockAll: false,
        touch: 'auto'
      }
    };
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      return {
        ...defaultSave(),
        ...parsed,
        settings: { ...defaultSave().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultSave();
    }
  }

  function persistSave(save) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota issues
    }
  }

  // ==================== DOM REFERENCES ====================
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  const screens = {
    menu: document.getElementById('screen-menu'),
    levels: document.getElementById('screen-levels'),
    howto: document.getElementById('screen-howto'),
    settings: document.getElementById('screen-settings'),
    pause: document.getElementById('screen-pause'),
    victory: document.getElementById('screen-victory'),
    gameover: document.getElementById('screen-gameover')
  };
  const hudLayer = document.getElementById('screen-hud');

  const ui = {
    levelsGrid: document.getElementById('levels-grid'),
    menuSoundDot: document.getElementById('menu-sound-dot'),
    menuSoundLabel: document.getElementById('menu-sound-label'),
    hudLevelBadge: document.getElementById('hud-level-badge'),
    hudLevelName: document.getElementById('hud-level-name'),
    hudFrictionPill: document.getElementById('hud-friction-pill'),
    hudFrictionLabel: document.getElementById('hud-friction-label'),
    hudGatesCount: document.getElementById('hud-gates-count'),
    hudDampersCount: document.getElementById('hud-dampers-count'),
    hudRigTitle: document.getElementById('hud-rig-title'),
    hudRigStatus: document.getElementById('hud-rig-status'),
    hudRigTarget: document.getElementById('hud-rig-target'),
    hudRigFill: document.getElementById('hud-rig-fill'),
    hudRigNeedle: document.getElementById('hud-rig-needle'),
    hudRigPct: document.getElementById('hud-rig-pct'),
    hudRigTargetPct: document.getElementById('hud-rig-target-pct'),
    hudFret1: document.getElementById('hud-fret-1'),
    hudFret2: document.getElementById('hud-fret-2'),
    hudFret3: document.getElementById('hud-fret-3'),
    hudGateBtn: document.getElementById('hud-gate-btn'),
    hudTensionPct: document.getElementById('hud-tension-pct'),
    hudTensionFill: document.getElementById('hud-tension-fill'),
    hudTimer: document.getElementById('hud-timer'),
    hudBanner: document.getElementById('hud-banner'),
    touchControls: document.getElementById('touch-controls'),
    settingSound: document.getElementById('setting-sound'),
    settingVolume: document.getElementById('setting-volume'),
    settingShake: document.getElementById('setting-shake'),
    settingUnlockAll: document.getElementById('setting-unlock-all'),
    settingTouch: document.getElementById('setting-touch'),
    victoryHeading: document.getElementById('victory-heading'),
    victorySubtext: document.getElementById('victory-subtext'),
    victoryScore: document.getElementById('victory-score'),
    victoryTime: document.getElementById('victory-time'),
    victoryTension: document.getElementById('victory-tension'),
    btnVictoryNext: document.getElementById('btn-victory-next'),
    gameoverReason: document.getElementById('gameover-reason'),
    gameoverGates: document.getElementById('gameover-gates'),
    gameoverTime: document.getElementById('gameover-time')
  };

  // ==================== GAME STATE ====================
  const audio = new AcousticAudio();
  let save = loadSave();
  let mode = 'menu'; // 'menu' | 'levels' | 'playing' | 'paused' | 'victory' | 'gameover'
  let modalReturnMode = 'menu';

  const keys = {
    left: false,
    right: false,
    jumpHeld: false
  };

  let state = null;
  let bannerTimer = 0;
  let lastTime = performance.now();
  let accumulator = 0;

  // Background ambient dust motes
  const dustMotes = Array.from({ length: 42 }, () => ({
    x: Math.random() * 2800,
    y: 40 + Math.random() * 620,
    r: 1 + Math.random() * 2,
    speed: 8 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2
  }));

  // ==================== HELPER FUNCTIONS ====================
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${rem.toFixed(1).padStart(4, '0')}`;
  }

  function showBanner(msg, duration = 2.4) {
    ui.hudBanner.textContent = msg;
    ui.hudBanner.classList.add('show');
    bannerTimer = duration;
  }

  function setScreen(activeKey) {
    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle('screen--active', k === activeKey);
    });
  }

  function updateSoundUI() {
    audio.enabled = save.settings.sound;
    audio.volume = save.settings.volume / 100;
    ui.menuSoundDot.classList.toggle('off', !save.settings.sound);
    ui.menuSoundLabel.textContent = save.settings.sound ? 'ACOUSTIC AUDIO: ON' : 'ACOUSTIC AUDIO: OFF';
    ui.settingSound.checked = save.settings.sound;
    ui.settingVolume.value = String(save.settings.volume);
    ui.settingShake.checked = save.settings.shake;
    ui.settingUnlockAll.checked = save.settings.unlockAll;
    ui.settingTouch.value = save.settings.touch;
    updateTouchOverlay();
  }

  function updateTouchOverlay() {
    const pref = save.settings.touch;
    const isNarrow = window.innerWidth <= 860 || ('ontouchstart' in window);
    const active = mode === 'playing' && (pref === 'on' || (pref === 'auto' && isNarrow));
    ui.touchControls.classList.toggle('active', active);
  }

  function renderLevelCards() {
    ui.levelsGrid.innerHTML = '';
    LEVELS.forEach((lvl, idx) => {
      const unlocked = save.settings.unlockAll || idx <= save.unlockedUpTo;
      const bestScore = save.bestScores[idx];
      const bestTime = save.bestTimes[idx];
      const card = document.createElement('article');
      card.className = `level-card ${unlocked ? '' : 'level-card--locked'}`;
      card.innerHTML = `
        <div>
          <div class="level-card-top">
            <span class="level-badge">${lvl.badge}</span>
            <span class="difficulty-pill ${lvl.diffClass}">${lvl.difficulty}</span>
          </div>
          <h3 class="level-card-title" style="margin-top:8px;">${lvl.name}</h3>
          <p class="level-card-desc" style="margin-top:6px;">${lvl.desc}</p>
        </div>
        <div>
          <div class="level-card-meta">
            <span>BEST SCORE: ${bestScore !== undefined ? bestScore : '--'}</span>
            <span>BEST TIME: ${bestTime !== undefined ? formatTime(bestTime) : '--'}</span>
          </div>
          <button class="btn btn-primary btn-block" style="margin-top:10px;" type="button" ${unlocked ? '' : 'disabled'}>
            ${unlocked ? 'OPEN BENCH' : 'LOCKED — CLEAR PREVIOUS'}
          </button>
        </div>
      `;
      if (unlocked) {
        card.querySelector('button').addEventListener('click', () => startLevel(idx));
      }
      ui.levelsGrid.appendChild(card);
    });
  }

  // ==================== LEVEL INITIALIZATION ====================
  function startLevel(levelIndex) {
    const lvl = LEVELS[levelIndex];
    if (!lvl) return;

    const movingPlatforms = lvl.movingPlatforms.map((mp) => ({
      ...mp,
      dx: 0,
      dy: 0,
      t: 0,
      dir: 1
    }));

    const gates = lvl.gates.map((g) => ({ ...g, open: false, openAnim: 0 }));
    const rigs = lvl.rigs.map((r) => ({
      ...r,
      level: r.start,
      dripPhase: 0,
      pulse: 0
    }));
    const dampers = lvl.dampers.map((d) => ({ ...d, collected: false }));

    state = {
      levelIndex,
      lvl,
      time: 0,
      tension: 0,
      peakTension: 0,
      frictionMode: 'high', // 'high' | 'zero'
      frictionCooldown: 0,
      frictionFlash: 0,
      shake: 0,
      activeRigId: rigs.length ? rigs[0].id : null,
      player: {
        x: lvl.spawn.x,
        y: lvl.spawn.y,
        w: 28,
        h: 42,
        vx: 0,
        vy: 0,
        facing: 1,
        grounded: false,
        coyote: 0,
        jumpBuffer: 0,
        lastSafeX: lvl.spawn.x,
        lastSafeY: lvl.spawn.y,
        scarfPoints: Array.from({ length: 6 }, () => ({ x: lvl.spawn.x, y: lvl.spawn.y + 12 }))
      },
      movingPlatforms,
      gates,
      rigs,
      dampers,
      particles: [],
      cameraX: 0
    };

    mode = 'playing';
    setScreen(null);
    hudLayer.classList.add('hud-layer--active');
    updateTouchOverlay();
    syncHUD();

    if (levelIndex === 0) {
      showBanner('Guided Stage: Meter Clepsydra [1/2/3] & Open Gate [F] when green!', 3.6);
    } else {
      showBanner(`${lvl.badge}: ${lvl.name} — Alternate Friction [Q] & Beat Tension!`, 2.8);
    }
  }

  // ==================== ACTIVE RIG & GAME ACTIONS ====================
  function getActiveRig() {
    if (!state) return null;
    const locked = state.rigs.filter((r) => {
      const gate = state.gates.find((g) => g.id === r.gateId);
      return gate && !gate.open;
    });
    if (!locked.length) return null;

    // Auto-select closest locked rig if current is opened or missing
    let best = locked.find((r) => r.id === state.activeRigId);
    if (!best) {
      const px = state.player.x + state.player.w / 2;
      best = locked.reduce((acc, r) =>
        Math.abs(r.x - px) < Math.abs(acc.x - px) ? r : acc
      );
      state.activeRigId = best.id;
    }
    return best;
  }

  function focusNearestRig() {
    if (!state) return;
    const locked = state.rigs.filter((r) => {
      const g = state.gates.find((gt) => gt.id === r.gateId);
      return g && !g.open;
    });
    if (locked.length <= 1) return;
    const idx = locked.findIndex((r) => r.id === state.activeRigId);
    const next = locked[(idx + 1) % locked.length];
    state.activeRigId = next.id;
    showBanner(`Focused Clepsydra Rig #${next.id}`, 1.4);
  }

  function setActiveFret(fretNum) {
    if (mode !== 'playing' || !state) return;
    const rig = getActiveRig();
    if (!rig) return;
    rig.fret = fretNum;
    rig.pulse = 1;
    audio.fretPluck(fretNum);
    spawnParticles(rig.x, rig.y - 54, 7, '#7dd3fc', 120);
  }

  function cycleActiveFret() {
    if (mode !== 'playing' || !state) return;
    const rig = getActiveRig();
    if (!rig) return;
    const next = (rig.fret % 3) + 1;
    setActiveFret(next);
  }

  function attemptOpenGate() {
    if (mode !== 'playing' || !state) return;
    const rig = getActiveRig();
    if (!rig) return;
    const gate = state.gates.find((g) => g.id === rig.gateId);
    if (!gate || gate.open) return;

    const matched = Math.abs(rig.level - rig.target) <= rig.tolerance;
    if (matched) {
      gate.open = true;
      audio.gateOpen();
      state.tension = Math.max(0, state.tension - 22);
      state.shake = Math.max(state.shake, 4);
      spawnParticles(gate.x + gate.w / 2, gate.y + gate.h / 2, 22, '#4ade80', 210);
      spawnParticles(rig.x, rig.y - 45, 16, '#f7d683', 170);
      showBanner(`Gate #${gate.id} Tuned & Opened! (-22% Tension)`, 2.2);

      // Advance focus to next locked rig
      const nextLocked = state.rigs.find((r) => {
        const g = state.gates.find((gt) => gt.id === r.gateId);
        return g && !g.open;
      });
      state.activeRigId = nextLocked ? nextLocked.id : null;
    } else {
      audio.gateMismatch();
      if (state.lvl.tensionRate > 0) {
        state.tension = Math.min(100, state.tension + 10);
      }
      state.shake = Math.max(state.shake, 7);
      spawnParticles(rig.x, rig.y - 45, 12, '#f43f5e', 160);
      const diff = Math.round(rig.level - rig.target);
      const hint = diff > 0 ? 'Too High — Drain [3]' : 'Too Low — Fill [1/2]';
      showBanner(`Mismatch (${hint})!`, 1.8);
    }
  }

  function toggleFriction() {
    if (mode !== 'playing' || !state || state.frictionCooldown > 0) return;
    state.frictionMode = state.frictionMode === 'high' ? 'zero' : 'high';
    state.frictionCooldown = 0.16;
    state.frictionFlash = 1;
    const isZero = state.frictionMode === 'zero';
    audio.frictionToggle(isZero);
    const p = state.player;
    spawnParticles(p.x + p.w / 2, p.y + p.h, 12, isZero ? '#22d3ee' : '#f59e0b', 150);
    showBanner(isZero ? 'ZERO-FRICTION (Oiled Lacquer Glide)' : 'HIGH-FRICTION (Rosin Precision Grip)', 1.5);
  }

  function spawnParticles(x, y, count, color, speed = 140) {
    if (!state) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.7) * speed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 40,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        size: 2 + Math.random() * 3.5,
        color
      });
    }
  }

  // ==================== PHYSICS & UPDATE LOOP ====================
  function getSolidRects() {
    const solids = [...state.lvl.platforms, ...state.movingPlatforms];
    for (const g of state.gates) {
      if (!g.open) solids.push(g);
    }
    return solids;
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function updatePlaying(dt) {
    state.time += dt;
    if (state.frictionCooldown > 0) state.frictionCooldown -= dt;
    if (state.frictionFlash > 0) state.frictionFlash = Math.max(0, state.frictionFlash - dt * 3);
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 24);
    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0) ui.hudBanner.classList.remove('show');
    }

    // 1. Update Moving Platforms
    for (const mp of state.movingPlatforms) {
      const prevX = mp.x;
      const prevY = mp.y;
      const totalDist = Math.hypot(mp.x2 - mp.x1, mp.y2 - mp.y1) || 1;
      mp.t += (mp.speed * dt / totalDist) * mp.dir;
      if (mp.t >= 1) {
        mp.t = 1;
        mp.dir = -1;
      } else if (mp.t <= 0) {
        mp.t = 0;
        mp.dir = 1;
      }
      const ease = 0.5 - 0.5 * Math.cos(mp.t * Math.PI);
      mp.x = mp.x1 + (mp.x2 - mp.x1) * ease;
      mp.y = mp.y1 + (mp.y2 - mp.y1) * ease;
      mp.dx = mp.x - prevX;
      mp.dy = mp.y - prevY;
    }

    // 2. Update Clepsydra Rigs (Siphon Metering for active rig)
    const activeRig = getActiveRig();
    for (const rig of state.rigs) {
      const gate = state.gates.find((g) => g.id === rig.gateId);
      if (rig.pulse > 0) rig.pulse = Math.max(0, rig.pulse - dt * 3);
      if (gate && gate.open) {
        gate.openAnim = Math.min(1, gate.openAnim + dt * 4);
        continue;
      }
      if (!activeRig || rig.id !== activeRig.id) {
        continue;
      }
      const rate = FRET_RATES[rig.fret].rate;
      rig.level = clamp(rig.level + rate * dt, 0, 100);
      rig.dripPhase += dt * (Math.abs(rate) * 0.18 + 1.2);
      if (rig.dripPhase >= 1) {
        rig.dripPhase -= 1;
        if ((rate > 0 && rig.level < 99.5) || (rate < 0 && rig.level > 0.5)) {
          audio.drip(rate < 0);
        }
      }
    }

    // 3. Update Dissonant String Tension
    if (state.lvl.tensionRate > 0) {
      state.tension = Math.min(100, state.tension + state.lvl.tensionRate * dt);
    }
    state.peakTension = Math.max(state.peakTension, state.tension);
    if (state.tension >= 100) {
      triggerGameOver('Dissonant string tension reached 100% and snapped across the route!');
      return;
    }

    // 4. Player Movement & Alternating Friction Physics
    const p = state.player;
    const isZero = state.frictionMode === 'zero';
    const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (moveDir !== 0) p.facing = moveDir;

    // Carry moving platform underneath
    if (p.grounded) {
      for (const mp of state.movingPlatforms) {
        const feetBox = { x: p.x + 2, y: p.y + p.h, w: p.w - 4, h: 4 };
        if (rectsOverlap(feetBox, mp)) {
          p.x += mp.dx;
          p.y += mp.dy;
          break;
        }
      }
    }

    if (p.grounded) {
      if (isZero) {
        // ZERO-FRICTION: momentum glides smoothly!
        const maxSpd = 465;
        if (moveDir !== 0) {
          const accel = Math.sign(p.vx) === -moveDir ? 620 : 880;
          p.vx += moveDir * accel * dt;
          p.vx = clamp(p.vx, -maxSpd, maxSpd);
        } else {
          // Near-zero drag
          if (Math.abs(p.vx) < 6) p.vx = 0;
          else p.vx -= Math.sign(p.vx) * 28 * dt;
        }
      } else {
        // HIGH-FRICTION: crisp starts & instant rosin braking
        const maxSpd = 275;
        if (moveDir !== 0) {
          const accel = Math.sign(p.vx) === -moveDir ? 3400 : 2400;
          p.vx += moveDir * accel * dt;
          p.vx = clamp(p.vx, -maxSpd, maxSpd);
        } else {
          const decel = 3300 * dt;
          if (Math.abs(p.vx) <= decel) p.vx = 0;
          else p.vx -= Math.sign(p.vx) * decel;
        }
      }
    } else {
      // Air control preserves horizontal launch momentum
      const airMax = isZero ? 470 : 300;
      if (moveDir !== 0) {
        const airAccel = isZero ? 850 : 1550;
        if (Math.abs(p.vx) <= airMax || Math.sign(p.vx) !== moveDir) {
          p.vx += moveDir * airAccel * dt;
          if (Math.abs(p.vx) > airMax && Math.sign(p.vx) === moveDir) {
            p.vx = moveDir * airMax;
          }
        }
      } else if (!isZero) {
        p.vx *= Math.pow(0.86, dt * 60);
      }
    }

    // Lacquer Boost Strips
    if (p.grounded) {
      for (const b of state.lvl.boostStrips) {
        const stripRect = { x: b.x, y: b.y - 4, w: b.w, h: 14 };
        if (rectsOverlap(p, stripRect)) {
          const targetBoost = isZero ? 450 * b.dir : 285 * b.dir;
          if (b.dir > 0 && p.vx < targetBoost) p.vx = Math.min(targetBoost, p.vx + (isZero ? 1400 : 750) * dt);
          if (b.dir < 0 && p.vx > targetBoost) p.vx = Math.max(targetBoost, p.vx - (isZero ? 1400 : 750) * dt);
        }
      }
    }

    // Coyote & Jump Buffer
    if (p.grounded) p.coyote = COYOTE_TIME;
    else p.coyote = Math.max(0, p.coyote - dt);

    if (p.jumpBuffer > 0) p.jumpBuffer = Math.max(0, p.jumpBuffer - dt);

    if (p.jumpBuffer > 0 && p.coyote > 0) {
      p.vy = JUMP_VEL;
      p.grounded = false;
      p.coyote = 0;
      p.jumpBuffer = 0;
      audio.jump();
      spawnParticles(p.x + p.w / 2, p.y + p.h, 8, isZero ? '#67e8f9' : '#fbbf24', 110);
    }

    // Gravity
    p.vy = Math.min(920, p.vy + GRAVITY * dt);

    // Move X & Resolve Collisions
    const solids = getSolidRects();
    p.x += p.vx * dt;
    p.x = clamp(p.x, 0, state.lvl.width - p.w);
    for (const s of solids) {
      if (rectsOverlap(p, s)) {
        if (p.vx > 0) p.x = s.x - p.w;
        else if (p.vx < 0) p.x = s.x + s.w;
        p.vx = 0;
      }
    }

    // Move Y & Resolve Collisions
    const wasGrounded = p.grounded;
    p.grounded = false;
    p.y += p.vy * dt;
    for (const s of solids) {
      if (rectsOverlap(p, s)) {
        if (p.vy > 0) {
          p.y = s.y - p.h;
          if (!wasGrounded && p.vy > 220) {
            audio.land();
            spawnParticles(p.x + p.w / 2, p.y + p.h, 5, '#d6c3a8', 70);
          }
          p.vy = 0;
          p.grounded = true;
          // Record safe static platform checkpoint
          if (state.lvl.platforms.includes(s)) {
            p.lastSafeX = clamp(p.x, s.x + 8, s.x + s.w - p.w - 8);
            p.lastSafeY = s.y - p.h - 2;
          }
        } else if (p.vy < 0) {
          p.y = s.y + s.h;
          p.vy = 0;
        }
      }
    }

    // 5. Pit / Dissonant Trough Respawn
    if (p.y > VIRTUAL_H + 55) {
      p.x = p.lastSafeX;
      p.y = p.lastSafeY;
      p.vx = 0;
      p.vy = 0;
      audio.penalty();
      state.shake = 8;
      if (state.lvl.tensionRate > 0) {
        state.tension = Math.min(100, state.tension + 20);
        showBanner('Fell into string trough! +20% Tension', 2.0);
        if (state.tension >= 100) {
          triggerGameOver('Fall spiked dissonant string tension to 100%!');
          return;
        }
      } else {
        showBanner('Returned to acoustic bench!', 1.5);
      }
    }

    // 6. Harmonic Dampers Collection
    for (const d of state.dampers) {
      if (d.collected) continue;
      const dRect = { x: d.x - 14, y: d.y - 14, w: 28, h: 28 };
      if (rectsOverlap(p, dRect)) {
        d.collected = true;
        audio.damperPickup();
        state.tension = Math.max(0, state.tension - 16);
        spawnParticles(d.x, d.y, 16, '#fde047', 160);
        showBanner('Harmonic Damper! -16% String Tension', 1.8);
      }
    }

    // 7. Exit Archway Check
    const ex = state.lvl.exit;
    if (rectsOverlap(p, ex)) {
      const allOpen = state.gates.every((g) => g.open);
      if (allOpen) {
        triggerVictory();
        return;
      } else {
        showBanner('Open all Clepsydra Gates first!', 1.6);
      }
    }

    // 8. Scarf & Particles
    const headX = p.x + p.w / 2 - p.facing * 6;
    const headY = p.y + 15;
    p.scarfPoints[0] = { x: headX, y: headY };
    for (let i = 1; i < p.scarfPoints.length; i++) {
      const prev = p.scarfPoints[i - 1];
      const cur = p.scarfPoints[i];
      cur.x += (prev.x - p.facing * 5 - cur.x) * Math.min(1, dt * 16);
      cur.y += (prev.y + Math.sin(state.time * 10 + i) * 1.4 - cur.y) * Math.min(1, dt * 16);
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 320 * dt;
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    // 9. Smooth Camera
    const viewW = getViewWidth();
    const targetCam = clamp(p.x + p.w / 2 - viewW * 0.42, 0, Math.max(0, state.lvl.width - viewW));
    state.cameraX += (targetCam - state.cameraX) * Math.min(1, dt * 8);

    syncHUD();
  }

  function getViewWidth() {
    const scale = canvas.height / VIRTUAL_H;
    return canvas.width / (scale || 1);
  }

  // ==================== VICTORY & GAME OVER ====================
  function triggerVictory() {
    mode = 'victory';
    audio.victory();
    hudLayer.classList.remove('hud-layer--active');
    updateTouchOverlay();

    const dampersCollected = state.dampers.filter((d) => d.collected).length;
    const baseScore = 1000 + state.gates.length * 350 + dampersCollected * 250;
    const timePenalty = Math.floor(state.time * 8);
    const tensionBonus = Math.round((100 - state.peakTension) * 6);
    const score = Math.max(300, baseScore - timePenalty + tensionBonus);

    const idx = state.levelIndex;
    if (idx + 1 > save.unlockedUpTo && idx + 1 < LEVELS.length) {
      save.unlockedUpTo = idx + 1;
    }
    if (!save.bestScores[idx] || score > save.bestScores[idx]) save.bestScores[idx] = score;
    if (!save.bestTimes[idx] || state.time < save.bestTimes[idx]) save.bestTimes[idx] = state.time;
    persistSave(save);

    ui.victoryHeading.textContent = `${state.lvl.badge} CLEARED!`;
    ui.victorySubtext.textContent = idx === LEVELS.length - 1
      ? 'Grand Luthier Clepsydra mastered — every acoustic gate resonated in harmony!'
      : 'All clepsydra vessels matched and acoustic gates opened cleanly.';
    ui.victoryScore.textContent = String(score);
    ui.victoryTime.textContent = formatTime(state.time);
    ui.victoryTension.textContent = state.lvl.tensionRate === 0 ? 'CALM' : `${Math.round(state.peakTension)}%`;
    ui.btnVictoryNext.style.display = idx < LEVELS.length - 1 ? 'inline-flex' : 'none';

    setScreen('victory');
  }

  function triggerGameOver(reason) {
    mode = 'gameover';
    audio.gameover();
    hudLayer.classList.remove('hud-layer--active');
    updateTouchOverlay();

    const openGates = state.gates.filter((g) => g.open).length;
    ui.gameoverReason.textContent = reason;
    ui.gameoverGates.textContent = `${openGates} / ${state.gates.length}`;
    ui.gameoverTime.textContent = formatTime(state.time);
    setScreen('gameover');
  }

  // ==================== HUD SYNC ====================
  function syncHUD() {
    if (!state) return;
    ui.hudLevelBadge.textContent = state.lvl.badge;
    ui.hudLevelName.textContent = state.lvl.name;

    const isZero = state.frictionMode === 'zero';
    ui.hudFrictionPill.className = `friction-pill ${isZero ? 'friction-zero' : 'friction-high'}`;
    ui.hudFrictionLabel.textContent = isZero ? 'ZERO-FRICTION (LACQUER)' : 'HIGH-FRICTION (ROSIN)';

    const openCount = state.gates.filter((g) => g.open).length;
    ui.hudGatesCount.textContent = `${openCount} / ${state.gates.length}`;
    const damperCount = state.dampers.filter((d) => d.collected).length;
    ui.hudDampersCount.textContent = `${damperCount} / ${state.dampers.length}`;

    const rig = getActiveRig();
    if (rig) {
      const matched = Math.abs(rig.level - rig.target) <= rig.tolerance;
      ui.hudRigTitle.textContent = `CLEPSYDRA RIG #${rig.id}`;
      ui.hudRigStatus.textContent = matched ? 'VESSEL MATCHED!' : 'METER SIPHON';
      ui.hudRigStatus.classList.toggle('matched', matched);

      const bandLeft = clamp(rig.target - rig.tolerance, 0, 100);
      const bandWidth = clamp(rig.target + rig.tolerance, 0, 100) - bandLeft;
      ui.hudRigTarget.style.left = `${bandLeft}%`;
      ui.hudRigTarget.style.width = `${bandWidth}%`;
      ui.hudRigNeedle.style.left = `${rig.target}%`;
      ui.hudRigFill.style.width = `${rig.level}%`;
      ui.hudRigPct.textContent = `${Math.round(rig.level)}%`;
      ui.hudRigTargetPct.textContent = `Target ${rig.target}%`;

      ui.hudFret1.classList.toggle('active', rig.fret === 1);
      ui.hudFret2.classList.toggle('active', rig.fret === 2);
      ui.hudFret3.classList.toggle('active', rig.fret === 3);
      ui.hudGateBtn.classList.toggle('ready', matched);
    } else {
      ui.hudRigTitle.textContent = 'ALL GATES TUNED';
      ui.hudRigStatus.textContent = 'EXIT UNLOCKED';
      ui.hudRigStatus.classList.add('matched');
      ui.hudRigFill.style.width = '100%';
      ui.hudRigPct.textContent = 'DONE';
      ui.hudRigTargetPct.textContent = 'Reach Archway';
      ui.hudFret1.classList.remove('active');
      ui.hudFret2.classList.remove('active');
      ui.hudFret3.classList.remove('active');
      ui.hudGateBtn.classList.remove('ready');
    }

    if (state.lvl.tensionRate === 0) {
      ui.hudTensionPct.textContent = 'CALM';
      ui.hudTensionFill.style.width = '4%';
    } else {
      ui.hudTensionPct.textContent = `${Math.round(state.tension)}%`;
      ui.hudTensionFill.style.width = `${state.tension}%`;
    }
    ui.hudTimer.textContent = formatTime(state.time);
  }

  // ==================== CANVAS RENDERER ====================
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    updateTouchOverlay();
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = canvas.height / VIRTUAL_H;
    const viewW = canvas.width / scale;

    ctx.save();
    ctx.scale(scale, scale);

    if (state) {
      const shakeX = save.settings.shake ? (Math.random() - 0.5) * state.shake : 0;
      const shakeY = save.settings.shake ? (Math.random() - 0.5) * state.shake : 0;

      drawWorkshopBackground(viewW, state.cameraX, state.time, state.frictionMode, state.tension);

      ctx.save();
      ctx.translate(-state.cameraX + shakeX, shakeY);

      drawWorkshopFloorStrings(state.lvl.width, state.tension, state.time);
      drawSigns(state.lvl.signs);
      drawPlatforms(state.lvl.platforms, state.movingPlatforms, state.lvl.boostStrips, state.frictionMode, state.time);
      drawExitArchway(state.lvl.exit, state.gates.every((g) => g.open), state.tension, state.time);
      drawGates(state.gates, state.time);
      drawClepsydraRigs(state.rigs, state.gates, getActiveRig(), state.time);
      drawDampers(state.dampers, state.time);
      drawResonanceTether(state.player, getActiveRig(), state.time);
      drawPlayer(state.player, state.frictionMode, state.time);
      drawParticles(state.particles);

      ctx.restore();
    } else {
      // Animated background behind Menu / Level Select
      drawWorkshopBackground(viewW, performance.now() * 0.015, performance.now() * 0.001, 'high', 12);
    }

    ctx.restore();
  }

  function drawWorkshopBackground(viewW, camX, t, frictionMode, tension) {
    // Rich warm timber backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, VIRTUAL_H);
    grad.addColorStop(0, '#18100b');
    grad.addColorStop(0.65, '#271911');
    grad.addColorStop(1, '#130b07');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, viewW, VIRTUAL_H);

    // Subtle friction atmosphere tint
    if (frictionMode === 'zero') {
      ctx.fillStyle = 'rgba(34, 211, 238, 0.045)';
      ctx.fillRect(0, 0, viewW, VIRTUAL_H);
    } else {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.035)';
      ctx.fillRect(0, 0, viewW, VIRTUAL_H);
    }

    // Parallax beams & arched workshop windows
    const pOffset = -(camX * 0.28) % 420;
    for (let x = pOffset - 420; x < viewW + 420; x += 420) {
      // Vertical timber pillar
      ctx.fillStyle = 'rgba(20, 12, 7, 0.65)';
      ctx.fillRect(x, 0, 34, VIRTUAL_H);

      // Arched acoustic window
      ctx.fillStyle = 'rgba(56, 39, 25, 0.35)';
      ctx.beginPath();
      ctx.arc(x + 210, 210, 82, Math.PI, 0);
      ctx.lineTo(x + 292, 410);
      ctx.lineTo(x + 128, 410);
      ctx.closePath();
      ctx.fill();

      // Hanging violin / lute silhouette
      const sway = Math.sin(t * 1.4 + x * 0.01) * 0.04;
      ctx.save();
      ctx.translate(x + 350, 115);
      ctx.rotate(sway);
      ctx.strokeStyle = 'rgba(212, 162, 76, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -45);
      ctx.lineTo(0, 10);
      ctx.stroke();
      ctx.fillStyle = 'rgba(72, 43, 24, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, 26, 15, 19, 0, 0, Math.PI * 2);
      ctx.ellipse(0, 52, 21, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Warm hanging workshop lantern
      const glow = 0.22 + Math.sin(t * 3 + x) * 0.03;
      const rad = ctx.createRadialGradient(x + 210, 125, 6, x + 210, 125, 150);
      rad.addColorStop(0, `rgba(251, 191, 36, ${glow})`);
      rad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = rad;
      ctx.fillRect(x + 60, 0, 300, 300);
    }

    // Dissonant background harp strings vibrating when tension > 0
    if (tension > 1) {
      const vib = (tension / 100) * 5;
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.08 + (tension / 100) * 0.32})`;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const sy = 95 + i * 28;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.quadraticCurveTo(viewW * 0.5, sy + Math.sin(t * (18 + i * 4)) * vib, viewW, sy);
        ctx.stroke();
      }
    }

    // Floating dust motes
    ctx.fillStyle = 'rgba(253, 230, 138, 0.22)';
    for (const m of dustMotes) {
      const mx = ((m.x - camX * 0.4 + t * m.speed) % (viewW + 80) + (viewW + 80)) % (viewW + 80) - 40;
      const my = m.y + Math.sin(t + m.phase) * 12;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawWorkshopFloorStrings(width, tension, t) {
    // Taut dissonant floor hazard strings below benches
    const y = VIRTUAL_H - 18;
    ctx.strokeStyle = tension > 60 ? '#fb7185' : 'rgba(244, 63, 94, 0.45)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(0, y + i * 5);
      for (let x = 0; x <= width; x += 120) {
        ctx.lineTo(x, y + i * 5 + Math.sin(t * 22 + x * 0.04 + i) * (1.5 + tension * 0.04));
      }
      ctx.stroke();
    }
  }

  function drawSigns(signs) {
    for (const s of signs) {
      ctx.save();
      ctx.fillStyle = 'rgba(20, 12, 8, 0.86)';
      ctx.strokeStyle = 'rgba(224, 173, 78, 0.45)';
      ctx.lineWidth = 1.5;
      const w = 270;
      const h = 54;
      const rx = s.x - w / 2;
      const ry = s.y - h;
      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f7d683';
      ctx.font = '700 11px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.title, s.x, ry + 18);

      ctx.fillStyle = '#e2d3bd';
      ctx.font = '500 10.5px "Segoe UI", sans-serif';
      ctx.fillText(s.text, s.x, ry + 37, w - 16);
      ctx.restore();
    }
  }

  function drawPlatforms(platforms, movingPlatforms, boostStrips, frictionMode, t) {
    const isZero = frictionMode === 'zero';
    const all = [...platforms, ...movingPlatforms];

    for (const p of all) {
      const isMoving = movingPlatforms.includes(p);
      // Wood soundboard bench body
      const woodGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + Math.min(p.h, 80));
      woodGrad.addColorStop(0, isMoving ? '#6d4426' : '#58351e');
      woodGrad.addColorStop(1, '#2a180d');
      ctx.fillStyle = woodGrad;
      ctx.fillRect(p.x, p.y, p.w, p.h);

      // Decorative soundboard f-holes / inlays on deep benches
      if (p.h >= 120 && p.w >= 160) {
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x + 12, p.y + 18, p.w - 24, 34);
        ctx.fillStyle = 'rgba(15, 8, 4, 0.55)';
        ctx.beginPath();
        ctx.arc(p.x + p.w * 0.5, p.y + 35, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fret inlay vertical markers
      ctx.strokeStyle = 'rgba(247, 214, 131, 0.25)';
      ctx.lineWidth = 1.5;
      for (let fx = p.x + 28; fx < p.x + p.w - 16; fx += 44) {
        ctx.beginPath();
        ctx.moveTo(fx, p.y);
        ctx.lineTo(fx, p.y + Math.min(16, p.h));
        ctx.stroke();
      }

      // Top friction coating strip (Rosin Amber vs Zero-Friction Cyan)
      ctx.fillStyle = isZero ? '#22d3ee' : '#d97706';
      ctx.fillRect(p.x, p.y, p.w, 6);
      if (isZero) {
        ctx.fillStyle = 'rgba(165, 243, 252, 0.55)';
        const shimmerX = p.x + ((t * 140) % Math.max(40, p.w));
        ctx.fillRect(shimmerX, p.y + 1, Math.min(36, p.x + p.w - shimmerX), 3);
      }

      ctx.strokeStyle = isMoving ? '#f7d683' : 'rgba(212, 162, 76, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x, p.y, p.w, p.h);
    }

    // Lacquer Boost Strips
    for (const b of boostStrips) {
      ctx.save();
      ctx.fillStyle = 'rgba(14, 165, 233, 0.32)';
      ctx.fillRect(b.x, b.y, b.w, 6);
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2;
      const offset = (t * 95) % 28;
      for (let x = b.x + offset; x < b.x + b.w - 12; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x - 6 * b.dir, b.y - 7);
        ctx.lineTo(x + 4 * b.dir, b.y - 3);
        ctx.lineTo(x - 6 * b.dir, b.y + 1);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawClepsydraRigs(rigs, gates, activeRig, t) {
    for (const rig of rigs) {
      const gate = gates.find((g) => g.id === rig.gateId);
      const isOpen = gate && gate.open;
      const isActive = activeRig && activeRig.id === rig.id;
      const matched = Math.abs(rig.level - rig.target) <= rig.tolerance;

      ctx.save();
      // Link cable along soundboard to its gate
      if (gate) {
        ctx.strokeStyle = isOpen ? 'rgba(74, 222, 128, 0.5)' : (matched ? 'rgba(74, 222, 128, 0.85)' : 'rgba(212, 162, 76, 0.38)');
        ctx.lineWidth = 2.5;
        ctx.setLineDash(isOpen ? [] : [6, 5]);
        ctx.beginPath();
        ctx.moveTo(rig.x + 18, rig.y - 12);
        ctx.lineTo(gate.x + gate.w / 2, gate.y + gate.h - 10);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Base pedestal & soundboard fret neck
      ctx.fillStyle = '#382213';
      ctx.strokeStyle = isActive ? '#f7d683' : '#9a6b31';
      ctx.lineWidth = isActive ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.roundRect(rig.x - 24, rig.y - 14, 48, 14, 4);
      ctx.fill();
      ctx.stroke();

      // Glass vessel (height 78px, width 30px)
      const vx = rig.x - 15;
      const vy = rig.y - 94;
      const vw = 30;
      const vh = 78;

      ctx.fillStyle = 'rgba(12, 20, 28, 0.88)';
      ctx.beginPath();
      ctx.roundRect(vx, vy, vw, vh, 6);
      ctx.fill();

      // Water fill inside vessel
      const fillH = (rig.level / 100) * (vh - 6);
      const waterY = vy + vh - 3 - fillH;
      const wGrad = ctx.createLinearGradient(vx, waterY, vx, vy + vh);
      wGrad.addColorStop(0, matched || isOpen ? '#6ee7b7' : '#7dd3fc');
      wGrad.addColorStop(1, matched || isOpen ? '#059669' : '#0284c7');
      ctx.fillStyle = wGrad;
      if (fillH > 1) {
        ctx.fillRect(vx + 3, waterY, vw - 6, fillH);
      }

      // Target Matching Band
      const bandTop = vy + vh - 3 - ((rig.target + rig.tolerance) / 100) * (vh - 6);
      const bandBot = vy + vh - 3 - ((rig.target - rig.tolerance) / 100) * (vh - 6);
      ctx.fillStyle = matched ? 'rgba(74, 222, 128, 0.32)' : 'rgba(250, 204, 21, 0.22)';
      ctx.fillRect(vx - 3, bandTop, vw + 6, Math.max(4, bandBot - bandTop));
      ctx.strokeStyle = matched ? '#4ade80' : '#facc15';
      ctx.lineWidth = 2;
      const targetY = vy + vh - 3 - (rig.target / 100) * (vh - 6);
      ctx.beginPath();
      ctx.moveTo(vx - 6, targetY);
      ctx.lineTo(vx + vw + 6, targetY);
      ctx.stroke();

      // Brass vessel frame
      ctx.strokeStyle = isOpen ? '#4ade80' : (isActive ? '#fde047' : '#c68728');
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(vx, vy, vw, vh, 6);
      ctx.stroke();

      // Overhead Siphon Nozzle & animated water drip
      ctx.fillStyle = '#d49b3b';
      ctx.fillRect(rig.x - 4, vy - 18, 8, 16);
      if (!isOpen) {
        const dropFrac = (t * (rig.fret === 2 ? 3.2 : 1.6)) % 1;
        const dropY = vy - 2 + dropFrac * Math.max(10, waterY - vy);
        ctx.fillStyle = rig.fret === 3 ? '#fb923c' : '#7dd3fc';
        ctx.beginPath();
        ctx.arc(rig.x, dropY, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Label above Rig
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      if (isOpen) {
        ctx.fillStyle = '#4ade80';
        ctx.fillText(`RIG #${rig.id} TUNED`, rig.x, vy - 24);
      } else {
        ctx.fillStyle = matched ? '#4ade80' : '#fde68a';
        ctx.fillText(
          matched ? `[F] OPEN #${rig.id}` : `RIG #${rig.id} • F${rig.fret}`,
          rig.x,
          vy - 24
        );
      }
      ctx.restore();
    }
  }

  function drawGates(gates, t) {
    for (const g of gates) {
      ctx.save();
      const slide = g.open ? g.openAnim * (g.h - 14) : 0;
      const curH = g.h - slide;

      // Gate arch frame
      ctx.strokeStyle = g.open ? '#4ade80' : '#d49b3b';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(g.x - 3, g.y - 6, g.w + 6, g.h + 6);

      // Brass/string acoustic barrier
      const grad = ctx.createLinearGradient(g.x, g.y, g.x + g.w, g.y);
      grad.addColorStop(0, g.open ? '#166534' : '#78350f');
      grad.addColorStop(0.5, g.open ? '#4ade80' : '#e0ad4e');
      grad.addColorStop(1, g.open ? '#166534' : '#78350f');
      ctx.fillStyle = grad;
      ctx.fillRect(g.x, g.y, g.w, curH);

      if (!g.open) {
        // Resonant lock strings across gate
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.75)';
        ctx.lineWidth = 1.5;
        for (let sy = g.y + 18; sy < g.y + curH - 10; sy += 22) {
          ctx.beginPath();
          ctx.moveTo(g.x + 2, sy);
          ctx.lineTo(g.x + g.w - 2, sy + Math.sin(t * 14 + sy) * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  function drawDampers(dampers, t) {
    for (const d of dampers) {
      if (d.collected) continue;
      const bob = Math.sin(t * 4 + d.x) * 4;
      ctx.save();
      ctx.translate(d.x, d.y + bob);
      // Halo
      ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      // Tuning fork / peg emblem
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-5, -10);
      ctx.lineTo(-5, 0);
      ctx.arc(0, 0, 5, Math.PI, 0, true);
      ctx.lineTo(5, -10);
      ctx.moveTo(0, 5);
      ctx.lineTo(0, 12);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawExitArchway(exit, unlocked, tension, t) {
    ctx.save();
    // Wooden archway
    ctx.fillStyle = unlocked ? 'rgba(74, 222, 128, 0.16)' : 'rgba(244, 63, 94, 0.14)';
    ctx.beginPath();
    ctx.roundRect(exit.x, exit.y, exit.w, exit.h, [32, 32, 4, 4]);
    ctx.fill();

    ctx.strokeStyle = unlocked ? '#4ade80' : '#f59e0b';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Dissonant warning strings across exit if locked or high tension
    if (!unlocked) {
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.8)';
      ctx.lineWidth = 2;
      for (let i = 1; i <= 4; i++) {
        const sx = exit.x + (exit.w / 5) * i;
        ctx.beginPath();
        ctx.moveTo(sx, exit.y + 8);
        ctx.lineTo(sx + Math.sin(t * 16 + i) * (1 + tension * 0.03), exit.y + exit.h);
        ctx.stroke();
      }
    }

    ctx.fillStyle = unlocked ? '#86efac' : '#fde68a';
    ctx.font = '800 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(unlocked ? 'EXIT READY' : 'GATES LOCKED', exit.x + exit.w / 2, exit.y - 10);
    ctx.restore();
  }

  function drawResonanceTether(player, activeRig, t) {
    if (!activeRig) return;
    const px = player.x + player.w / 2;
    const py = player.y + player.h / 2;
    const matched = Math.abs(activeRig.level - activeRig.target) <= activeRig.tolerance;
    ctx.save();
    ctx.strokeStyle = matched ? 'rgba(74, 222, 128, 0.36)' : 'rgba(125, 211, 252, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo((px + activeRig.x) / 2, Math.min(py, activeRig.y - 50) - 24 + Math.sin(t * 5) * 4, activeRig.x, activeRig.y - 52);
    ctx.stroke();
    ctx.restore();
  }

  function drawPlayer(p, frictionMode, t) {
    const isZero = frictionMode === 'zero';
    ctx.save();

    // Flowing scarf
    ctx.strokeStyle = isZero ? '#22d3ee' : '#f59e0b';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    p.scarfPoints.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    // Body (Luthier Automaton Coat)
    ctx.fillStyle = '#3b2416';
    ctx.strokeStyle = isZero ? '#67e8f9' : '#f7d683';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(p.x + 3, p.y + 13, p.w - 6, p.h - 14, 6);
    ctx.fill();
    ctx.stroke();

    // Brass chest tuning dial
    ctx.fillStyle = isZero ? '#22d3ee' : '#f59e0b';
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + 24, 4, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#f5e1c0';
    ctx.strokeStyle = '#d49b3b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + 9, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eye visor
    ctx.fillStyle = '#1e1b18';
    ctx.fillRect(p.x + p.w / 2 + p.facing * 2 - 2, p.y + 7, 5, 3);

    // Subtle speed aura when sliding fast in zero-friction
    if (isZero && Math.abs(p.vx) > 290) {
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.35 + Math.sin(t * 16) * 0.15})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p.x - p.facing * 12, p.y + 18);
      ctx.lineTo(p.x - p.facing * 28, p.y + 18);
      ctx.moveTo(p.x - p.facing * 10, p.y + 30);
      ctx.lineTo(p.x - p.facing * 22, p.y + 30);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawParticles(particles) {
    for (const pt of particles) {
      ctx.save();
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ==================== MAIN ANIMATION LOOP ====================
  function loop(now) {
    const rawDt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (mode === 'playing') {
      accumulator += rawDt;
      while (accumulator >= FIXED_DT) {
        updatePlaying(FIXED_DT);
        accumulator -= FIXED_DT;
        if (mode !== 'playing') break;
      }
    }

    render();
    requestAnimationFrame(loop);
  }

  // ==================== INPUT HANDLERS ====================
  window.addEventListener('keydown', (e) => {
    const code = e.code;

    if (code === 'Escape') {
      if (mode === 'playing') {
        mode = 'paused';
        setScreen('pause');
      } else if (mode === 'paused') {
        mode = 'playing';
        setScreen(null);
      }
      return;
    }

    if (code === 'KeyM') {
      save.settings.sound = !save.settings.sound;
      persistSave(save);
      updateSoundUI();
      return;
    }

    if (mode === 'gameover' && code === 'KeyR') {
      startLevel(state.levelIndex);
      return;
    }

    if (mode !== 'playing' || !state) return;

    if (code === 'ArrowLeft' || code === 'KeyA') keys.left = true;
    if (code === 'ArrowRight' || code === 'KeyD') keys.right = true;

    if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
      e.preventDefault();
      if (!keys.jumpHeld) {
        state.player.jumpBuffer = JUMP_BUFFER;
      }
      keys.jumpHeld = true;
    }

    if (code === 'Digit1' || code === 'Numpad1') setActiveFret(1);
    if (code === 'Digit2' || code === 'Numpad2') setActiveFret(2);
    if (code === 'Digit3' || code === 'Numpad3') setActiveFret(3);
    if (code === 'KeyE' || code === 'KeyJ') cycleActiveFret();
    if (code === 'KeyF' || code === 'KeyK' || code === 'Enter') attemptOpenGate();
    if (code === 'KeyQ' || code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyL') toggleFriction();
    if (code === 'Tab') {
      e.preventDefault();
      focusNearestRig();
    }
    if (code === 'KeyR') startLevel(state.levelIndex);
  });

  window.addEventListener('keyup', (e) => {
    const code = e.code;
    if (code === 'ArrowLeft' || code === 'KeyA') keys.left = false;
    if (code === 'ArrowRight' || code === 'KeyD') keys.right = false;
    if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
      keys.jumpHeld = false;
      if (mode === 'playing' && state && state.player.vy < -180) {
        state.player.vy *= 0.55;
      }
    }
  });

  window.addEventListener('blur', () => {
    keys.left = false;
    keys.right = false;
    keys.jumpHeld = false;
  });

  // ==================== UI BUTTON BINDINGS ====================
  document.getElementById('btn-play').addEventListener('click', () => {
    mode = 'levels';
    renderLevelCards();
    setScreen('levels');
  });

  document.getElementById('btn-levels-back').addEventListener('click', () => {
    mode = 'menu';
    setScreen('menu');
  });

  document.getElementById('btn-howto').addEventListener('click', () => {
    modalReturnMode = 'menu';
    setScreen('howto');
  });

  document.getElementById('btn-howto-close').addEventListener('click', () => {
    setScreen(modalReturnMode === 'pause' ? 'pause' : 'menu');
  });

  document.getElementById('btn-settings').addEventListener('click', () => {
    updateSoundUI();
    setScreen('settings');
  });

  document.getElementById('btn-settings-ok').addEventListener('click', () => {
    save.settings.sound = ui.settingSound.checked;
    save.settings.volume = Number(ui.settingVolume.value);
    save.settings.shake = ui.settingShake.checked;
    save.settings.unlockAll = ui.settingUnlockAll.checked;
    save.settings.touch = ui.settingTouch.value;
    persistSave(save);
    updateSoundUI();
    setScreen('menu');
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    save = defaultSave();
    persistSave(save);
    updateSoundUI();
    renderLevelCards();
  });

  document.getElementById('btn-menu-sound').addEventListener('click', () => {
    save.settings.sound = !save.settings.sound;
    persistSave(save);
    updateSoundUI();
  });

  // HUD interactive controls
  ui.hudFret1.addEventListener('click', () => setActiveFret(1));
  ui.hudFret2.addEventListener('click', () => setActiveFret(2));
  ui.hudFret3.addEventListener('click', () => setActiveFret(3));
  ui.hudGateBtn.addEventListener('click', () => attemptOpenGate());
  ui.hudFrictionPill.addEventListener('click', () => toggleFriction());

  document.getElementById('btn-hud-restart').addEventListener('click', () => {
    if (state) startLevel(state.levelIndex);
  });

  document.getElementById('btn-hud-sound').addEventListener('click', () => {
    save.settings.sound = !save.settings.sound;
    persistSave(save);
    updateSoundUI();
  });

  document.getElementById('btn-hud-pause').addEventListener('click', () => {
    if (mode === 'playing') {
      mode = 'paused';
      setScreen('pause');
    }
  });

  // Pause modal buttons
  document.getElementById('btn-pause-resume').addEventListener('click', () => {
    mode = 'playing';
    setScreen(null);
  });
  document.getElementById('btn-pause-restart').addEventListener('click', () => {
    if (state) startLevel(state.levelIndex);
  });
  document.getElementById('btn-pause-howto').addEventListener('click', () => {
    modalReturnMode = 'pause';
    setScreen('howto');
  });
  document.getElementById('btn-pause-levels').addEventListener('click', () => {
    mode = 'levels';
    hudLayer.classList.remove('hud-layer--active');
    renderLevelCards();
    setScreen('levels');
  });
  document.getElementById('btn-pause-menu').addEventListener('click', () => {
    mode = 'menu';
    hudLayer.classList.remove('hud-layer--active');
    setScreen('menu');
  });

  // Victory modal buttons
  ui.btnVictoryNext.addEventListener('click', () => {
    if (state && state.levelIndex + 1 < LEVELS.length) {
      startLevel(state.levelIndex + 1);
    }
  });
  document.getElementById('btn-victory-replay').addEventListener('click', () => {
    if (state) startLevel(state.levelIndex);
  });
  document.getElementById('btn-victory-levels').addEventListener('click', () => {
    mode = 'levels';
    renderLevelCards();
    setScreen('levels');
  });
  document.getElementById('btn-victory-menu').addEventListener('click', () => {
    mode = 'menu';
    setScreen('menu');
  });

  // Game Over modal buttons
  document.getElementById('btn-gameover-retry').addEventListener('click', () => {
    if (state) startLevel(state.levelIndex);
  });
  document.getElementById('btn-gameover-levels').addEventListener('click', () => {
    mode = 'levels';
    renderLevelCards();
    setScreen('levels');
  });
  document.getElementById('btn-gameover-menu').addEventListener('click', () => {
    mode = 'menu';
    setScreen('menu');
  });

  // Touch / On-screen pad bindings
  document.querySelectorAll('[data-touch]').forEach((btn) => {
    const act = btn.dataset.touch;
    const press = (ev) => {
      ev.preventDefault();
      if (act === 'left') keys.left = true;
      if (act === 'right') keys.right = true;
      if (act === 'jump' && state) state.player.jumpBuffer = JUMP_BUFFER;
      if (act === 'fret') cycleActiveFret();
      if (act === 'gate') attemptOpenGate();
      if (act === 'friction') toggleFriction();
    };
    const release = (ev) => {
      ev.preventDefault();
      if (act === 'left') keys.left = false;
      if (act === 'right') keys.right = false;
    };
    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
  });

  // ==================== BOOTSTRAP ====================
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  updateSoundUI();
  renderLevelCards();
  requestAnimationFrame(loop);
})();
