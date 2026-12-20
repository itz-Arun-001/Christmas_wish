/*
 * firecracker-effect.js — Realistic colorful night fireworks overlay
 * Transparent additive canvas (no opaque sky/hills) designed to layer behind cards
 * and foreground controls. Includes synthesized Web Audio whoosh, boom & crackle.
 */
(function (global) {
  function FirecrackerEffect(opts) {
    opts = Object.assign({
      zIndex: 8,
      soundEnabled: true,
      maxParticles: 7000,
    }, opts || {});

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    const rnd = (a, b) => a + Math.random() * (b - a);

    // Main transparent display canvas
    const cv = document.createElement('canvas');
    cv.id = 'firecrackerCanvas';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:' + opts.zIndex;
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');

    // Offscreen long-exposure streak & bloom buffers
    const fxc = document.createElement('canvas');
    const fx = fxc.getContext('2d');
    const bloomc = document.createElement('canvas');
    const bctx = bloomc.getContext('2d');

    let W = 0;
    let H = 0;
    let DPR = 1;

    function resize() {
      const mobile = isMobile();
      DPR = Math.min(window.devicePixelRatio || 1, mobile ? 1.2 : 1.75);
      W = cv.width = fxc.width = Math.max(1, Math.floor(window.innerWidth * DPR));
      H = cv.height = fxc.height = Math.max(1, Math.floor(window.innerHeight * DPR));
      const div = mobile ? 6 : 5;
      bloomc.width = Math.max(1, Math.ceil(W / div));
      bloomc.height = Math.max(1, Math.ceil(H / div));
    }
    resize();
    window.addEventListener('resize', resize);

    function makeSmoke(tint) {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const g = c.getContext('2d');
      for (let i = 0; i < 18; i++) {
        const x = 128 + (Math.random() - 0.5) * 110;
        const y = 128 + (Math.random() - 0.5) * 110;
        const r = rnd(28, 62);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, tint);
        gr.addColorStop(1, 'rgba(200,190,210,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 256, 256);
      }
      return c;
    }

    const smokeSprites = [
      makeSmoke('rgba(220,175,130,0.26)'),
      makeSmoke('rgba(195,180,225,0.24)'),
      makeSmoke('rgba(175,215,235,0.22)'),
    ];

    /* ---------- vibrant colorful palettes (t, r, g, b) ---------- */
    const GOLD = [
      [0, 255, 252, 240],
      [0.12, 255, 236, 170],
      [0.45, 255, 184, 82],
      [0.8, 225, 104, 34],
      [1, 130, 40, 12],
    ];
    const GOLD2 = [
      [0, 255, 255, 255],
      [0.25, 255, 240, 190],
      [0.6, 255, 190, 90],
      [1, 170, 70, 20],
    ];
    const WILLOW = [
      [0, 255, 240, 200],
      [0.3, 255, 196, 100],
      [0.75, 240, 140, 50],
      [1, 150, 60, 20],
    ];
    const CHANGE = [
      [0, 255, 245, 150],
      [0.2, 160, 255, 80],
      [0.4, 70, 255, 110],
      [0.6, 255, 70, 175],
      [1, 255, 85, 195],
    ];
    const RUBY = [
      [0, 255, 248, 235],
      [0.18, 255, 145, 155],
      [0.48, 255, 58, 92],
      [0.8, 220, 24, 68],
      [1, 120, 12, 34],
    ];
    const EMERALD = [
      [0, 240, 255, 245],
      [0.2, 130, 255, 180],
      [0.52, 42, 235, 130],
      [0.82, 25, 175, 95],
      [1, 16, 95, 52],
    ];
    const SAPPHIRE = [
      [0, 245, 255, 255],
      [0.2, 130, 225, 255],
      [0.5, 55, 155, 255],
      [0.8, 92, 96, 255],
      [1, 52, 45, 160],
    ];
    const VIOLET = [
      [0, 255, 240, 255],
      [0.2, 226, 150, 255],
      [0.5, 195, 78, 255],
      [0.8, 255, 72, 170],
      [1, 125, 28, 118],
    ];
    const RAINBOW = [
      [0, 255, 248, 180],
      [0.22, 90, 255, 165],
      [0.45, 80, 195, 255],
      [0.7, 255, 85, 210],
      [1, 255, 80, 95],
    ];
    const SILVER = [
      [0, 255, 255, 255],
      [0.5, 225, 235, 255],
      [1, 140, 165, 220],
    ];
    const EMBER = [
      [0, 255, 235, 190],
      [0.4, 255, 150, 60],
      [1, 140, 40, 10],
    ];
    const GLIT = [
      [0, 255, 255, 255],
      [1, 255, 205, 130],
    ];
    const PINK = [
      [0, 255, 215, 235],
      [1, 255, 70, 160],
    ];

    const FOUNTAIN_PALS = [GOLD2, RUBY, EMERALD, SAPPHIRE, RAINBOW];

    function pal(st, k) {
      for (let i = 1; i < st.length; i++) {
        if (k <= st[i][0]) {
          const a = st[i - 1];
          const b = st[i];
          const f = (k - a[0]) / (b[0] - a[0]);
          return [
            a[1] + (b[1] - a[1]) * f,
            a[2] + (b[2] - a[2]) * f,
            a[3] + (b[3] - a[3]) * f,
          ];
        }
      }
      const l = st[st.length - 1];
      return [l[1], l[2], l[3]];
    }

    /* ---------- world state ---------- */
    const parts = [];
    const rockets = [];
    const fountains = [];
    const lights = [];
    const puffs = [];
    const queue = [];
    const mobileInit = isMobile();
    const MAXP = mobileInit ? 2800 : Math.max(opts.maxParticles, 10000);
    const MAX_LIGHTS = mobileInit ? 6 : 10;
    const MAX_FOUNTAINS = mobileInit ? 3 : 5;
    const MAX_QUEUED = mobileInit ? 12 : 20;
    const MAX_ROCKETS = mobileInit ? 6 : 12;
    let shake = 0;
    let rafId = 0;
    let last = performance.now();
    let blankFrames = 0;
    let lastFinaleAt = 0;
    let lastWhooshAt = 0;
    let lastBoomAt = 0;
    let lastCrackleAt = 0;
    let finaleSeq = 0;

    function pushLight(light) {
      if (lights.length >= MAX_LIGHTS) {
        lights.shift();
      }
      lights.push(light);
    }

    // Evict expiring/ambient sparks before a new shell bursts so EVERY shell renders a complete 360° burst
    function reserveParticles(needed) {
      let excess = parts.length + needed - MAXP;
      if (excess <= 0) return;

      for (let i = parts.length - 1; i >= 0 && excess > 0; i--) {
        const p = parts[i];
        if (p.ambient || p.age / p.life > 0.65) {
          parts[i] = parts[parts.length - 1];
          parts.pop();
          excess -= 1;
        }
      }
      for (let i = parts.length - 1; i >= 0 && excess > 0; i--) {
        if (parts[i].age / parts[i].life > 0.35) {
          parts[i] = parts[parts.length - 1];
          parts.pop();
          excess -= 1;
        }
      }
      while (parts.length + needed > MAXP && parts.length > 0) {
        parts.pop();
      }
    }

    function P(o) {
      if (parts.length < MAXP) {
        o.px = o.x;
        o.py = o.y;
        o.age = 0;
        o.ph = Math.random() * 6.28;
        parts.push(o);
      }
    }

    const SHELLS = {
      peony:     { pal: GOLD,     k: 2.0,  g: 70,  life: [2.3, 3.1], n: 320, w: 1.5, fade: 0.65, glit: true,  flash: '255,212,138', pist: RUBY },
      chrys:     { pal: GOLD2,    k: 1.7,  g: 90,  life: [2.8, 3.6], n: 360, w: 1.4, fade: 0.6,  tail: 0.07, glit: true, flash: '255,222,155', pist: SAPPHIRE },
      willow:    { pal: WILLOW,   k: 1.45, g: 165, life: [3.8, 4.8], n: 240, w: 1.5, fade: 0.7,  tail: 0.1,  flash: '255,198,110', pist: GOLD2 },
      change:    { pal: CHANGE,   k: 1.9,  g: 60,  life: [3.0, 3.8], n: 380, w: 1.7, fade: 0.7,  pist: PINK, flash: '255,130,210' },
      ruby:      { pal: RUBY,     k: 1.95, g: 72,  life: [2.5, 3.3], n: 340, w: 1.6, fade: 0.65, glit: true, flash: '255,95,120',  pist: GOLD2 },
      emerald:   { pal: EMERALD,  k: 1.95, g: 70,  life: [2.5, 3.3], n: 340, w: 1.6, fade: 0.65, glit: true, flash: '75,245,160',  pist: GOLD2 },
      sapphire:  { pal: SAPPHIRE, k: 2.0,  g: 68,  life: [2.6, 3.4], n: 340, w: 1.6, fade: 0.65, strobe: true, flash: '90,185,255', pist: SILVER },
      violet:    { pal: VIOLET,   k: 1.95, g: 68,  life: [2.7, 3.5], n: 360, w: 1.6, fade: 0.68, glit: true, flash: '215,105,255', pist: GOLD2 },
      rainbow:   { pal: RAINBOW,  k: 1.9,  g: 65,  life: [2.9, 3.7], n: 400, w: 1.7, fade: 0.68, glit: true, flash: '255,175,220', pist: SILVER },
      christmas: { pal: RUBY,     k: 1.95, g: 72,  life: [2.7, 3.5], n: 360, w: 1.6, fade: 0.68, multi: [RUBY, EMERALD, GOLD2], glit: true, flash: '255,195,155', pist: GOLD2 },
      silver:    { pal: SILVER,   k: 2.1,  g: 75,  life: [2.2, 3.0], n: 340, w: 1.4, fade: 0.6,  strobe: true, flash: '210,232,255', pist: SAPPHIRE },
    };

    const BAG = [
      'ruby',
      'emerald',
      'sapphire',
      'violet',
      'rainbow',
      'christmas',
      'change',
      'peony',
      'chrys',
      'willow',
      'silver',
    ];
    let lastKind = '';
    function pickKind() {
      let next = BAG[(Math.random() * BAG.length) | 0];
      if (next === lastKind) {
        next = BAG[(BAG.indexOf(next) + 1 + ((Math.random() * (BAG.length - 1)) | 0)) % BAG.length];
      }
      lastKind = next;
      return next;
    }

    const shellSize = () => Math.min(W, H * 0.9) * rnd(0.18, 0.30);

    /* ---------- synthesized realistic firecracker audio ---------- */
    let AC = null;
    let master = null;
    let noiseBuf = null;
    let crackBuf = null;
    let soundOn = Boolean(opts.soundEnabled);

    function initAudio() {
      if (AC) return;
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      AC = new C();
      const comp = AC.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.16;

      master = AC.createGain();
      master.gain.value = soundOn ? 0.68 : 0;
      master.connect(comp);
      comp.connect(AC.destination);

      noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

      crackBuf = AC.createBuffer(1, Math.floor(AC.sampleRate * 2.5), AC.sampleRate);
      const c = crackBuf.getChannelData(0);
      const n = (AC.sampleRate * 0.004) | 0;
      for (let i = 0; i < c.length; i++) {
        if (Math.random() < 0.0042) {
          const a = Math.random();
          for (let j = 0; j < n && i + j < c.length; j++) {
            c[i + j] += (Math.random() * 2 - 1) * a * (1 - j / n);
          }
        }
      }
    }

    function unlockAudio() {
      if (!soundOn) return;
      initAudio();
      if (AC && AC.state === 'suspended') {
        AC.resume().catch(() => {});
      }
    }

    function setSoundEnabled(enabled) {
      soundOn = Boolean(enabled);
      if (master && AC) {
        const now = AC.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.linearRampToValueAtTime(soundOn ? 0.68 : 0, now + 0.08);
      }
      if (soundOn && AC && AC.state === 'suspended') {
        AC.resume().catch(() => {});
      }
    }

    function src(buf, rate) {
      const s = AC.createBufferSource();
      s.buffer = buf;
      s.playbackRate.value = rate;
      return s;
    }

    function boom(vol, delay) {
      if (!soundOn || !AC || AC.state !== 'running') return;
      const nowMs = performance.now();
      if (nowMs - lastBoomAt < 75) return;
      lastBoomAt = nowMs;
      const t = AC.currentTime + delay;

      // Deep chest-thump sub boom
      const o = AC.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(118, t);
      o.frequency.exponentialRampToValueAtTime(30, t + 0.58);
      const og = AC.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(vol * 0.85, t + 0.01);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.88);
      o.connect(og);
      og.connect(master);
      o.start(t);
      o.stop(t + 0.95);

      // Explosive crack transient + rolling air rumble
      const n = src(noiseBuf, rnd(0.55, 0.95));
      const lp = AC.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1900, t);
      lp.frequency.exponentialRampToValueAtTime(125, t + 0.72);
      const ng = AC.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(vol * 0.95, t + 0.006);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.98);
      n.connect(lp);
      lp.connect(ng);
      ng.connect(master);
      n.start(t, Math.random() * 0.8, 1.05);
    }

    function crackle(vol, delay) {
      if (!soundOn || !AC || AC.state !== 'running') return;
      const nowMs = performance.now();
      if (nowMs - lastCrackleAt < 140) return;
      lastCrackleAt = nowMs;
      const t = AC.currentTime + delay;
      const s = src(crackBuf, rnd(0.92, 1.32));
      const hp = AC.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1750;
      const g = AC.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      s.connect(hp);
      hp.connect(g);
      g.connect(master);
      s.start(t, 0, 2.0);
    }

    function whoosh(dur) {
      if (!soundOn || !AC || AC.state !== 'running') return;
      const nowMs = performance.now();
      if (nowMs - lastWhooshAt < 90) return;
      lastWhooshAt = nowMs;
      const d = Math.max(0.5, Math.min(1.5, dur || 1.0));
      const t = AC.currentTime;
      const s = src(noiseBuf, 1);
      const bp = AC.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.35;
      bp.frequency.setValueAtTime(480, t);
      bp.frequency.exponentialRampToValueAtTime(2400, t + d * 0.88);
      const g = AC.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.085, t + Math.min(0.18, d * 0.25));
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(bp);
      bp.connect(g);
      g.connect(master);
      s.start(t, Math.random() * 0.5, d + 0.1);
    }

    /* ---------- shell bursts, rockets & fountains ---------- */
    function explode(x, y, kind, R, soundScale = 1) {
      const c = SHELLS[kind] || SHELLS.rainbow;
      const mobScale = isMobile() ? 0.46 : 1;
      const density = (parts.length > MAXP * 0.55 ? 0.72 : 1) * mobScale;
      const mainN = Math.round(c.n * density);
      const pistN = Math.round(64 * density);
      const glitN = Math.round(110 * density);
      reserveParticles(mainN + pistN + glitN);

      for (let i = 0; i < mainN; i++) {
        const u = Math.random() * 2 - 1;
        const th = Math.random() * 6.283;
        const s = Math.sqrt(1 - u * u);
        const v0 = R * c.k * rnd(0.88, 1.02);
        const stops = c.multi ? c.multi[i % c.multi.length] : c.pal;
        P({
          x,
          y,
          vx: s * Math.cos(th) * v0,
          vy: s * Math.sin(th) * v0,
          g: c.g * DPR,
          drag: c.k,
          life: rnd(c.life[0], c.life[1]),
          w: c.w * DPR * rnd(0.8, 1.3),
          stops,
          fade: c.fade,
          glow: Math.random() < 0.52,
          strobe: Boolean(c.strobe),
          tail: c.tail || 0,
          ambient: false,
        });
      }

      // Inner contrasting pistil ring
      const pst = c.pist || GOLD2;
      for (let i = 0; i < pistN; i++) {
        const th = Math.random() * 6.283;
        const v0 = R * 0.44 * c.k * rnd(0.55, 1);
        P({
          x,
          y,
          vx: Math.cos(th) * v0,
          vy: Math.sin(th) * v0,
          g: c.g * DPR,
          drag: c.k * 1.15,
          life: rnd(1.5, 2.3),
          w: 1.65 * DPR,
          stops: pst,
          fade: 0.55,
          glow: true,
          ambient: false,
        });
      }

      // Hanging glitter crackle dust
      for (let i = 0; i < glitN; i++) {
        const th = Math.random() * 6.283;
        const rr = R * Math.sqrt(Math.random());
        P({
          x: x + Math.cos(th) * rr * 0.28,
          y: y + Math.sin(th) * rr * 0.28,
          vx: Math.cos(th) * rr * 1.55,
          vy: Math.sin(th) * rr * 1.55,
          g: 36 * DPR,
          drag: 1.5,
          life: rnd(1.2, 3.0),
          w: 1.1 * DPR,
          stops: i % 3 === 0 ? c.pal : GLIT,
          fade: 0.4,
          strobe: true,
          ambient: true,
        });
      }

      const rgb = c.flash || '255,205,140';
      pushLight({ x, y, i: 1.0, age: 0, dur: 0.9, r: R * 2.35, rgb });
      pushLight({ x, y, i: 1.65, age: 0, dur: 0.22, r: R * 0.95, rgb: '255,245,220' });

      for (let i = 0; i < 2; i++) {
        puffs.push({
          x: x + rnd(-R, R) * 0.35,
          y: y + rnd(-R, R) * 0.28,
          r: R * rnd(0.45, 0.78),
          gr: rnd(3, 8) * DPR,
          age: 0,
          life: rnd(1.6, 2.4),
          vx: rnd(3, 10) * DPR,
          sp: smokeSprites[(Math.random() * smokeSprites.length) | 0],
        });
      }
      if (puffs.length > 22) puffs.splice(0, puffs.length - 22);

      if (!reduced) {
        shake = Math.max(shake, 2.2 * DPR * Math.min(1.2, R / (Math.min(W, H) * 0.3)));
      }

      const d = rnd(0.02, 0.14);
      const vol = (0.48 + 0.45 * (R / (Math.min(W, H) * 0.3))) * soundScale;
      boom(Math.min(1.0, vol), d);
      if (c.glit || kind === 'silver' || kind === 'sapphire') {
        crackle(Math.min(0.45, 0.24 * vol), d + 0.14);
      }
    }

    function ensureLoop() {
      if (!rafId) {
        last = performance.now();
        blankFrames = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    // Three distinct sky altitude tiers for varied real-life burst heights
    const HEIGHT_TIERS = [
      { min: 0.09, max: 0.23, scale: [0.95, 1.12] }, // high aerial crowns & willows
      { min: 0.25, max: 0.41, scale: [0.84, 1.0] },  // mid main bursts
      { min: 0.43, max: 0.57, scale: [0.68, 0.84] }, // lower punchy peonies
    ];

    function launchAt(clientX, clientY, options) {
      const o = options || {};
      unlockAudio();
      const rawX = typeof clientX === 'number' ? clientX * DPR : rnd(0.14, 0.86) * W;
      const rawY = typeof clientY === 'number' ? clientY * DPR : H * rnd(0.1, 0.54);
      const tx = Math.max(W * 0.04, Math.min(W * 0.96, rawX));
      const ty = Math.max(H * 0.06, Math.min(H * 0.84, rawY));
      const startY = H * 0.985;

      // Launch at genuine angled diagonals across the sky (mortar fan / crossfire)
      let startX;
      if (typeof o.startX === 'number') {
        startX = Math.max(W * 0.04, Math.min(W * 0.96, o.startX * DPR));
      } else {
        const dir = tx < W * 0.28 ? 1 : tx > W * 0.72 ? -1 : (Math.random() < 0.5 ? -1 : 1);
        const heightFrac = Math.max(0.18, (startY - ty) / H);
        const horizOffset = W * rnd(0.1, 0.28) * heightFrac;
        startX = Math.max(W * 0.04, Math.min(W * 0.96, tx + dir * horizOffset));
      }

      // Quadratic Bezier control point for natural angled parabolic climb
      const arcLean = (startX - tx) * rnd(0.12, 0.32) + rnd(-0.025, 0.025) * W;
      const ctrlX = (startX + tx) * 0.5 - arcLean;
      const ctrlY = startY + (ty - startY) * rnd(0.6, 0.78);

      const dxN = (tx - startX) / Math.max(W, 1);
      const dyN = (startY - ty) / Math.max(H, 1);
      const pathLen = Math.hypot(dxN, dyN);
      const dur = o.dur || Math.max(0.5, Math.min(1.45, 0.44 + pathLen * 0.92));
      const kind = o.kind || pickKind();
      const size = (o.sizeScale || 1) * shellSize();

      if (ty > startY - 40 * DPR || rockets.length >= MAX_ROCKETS) {
        explode(tx, ty, kind, size * (rockets.length >= MAX_ROCKETS ? 0.85 : 0.72), o.soundScale || 0.9);
        ensureLoop();
        return;
      }

      rockets.push({
        x0: startX,
        y0: startY,
        cx: ctrlX,
        cy: ctrlY,
        tx,
        ty,
        t: 0,
        dur,
        kind,
        size,
        soundScale: o.soundScale || 1,
        ph: Math.random() * 6.28,
        x: startX,
        y: startY,
        px: startX,
        py: startY,
        trailX: new Float32Array([startX, startX, startX, startX, startX, startX]),
        trailY: new Float32Array([startY, startY, startY, startY, startY, startY]),
      });
      pushLight({ x: startX, y: startY, i: 0.42, age: 0, dur: 0.3, r: H * 0.16, rgb: '255,195,120' });
      whoosh(dur);
      ensureLoop();
    }

    function burstAt(clientX, clientY, scale = 0.55) {
      unlockAudio();
      const x = Math.max(W * 0.04, Math.min(W * 0.96, clientX * DPR));
      const y = Math.max(H * 0.06, Math.min(H * 0.88, clientY * DPR));
      explode(x, y, pickKind(), shellSize() * scale, Math.max(0.35, scale));
      ensureLoop();
    }

    function fountain(clientX, dur) {
      const x = typeof clientX === 'number' ? clientX * DPR : rnd(0.08, 0.92) * W;
      if (fountains.length >= MAX_FOUNTAINS) {
        // Refresh the oldest fountain instead of stacking duplicate fountains at once
        const oldest = fountains.reduce((a, b) => (a.dur - a.age < b.dur - b.age ? a : b));
        oldest.age = 0;
        oldest.dur = dur || 2.8;
        oldest.pal = FOUNTAIN_PALS[(Math.random() * FOUNTAIN_PALS.length) | 0];
        ensureLoop();
        return;
      }
      fountains.push({
        x,
        age: 0,
        dur: dur || rnd(2.2, 3.2),
        acc: 0,
        pal: FOUNTAIN_PALS[(Math.random() * FOUNTAIN_PALS.length) | 0],
      });
      ensureLoop();
    }

    function salvo(count = 3) {
      unlockAudio();
      for (let i = 0; i < count; i++) {
        const tier = HEIGHT_TIERS[i % HEIGHT_TIERS.length];
        queue.push({
          t: i * 0.2,
          fn: () => {
            const targetX = window.innerWidth * (0.14 + (0.72 * (i + rnd(0.15, 0.85))) / Math.max(1, count));
            const targetY = window.innerHeight * rnd(tier.min, tier.max);
            const rackX = window.innerWidth * (0.5 + (i % 2 === 0 ? -1 : 1) * rnd(0.08, 0.32));
            launchAt(targetX, targetY, {
              startX: rackX,
              sizeScale: rnd(tier.scale[0], tier.scale[1]),
            });
          },
        });
      }
      ensureLoop();
    }

    function finale() {
      unlockAudio();
      const nowMs = performance.now();
      if (nowMs - lastFinaleAt < 260) return;
      lastFinaleAt = nowMs;

      const racks = [0.16, 0.34, 0.5, 0.66, 0.84];
      const existingRockets = queue.filter((q) => q.isRocket).length;
      const busy = existingRockets > 0 || rockets.length >= (isMobile() ? 4 : 6);
      const desiredCount = reduced ? 6 : isMobile() ? (busy ? 4 : 9) : busy ? 6 : 14;
      const room = Math.max(0, MAX_QUEUED - existingRockets);
      const total = Math.min(desiredCount, room);

      let tailTime = 0;
      for (let i = 0; i < queue.length; i++) {
        if (queue[i].isRocket && queue[i].t > tailTime) tailTime = queue[i].t;
      }
      const startOffset = busy ? Math.min(tailTime + 0.24, 2.2) : 0;
      const step = busy ? 0.26 : 0.23;

      for (let i = 0; i < total; i++) {
        const seq = finaleSeq++;
        const tier = HEIGHT_TIERS[(seq + Math.floor(seq / 3)) % HEIGHT_TIERS.length];
        const rackFrac = racks[seq % racks.length];
        queue.push({
          t: startOffset + i * step + Math.random() * 0.08,
          isRocket: true,
          fn: () => {
            // Mix crossfire diagonals (left mortar -> right sky, right mortar -> left sky) and vertical fans
            const fanDir = seq % 3 === 0 ? 1 : seq % 3 === 1 ? -1 : 0;
            const targetFrac = Math.max(0.07, Math.min(0.93, rackFrac + fanDir * rnd(0.12, 0.28) + rnd(-0.07, 0.07)));
            const isHighWillow = tier === HEIGHT_TIERS[0] && seq % 4 === 0;
            launchAt(
              targetFrac * window.innerWidth,
              rnd(tier.min, tier.max) * window.innerHeight,
              {
                startX: rackFrac * window.innerWidth,
                kind: isHighWillow ? 'willow' : undefined,
                sizeScale: rnd(tier.scale[0], tier.scale[1]),
                soundScale: 0.76,
              }
            );
          },
        });
      }

      // Only spawn ground fountains if not already at capacity (refresh if busy)
      const fountainCount = reduced ? 2 : isMobile() ? 3 : 5;
      const pendingFountains = queue.filter((q) => q.isFountain).length;
      if (fountains.length === 0 && pendingFountains === 0) {
        for (let i = 0; i < fountainCount; i++) {
          queue.push({
            t: i * 0.34,
            isFountain: true,
            fn: () => fountain(window.innerWidth * (0.1 + (0.8 * i) / Math.max(1, fountainCount - 1)), 3.2),
          });
        }
      } else {
        fountains.forEach((f) => {
          f.age = Math.min(f.age, f.dur * 0.25);
        });
      }
      ensureLoop();
    }

    /* ---------- main render loop ---------- */
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;

      for (let i = queue.length - 1; i >= 0; i--) {
        queue[i].t -= dt;
        if (queue[i].t <= 0) {
          const q = queue[i];
          queue.splice(i, 1);
          q.fn();
        }
      }

      // Clear streak buffer cleanly EVERY frame (eliminates 8-bit destination-out ghost residue!)
      fx.globalCompositeOperation = 'source-over';
      fx.clearRect(0, 0, W, H);
      fx.globalCompositeOperation = 'lighter';
      fx.lineCap = 'round';

      // Rockets climbing along curved angled trajectories with tapered comet tails
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.t += dt;
        const k = Math.min(r.t / r.dur, 1);
        const e = 1 - Math.pow(1 - k, 1.9);
        const inv = 1 - e;
        r.px = r.x;
        r.py = r.y;
        const wobble = Math.sin(r.t * 14 + r.ph) * 2.2 * DPR * (1 - k);
        r.x = inv * inv * r.x0 + 2 * inv * e * r.cx + e * e * r.tx + wobble;
        r.y = inv * inv * r.y0 + 2 * inv * e * r.cy + e * e * r.ty;

        for (let s = r.trailX.length - 1; s > 0; s--) {
          r.trailX[s] = r.trailX[s - 1];
          r.trailY[s] = r.trailY[s - 1];
        }
        r.trailX[0] = r.x;
        r.trailY[0] = r.y;

        // Draw smooth tapered ascending rocket trail
        for (let s = 0; s < r.trailX.length - 1; s++) {
          const frac = 1 - s / (r.trailX.length - 1);
          fx.strokeStyle = 'rgba(255,198,118,' + (frac * 0.72).toFixed(3) + ')';
          fx.lineWidth = Math.max(0.8, 2.8 * DPR * frac);
          fx.beginPath();
          fx.moveTo(r.trailX[s], r.trailY[s]);
          fx.lineTo(r.trailX[s + 1], r.trailY[s + 1]);
          fx.stroke();
        }

        // Trailing ember sparks drifting off the rocket tail
        const txDir = r.x - r.px;
        const tyDir = r.y - r.py;
        const tLen = Math.max(0.001, Math.hypot(txDir, tyDir));
        for (let j = 0; j < 4; j++) {
          if (parts.length > MAXP * 0.82) break;
          P({
            x: r.x - (txDir / tLen) * rnd(0, 6) * DPR + rnd(-1.5, 1.5) * DPR,
            y: r.y - (tyDir / tLen) * rnd(0, 6) * DPR + rnd(-1.5, 1.5) * DPR,
            vx: -(txDir / tLen) * rnd(25, 65) * DPR + rnd(-22, 22) * DPR,
            vy: -(tyDir / tLen) * rnd(25, 65) * DPR + rnd(20, 60) * DPR,
            g: 150 * DPR,
            drag: 0.65,
            life: rnd(0.32, 0.65),
            w: 1.15 * DPR,
            stops: EMBER,
            fade: 0.25,
            ambient: true,
          });
        }

        fx.fillStyle = 'rgba(255,244,214,0.98)';
        fx.beginPath();
        fx.arc(r.x, r.y, 2.3 * DPR, 0, 6.283);
        fx.fill();
        fx.fillStyle = 'rgba(255,155,75,0.28)';
        fx.beginPath();
        fx.arc(r.x, r.y, 8 * DPR, 0, 6.283);
        fx.fill();

        if (k >= 1) {
          explode(r.x, r.y, r.kind, r.size, r.soundScale);
          rockets.splice(i, 1);
        }
      }

      // Ground fountains (colorful!)
      for (let i = fountains.length - 1; i >= 0; i--) {
        const f = fountains[i];
        f.age += dt;
        if (f.age > f.dur) {
          fountains.splice(i, 1);
          continue;
        }
        f.acc += 135 * dt;
        while (f.acc >= 1) {
          f.acc -= 1;
          if (parts.length > MAXP * 0.72) {
            f.acc = 0;
            break;
          }
          const a = -Math.PI / 2 + rnd(-0.28, 0.28);
          const sp = H * rnd(0.36, 0.58);
          P({
            x: f.x + rnd(-3, 3) * DPR,
            y: H * 0.985,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            g: H * 0.92,
            drag: 0.3,
            life: rnd(0.85, 1.45),
            w: 1.3 * DPR,
            stops: f.pal,
            fade: 0.5,
            ambient: true,
          });
        }
      }

      // Particles: ballistic physics + streaking trails
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.age += dt;
        if (p.age >= p.life) {
          parts[i] = parts[parts.length - 1];
          parts.pop();
          continue;
        }
        const dr = Math.exp(-p.drag * dt);
        p.vx *= dr;
        p.vy *= dr;
        p.vy += p.g * dt;
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const k = p.age / p.life;
        let a = k < p.fade ? 1 : 1 - (k - p.fade) / (1 - p.fade);
        a *= 0.8 + 0.2 * Math.random();
        if (p.strobe) a *= Math.sin(p.age * 26 + p.ph) > 0.1 ? 1 : 0.12;
        if (a < 0.03) continue;

        const c = pal(p.stops, k);
        const col = (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0);
        const lw = p.w * (0.55 + 0.45 * (1 - k));
        // Clean velocity-based multi-segment streak (zero buffer residue when particle expires!)
        const trailDur = p.tail ? 0.24 : 0.14;
        const backX = p.x - p.vx * trailDur;
        const backY = p.y - p.vy * trailDur + 0.5 * p.g * trailDur * trailDur;
        const midX = (p.x + backX) * 0.5;
        const midY = (p.y + backY) * 0.5;

        // Tail segment (softly fades to transparent)
        fx.lineWidth = lw * 0.58;
        fx.strokeStyle = 'rgba(' + col + ',' + (((a * 32) | 0) / 100) + ')';
        fx.beginPath();
        fx.moveTo(backX, backY);
        fx.lineTo(midX, midY);
        fx.stroke();

        // Bright head streak
        fx.lineWidth = lw;
        fx.strokeStyle = 'rgba(' + col + ',' + (((a * 100) | 0) / 100) + ')';
        fx.beginPath();
        fx.moveTo(midX, midY);
        fx.lineTo(p.x, p.y);
        fx.stroke();

        if (p.glow && k < 0.58 && !(isMobile() && parts.length > 900)) {
          fx.lineWidth = lw * 2.9;
          fx.strokeStyle = 'rgba(' + col + ',' + (((a * 14) | 0) / 100) + ')';
          fx.beginPath();
          fx.moveTo(midX, midY);
          fx.lineTo(p.x, p.y);
          fx.stroke();
        }
        if (p.tail && k < 0.72 && parts.length < MAXP * 0.78 && Math.random() < p.tail * dt * 60) {
          P({
            x: p.x,
            y: p.y,
            vx: p.vx * 0.08 + rnd(-10, 10) * DPR,
            vy: p.vy * 0.08 + rnd(-10, 10) * DPR,
            g: 110 * DPR,
            drag: 1.2,
            life: rnd(0.45, 0.9),
            w: 1 * DPR,
            stops: EMBER,
            fade: 0.35,
            ambient: true,
          });
        }
      }

      // Bloom downscale (always clear first so bloom never retains ghost halos)
      bctx.globalCompositeOperation = 'source-over';
      bctx.clearRect(0, 0, bloomc.width, bloomc.height);
      bctx.drawImage(fxc, 0, 0, bloomc.width, bloomc.height);

      // Compose cleanly on transparent background (keeps night sky, stars, moon & cards visible)
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      shake *= Math.exp(-dt * 9);
      if (shake > 0.05) {
        ctx.translate(rnd(-shake, shake), rnd(-shake, shake));
      }

      ctx.globalCompositeOperation = 'lighter';

      // Sky flash glows colored to shell palette
      for (let i = lights.length - 1; i >= 0; i--) {
        const l = lights[i];
        l.age += dt;
        const k = l.age / l.dur;
        if (k >= 1) {
          lights.splice(i, 1);
          continue;
        }
        const a = Math.min(0.45, 0.25 * l.i * (1 - k) * (1 - k));
        const rgb = l.rgb || '255,205,140';
        const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
        g.addColorStop(0, 'rgba(' + rgb + ',' + a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
      }

      // Fountain base glow
      for (const f of fountains) {
        const fade = Math.min(1, (f.dur - f.age) / 0.5);
        const rr = H * 0.2;
        const col = pal(f.pal, 0.35);
        const rgb = (col[0] | 0) + ',' + (col[1] | 0) + ',' + (col[2] | 0);
        const g = ctx.createRadialGradient(f.x, H * 0.985, 0, f.x, H * 0.985, rr);
        g.addColorStop(0, 'rgba(' + rgb + ',' + (0.24 * fade).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + rgb + ',0)');
        ctx.fillStyle = g;
        ctx.fillRect(f.x - rr, H * 0.985 - rr, rr * 2, rr * 2);
      }

      // Lit smoke puffs illuminated ONLY by active nearby burst flashes (zero lingering shadow!)
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.age += dt;
        if (p.age >= p.life) {
          puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.r += p.gr * dt;
        let L = 0;
        for (const l of lights) {
          const k = l.age / l.dur;
          if (k >= 1) continue;
          L +=
            l.i *
            Math.pow(1 - k, 1.5) *
            Math.exp(-Math.hypot(p.x - l.x, p.y - l.y) / (l.r * 1.2));
        }
        if (L <= 0.01) continue;
        const lf = Math.min(1, p.age / 0.5) * (1 - p.age / p.life);
        ctx.globalAlpha = Math.min(0.28, L * 0.3) * lf;
        ctx.drawImage(p.sp, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      ctx.globalAlpha = 1;

      ctx.drawImage(fxc, 0, 0);
      ctx.globalAlpha = 0.92;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bloomc, 0, 0, W, H);
      ctx.globalAlpha = 1;

      const isIdle =
        !queue.length &&
        !rockets.length &&
        !fountains.length &&
        !parts.length &&
        !lights.length &&
        !puffs.length;

      if (isIdle) {
        blankFrames += 1;
        if (blankFrames > 2) {
          fx.clearRect(0, 0, W, H);
          bctx.clearRect(0, 0, bloomc.width, bloomc.height);
          ctx.clearRect(0, 0, W, H);
          rafId = 0;
          return;
        }
      } else {
        blankFrames = 0;
      }

      rafId = requestAnimationFrame(frame);
    }

    return {
      launchAt,
      burstAt,
      fountain,
      salvo,
      finale,
      unlockAudio,
      setSoundEnabled,
    };
  }

  global.FirecrackerEffect = FirecrackerEffect;
})(window);
