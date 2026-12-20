/*
 * winter-scene.js — Painted Winter Snow Scene background with natural
 * snow accumulation & interactive cursor/touch blow-off on tree boughs.
 * Works cleanly behind cards, snow-effect.js, and firecracker-effect.js.
 */
(function (global) {
  /* ============ DAY & NIGHT WINTER PALETTES ============ */
  const DAY_CFG = {
    isNight: false,
    sky: ['#a6c6e6', '#d5e6f6', '#f4f9fd'],
    haze: '#e2eef9',
    mistPeak: '#ffffff',
    sun: { x: 0.68, y: 0.14 },
    mountains: [
      { base: 0.60, amp: 0.24, freq: 2.0, seed: 3, rock: ['#8aa4c2', '#b4cae0'], haze: 0.62, line: 0.28 },
      { base: 0.63, amp: 0.15, freq: 3.4, seed: 11, rock: ['#6f8fb0', '#9db8d2'], haze: 0.48, line: 0.42 },
    ],
    mountainSnow: ['#b4c9e0', '#ffffff'],
    forest: { dark: '#1b4560', mid: '#2f6a86', light: '#5a9cb6', frost: '#b4d6e6' },
    hero: { dark: '#08343b', mid: '#126469', light: '#2c9690', frost: '#a4d8d0' },
    snow: '#ffffff',
    snowMid: '#e2edf8',
    snowShade: '#94b3d1',
    bark: '#2d2420',
    barkLit: '#55443a',
    ground1: ['#f0f6fc', '#dfebf6'],
    ground2: ['#f6fafe', '#e3eef9'],
    ground3: ['#ffffff', '#e8f2fb'],
    ground4: ['#fbfdff', '#dceaf7'],
    mound: ['#ffffff', '#d6e6f5'],
    rippleLit: 'rgba(255,255,255,.55)',
    rippleShade: 'rgba(150,185,220,.18)',
    sparkleCol: '#ffffff',
    treeShadow: 'rgba(85,125,168,.24)',
    midShadow: 'rgba(110,145,180,.18)',
    ornaments: ['#c9301e', '#c9301e', '#d63a26', '#b32a1c', '#e8c9b8', '#d9b49c'],
    lights: '#ffd890',
    starOutline: '#8a7f63',
  };

  const NIGHT_CFG = {
    isNight: true,
    sky: ['#020814', '#08182e', '#132d4a'],
    haze: '#0f2339',
    mistPeak: '#203c5a',
    moon: { x: 0.74, y: 0.16 },
    mountains: [
      { base: 0.60, amp: 0.24, freq: 2.0, seed: 3, rock: ['#102035', '#213851'], haze: 0.50, line: 0.28 },
      { base: 0.63, amp: 0.15, freq: 3.4, seed: 11, rock: ['#0b192b', '#192d44'], haze: 0.36, line: 0.42 },
    ],
    mountainSnow: ['#5c7fa3', '#cde2f7'],
    forest: { dark: '#061d29', mid: '#103447', light: '#245e75', frost: '#84b0cc' },
    hero: { dark: '#06262c', mid: '#0e4c53', light: '#227c7b', frost: '#8ab8c8' },
    snow: '#d6e6f6',
    snowMid: '#86a5c6',
    snowShade: '#2e4c6b',
    bark: '#15100e',
    barkLit: '#3a2c22',
    ground1: ['#1d354f', '#102236'],
    ground2: ['#274361', '#152b42'],
    ground3: ['#385778', '#1b334c'],
    ground4: ['#4a6b8e', '#193048'],
    mound: ['#6b8eb2', '#26415e'],
    rippleLit: 'rgba(205,230,255,.32)',
    rippleShade: 'rgba(12,28,48,.34)',
    sparkleCol: '#d9ecff',
    treeShadow: 'rgba(6,16,28,.46)',
    midShadow: 'rgba(8,20,34,.36)',
    ornaments: ['#c9301e', '#c9301e', '#e0422b', '#ad2719', '#f0cfba', '#deb698'],
    lights: '#ffcf72',
    starOutline: '#c9a65e',
  };
  /* ======================================================= */

  function WinterScene(options) {
    const opts = options || {};
    let mode = opts.initialMode === 'night' ? 'night' : 'day';
    let CFG = mode === 'night' ? NIGHT_CFG : DAY_CFG;

    const bgc = document.createElement('canvas');
    bgc.id = 'winterBgCanvas';
    bgc.setAttribute('aria-hidden', 'true');
    bgc.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;';

    const fxc = document.createElement('canvas');
    fxc.id = 'winterFxCanvas';
    fxc.setAttribute('aria-hidden', 'true');
    fxc.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';

    document.body.prepend(fxc);
    document.body.prepend(bgc);

    const b = bgc.getContext('2d');
    const f = fxc.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 700;
    const TAU = Math.PI * 2;
    const hasFilter = typeof b.filter === 'string';
    const needleSegs = [[], [], [], [], []];
    const lc = document.createElement('canvas');
    const lx = lc.getContext('2d');
    const tc = document.createElement('canvas');
    const tx = tc.getContext('2d');

    let W = 0;
    let H = 0;
    let lastW = 0;
    let lastH = 0;
    let R = null;
    let dpr = 1;
    let lights = [];
    let nightStars = [];
    let treeShelves = [];
    let puffs = [];
    let rafId = 0;
    let idleTimer = 0;
    let lastTs = 0;

    /* ---- helpers ---- */
    const rng = (s) => () => {
      s |= 0;
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const noise1 = (seed) => {
      const r = rng(seed);
      const p = Array.from({ length: 256 }, r);
      return (x) => {
        const i = Math.floor(x);
        const q = x - i;
        const s = q * q * (3 - 2 * q);
        return p[i & 255] * (1 - s) + p[(i + 1) & 255] * s;
      };
    };
    const fbm = (n, x, o = 4) => {
      let a = 0.5;
      let s = 0;
      let fr = 1;
      for (let i = 0; i < o; i++) {
        s += a * n(x * fr + i * 17);
        a *= 0.5;
        fr *= 2;
      }
      return s;
    };
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const mix = (a, c, t) => {
      const A = hex(a);
      const B = hex(c);
      return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join()})`;
    };
    const rgba = (h, a) => `rgba(${hex(h)},${a})`;
    const rgbMix = (A, B, t) => [
      Math.round(A[0] + (B[0] - A[0]) * t),
      Math.round(A[1] + (B[1] - A[1]) * t),
      Math.round(A[2] + (B[2] - A[2]) * t),
    ];
    const rgbStr = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
    const pal = (base, t) => {
      const hz = hex(CFG.haze);
      const dk = hex(base.dark);
      const deepBase = rgbMix(dk, [4, 20, 30], 0.48);
      return {
        deep: rgbStr(rgbMix(deepBase, hz, t)),
        dark: mix(base.dark, CFG.haze, t),
        mid: mix(base.mid, CFG.haze, t),
        light: mix(base.light, CFG.haze, t),
        frost: mix(base.frost, CFG.haze, t * 0.5),
        bark: mix(CFG.bark, CFG.haze, t * 0.88),
        barkLit: mix(CFG.barkLit, CFG.haze, t * 0.8),
        snow: mix(CFG.snow, CFG.haze, t * 0.22),
        snowMid: mix(CFG.snowMid, CFG.haze, t * 0.48),
        shade: mix(CFG.snowShade, CFG.haze, t * 0.68),
      };
    };

    /* ---- soft mountains ---- */
    function mountain(o) {
      const base = o.base * H;
      const amp = o.amp * H;
      const n = noise1(o.seed);
      const m = noise1(o.seed + 50);
      const step = 2;
      const N = Math.ceil(W / step) + 1;
      const ys = [];
      for (let i = 0; i < N; i++) {
        const u = ((i * step) / W) * o.freq;
        let h = 0;
        let a = 0.55;
        let fr = 1;
        let s = 0;
        for (let k = 0; k < 6; k++) {
          const v = 1 - Math.abs(2 * n(u * fr + k * 13.7) - 1);
          h += a * v * v;
          s += a;
          a *= 0.5;
          fr *= 2.1;
        }
        ys.push(Math.max(H * 0.16, base - amp * (h / s) * 1.3 * (0.55 + 0.9 * n(u * 0.35 + 90))));
      }
      const top = Math.min(...ys);
      const poly = () => {
        b.beginPath();
        b.moveTo(0, H);
        ys.forEach((y, i) => b.lineTo(i * step, y));
        b.lineTo(W, H);
        b.closePath();
      };
      let g = b.createLinearGradient(0, top, 0, base + amp * 0.2);
      g.addColorStop(0, o.rock[0]);
      g.addColorStop(1, o.rock[1]);
      b.fillStyle = g;
      poly();
      b.fill();
      const line = base - amp * o.line;
      const c0 = hex(CFG.mountainSnow[0]);
      const c1 = hex(CFG.mountainSnow[1]);
      const dr = c1[0] - c0[0];
      const dg = c1[1] - c0[1];
      const db = c1[2] - c0[2];
      for (let i = 1; i < N - 1; i++) {
        const y = ys[i];
        const above = line - y;
        if (above <= 0) continue;
        const slope = (ys[i + 1] - ys[i - 1]) / (2 * step);
        const lit = Math.max(0, Math.min(1, 0.5 - slope * 0.35));
        const d = Math.min(above * (0.5 + 1.1 * m(i * 0.07) + 0.5 * m(i * 0.31)), amp * 0.9);
        b.fillStyle = `rgb(${Math.round(c0[0] + dr * lit)},${Math.round(c0[1] + dg * lit)},${Math.round(c0[2] + db * lit)})`;
        b.globalAlpha = 1;
        b.fillRect(i * step, y, step, d * 0.55);
        b.globalAlpha = 0.7;
        b.fillRect(i * step, y + d * 0.55, step, d * 0.25);
        b.globalAlpha = 0.35;
        b.fillRect(i * step, y + d * 0.8, step, d * 0.2);
      }
      b.globalAlpha = 1;
      g = b.createLinearGradient(0, top, 0, base + amp * 0.2);
      g.addColorStop(0, rgba(CFG.haze, o.haze * 0.45));
      g.addColorStop(1, rgba(CFG.haze, Math.min(1, o.haze + 0.45)));
      b.fillStyle = g;
      poly();
      b.fill();
    }

    function mist(yc, hh, a) {
      const y0 = (yc - hh) * H;
      const y1 = (yc + hh) * H;
      const g = b.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, rgba(CFG.haze, 0));
      g.addColorStop(0.5, rgba(CFG.mistPeak, a));
      g.addColorStop(1, rgba(CFG.haze, 0));
      b.fillStyle = g;
      b.fillRect(0, y0, W, y1 - y0);
    }

    const G = (base, amp, seed, freq) => {
      const n = noise1(seed);
      return (x) => base * H - amp * H * fbm(n, (x / W) * freq);
    };
    function ground(fn, c) {
      b.beginPath();
      b.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) b.lineTo(x, fn(x));
      b.lineTo(W, H);
      b.closePath();
      const g = b.createLinearGradient(0, H * 0.5, 0, H);
      g.addColorStop(0, c[0]);
      g.addColorStop(1, c[1]);
      b.fillStyle = g;
      b.fill();
    }

    /* ---- realistic Alpine fir / Norway spruce renderer ---- */
    function snowCap(ctx, pts, thickness, c, startIdx, endIdx, jitter) {
      const cnt = endIdx - startIdx;
      if (cnt < 2) return;
      const top = [];
      const bot = [];
      for (let i = startIdx; i <= endIdx; i++) {
        const p = pts[i];
        const u = (i - startIdx) / cnt;
        const bell = Math.pow(Math.sin(u * Math.PI), 0.72);
        const wave = 0.68 + 0.32 * Math.sin(u * Math.PI * (2.2 + jitter * 1.8) + jitter * 5.3);
        const clump = 0.82 + 0.18 * Math.cos(u * 13 + jitter * 7.1);
        const r = thickness * (0.16 + 0.88 * bell) * wave * clump;
        top.push(p[0], p[1] - r * 1.05);
        bot.push(p[0], p[1] + r * (0.22 + 0.18 * Math.sin(u * 11 + jitter * 3.7)));
      }
      const fillSoft = (yOff, scaleTop, xOff) => {
        ctx.beginPath();
        const last = top.length - 2;
        ctx.moveTo(bot[0] + xOff, bot[1] + yOff);
        for (let i = 0; i <= last; i += 2) {
          const tx = top[i] + xOff;
          const ty = bot[i + 1] + (top[i + 1] - bot[i + 1]) * scaleTop + yOff;
          if (i === 0) ctx.lineTo(tx, ty);
          else {
            const px = top[i - 2] + xOff;
            const py = bot[i - 1] + (top[i - 1] - bot[i - 1]) * scaleTop + yOff;
            ctx.quadraticCurveTo(px, py, (px + tx) * 0.5, (py + ty) * 0.5);
          }
        }
        ctx.lineTo(bot[last] + xOff, bot[last + 1] + yOff);
        for (let i = last - 2; i >= 0; i -= 2) {
          const bx = bot[i] + xOff;
          const by = bot[i + 1] + yOff;
          const nx = bot[i + 2] + xOff;
          const ny = bot[i + 3] + yOff;
          ctx.quadraticCurveTo(nx, ny, (nx + bx) * 0.5, (ny + by) * 0.5);
        }
        ctx.closePath();
        ctx.fill();
      };
      ctx.fillStyle = c.shade;
      fillSoft(thickness * 0.26, 0.58, -thickness * 0.05);
      ctx.fillStyle = c.snowMid;
      fillSoft(0, 0.92, 0);
      ctx.fillStyle = c.snow;
      fillSoft(-thickness * 0.07, 0.98, thickness * 0.06);
    }

    function addNeedles(px, py, tx, ty, dirX, count, nl, q, isSunSide, detail, frontBias, snowDust) {
      const baseAng = Math.atan2(ty, tx);
      const spread = detail === 'hero' ? 1.25 : 1.1;
      for (let j = 0; j < count; j++) {
        const side = j % 2 === 0 ? 1 : -1;
        const ang = baseAng + side * (0.15 + spread * Math.pow(R(), 0.82)) + (R() - 0.5) * 0.28;
        const L = nl * (0.48 + 0.88 * R()) * (1 - q * 0.25);
        const up = -Math.sin(ang);
        const tone = R() + (isSunSide ? 0.2 : -0.14) + up * 0.28 + frontBias * 0.14 - (1 - q) * 0.1;
        let k = tone < 0.25 ? 0 : tone < 0.52 ? 1 : tone < 0.8 ? 2 : 3;
        if (snowDust > 0 && up > 0.18 && R() < snowDust) k = 4;
        else if (R() < (detail === 'hero' ? 0.035 : 0.08) && (up > -0.05 || isSunSide)) k = 4;
        needleSegs[k].push(px, py, px + Math.cos(ang) * L, py + Math.sin(ang) * L);
      }
    }

    function flushNeedles(ctx, cols, lw, cap) {
      ctx.lineWidth = lw;
      ctx.lineCap = cap;
      for (let k = 0; k < 5; k++) {
        const seg = needleSegs[k];
        if (!seg.length) continue;
        ctx.strokeStyle = cols[k];
        ctx.beginPath();
        for (let j = 0; j < seg.length; j += 4) {
          ctx.moveTo(seg[j], seg[j + 1]);
          ctx.lineTo(seg[j + 2], seg[j + 3]);
        }
        ctx.stroke();
        seg.length = 0;
      }
    }

    function registerTreeShelf(pts, startIdx, endIdx, c, maxCap, softAlpha) {
      const cnt = endIdx - startIdx + 1;
      if (cnt < 3) return;
      const xs = new Float32Array(cnt);
      const ys = new Float32Array(cnt);
      const heights = new Float32Array(cnt);
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      const seed = R() * 10;

      for (let i = 0; i < cnt; i++) {
        const p = pts[startIdx + i];
        xs[i] = p[0];
        ys[i] = p[1];
        if (p[0] < minX) minX = p[0];
        if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1];
        if (p[1] > maxY) maxY = p[1];
        const u = i / (cnt - 1);
        const bell = Math.pow(Math.sin(u * Math.PI), 0.72);
        const baseDepth = Math.min(maxCap * 0.42, 1.8 + maxCap * 0.24);
        heights[i] = Math.max(0.8, baseDepth * bell * (0.88 + 0.28 * Math.sin(u * 5 + seed)));
      }
      treeShelves.push({
        xs,
        ys,
        h: heights,
        minX,
        maxX,
        minY,
        maxY,
        maxCap,
        alpha: softAlpha,
        shade: c.shade,
        snowMid: c.snowMid,
        snow: c.snow,
      });
    }

    function fir(x, by, h, c, o = {}, ctx = b) {
      const detail = o.detail || 'mid';
      const isFar = detail === 'far';
      const isHero = detail === 'hero';
      const maxW = h * (o.wr || 0.25);
      const top = by - h;
      const sn = o.snow ?? 0.88;
      const dens = o.dens || 1;
      const cols = [c.deep, c.dark, c.mid, c.light, c.frost];
      const lean = (R() - 0.5) * h * (isHero ? 0.008 : 0.026);
      const bowAmt = (R() - 0.5) * h * (isHero ? 0.006 : 0.018);
      const cxAt = (t) => x + lean * (1 - t) + bowAmt * Math.sin(t * Math.PI);
      const env = (t) => Math.pow(t, 0.82) * (0.68 + 0.32 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5));
      const needleCap = isHero ? 'round' : 'butt';
      const lw = isHero ? Math.max(0.9, h * 0.0023) : isFar ? Math.max(1.1, h * 0.016) : Math.max(0.95, h * 0.0036);
      const nl = h * (isHero ? 0.028 : isFar ? 0.046 : 0.036);
      const baseThick = Math.max(isFar ? 2.0 : 2.5, h * (isHero ? 0.015 : 0.016));
      const yFloor = by + h * (isHero ? 0.01 : 0.004);

      if (!isFar) {
        ctx.fillStyle = isHero ? CFG.treeShadow : CFG.midShadow;
        ctx.beginPath();
        ctx.ellipse(x - h * 0.035, by + h * 0.006, maxW * (isHero ? 0.92 : 0.72), h * 0.026, 0, 0, TAU);
        ctx.fill();
      }

      const trunkTopY = top + h * (isHero ? 0.14 : 0.12);
      const trunkW0 = h * (isHero ? 0.005 : 0.006);
      const trunkW1 = h * (isHero ? 0.02 : 0.018);
      const bxBase = cxAt(1);
      const txTop = cxAt(0.14);
      ctx.fillStyle = c.bark;
      ctx.beginPath();
      ctx.moveTo(txTop - trunkW0, trunkTopY);
      ctx.lineTo(txTop + trunkW0, trunkTopY);
      ctx.lineTo(bxBase + trunkW1, by + h * 0.006);
      ctx.lineTo(bxBase - trunkW1, by + h * 0.006);
      ctx.closePath();
      ctx.fill();
      if (!isFar) {
        ctx.fillStyle = c.barkLit;
        ctx.beginPath();
        ctx.moveTo(txTop + trunkW0 * 0.1, trunkTopY);
        ctx.lineTo(txTop + trunkW0, trunkTopY);
        ctx.lineTo(bxBase + trunkW1, by + h * 0.006);
        ctx.lineTo(bxBase + trunkW1 * 0.15, by + h * 0.006);
        ctx.closePath();
        ctx.fill();
      }

      const coreSteps = isFar ? 14 : 26;
      ctx.fillStyle = c.deep;
      ctx.beginPath();
      ctx.moveTo(cxAt(0), top - h * 0.01);
      for (let i = 1; i <= coreSteps; i++) {
        const t = i / coreSteps;
        const baseTaper = t > 0.8 ? Math.max(0.08, 1 - ((t - 0.8) / 0.2) * 0.9) : 1;
        const bulge = (i % 2 === 0 ? 0.54 + 0.22 * R() : 0.32 + 0.18 * R()) * baseTaper;
        const w = maxW * env(t) * bulge;
        ctx.lineTo(cxAt(t) + w, top + Math.min(0.88, t * 0.92) * h);
      }
      ctx.lineTo(cxAt(0.88), top + h * 0.89);
      for (let i = coreSteps; i >= 1; i--) {
        const t = i / coreSteps;
        const baseTaper = t > 0.8 ? Math.max(0.08, 1 - ((t - 0.8) / 0.2) * 0.9) : 1;
        const bulge = (i % 2 === 0 ? 0.54 + 0.22 * R() : 0.32 + 0.18 * R()) * baseTaper;
        const w = maxW * env(t) * bulge;
        ctx.lineTo(cxAt(t) - w, top + Math.min(0.88, t * 0.92) * h);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = c.dark;
      ctx.lineWidth = Math.max(1.2, h * 0.005);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cxAt(0.04), top + h * 0.04);
      ctx.lineTo(cxAt(0), top - h * 0.025);
      ctx.stroke();
      if (!isFar) {
        const tipX = cxAt(0);
        const tipY = top - h * 0.02;
        const tipN = isHero ? 20 : 12;
        for (let j = 0; j < tipN; j++) {
          const side = j % 2 ? 1 : -1;
          const yy = tipY + (j / tipN) * h * 0.065;
          const ang = -Math.PI * 0.5 + side * (0.5 + 0.6 * R());
          const len = h * (0.012 + 0.022 * R());
          needleSegs[side > 0 ? 3 : 1].push(tipX, yy, tipX + Math.cos(ang) * len, yy + Math.sin(ang) * len);
        }
        flushNeedles(ctx, cols, lw, needleCap);
      }

      const whorls = isFar
        ? Math.max(11, Math.min(18, Math.round(h / 8.5)))
        : isHero
          ? 32
          : Math.max(20, Math.min(34, Math.round(h / 15.5)));
      const snowDust = isHero ? 0.06 : sn * 0.2;

      const paintBough = (ox, oy, len, dirX, droop, lift, t, isFront, allowSpot, collectSnow) => {
        const rawY1 = oy + len * droop - len * lift;
        const y1 = Math.min(yFloor - h * 0.008, rawY1);
        const maxDrop = Math.max(0, y1 - oy);
        const x1 = ox + dirX * len;
        const cx1 = ox + dirX * len * 0.36;
        const cy1 = Math.min(yFloor - h * 0.005, oy + maxDrop * 0.38);
        const cx2 = ox + dirX * len * 0.72;
        const cy2 = Math.min(yFloor - h * 0.002, oy + maxDrop * 1.12 + len * lift * 0.15);
        const m = isFar
          ? Math.max(4, Math.round(len / 10))
          : isHero
            ? Math.max(6, Math.round(len / 8))
            : Math.max(5, Math.round(len / 9));
        const pts = [];
        for (let k = 0; k <= m; k++) {
          const q = k / m;
          const iq = 1 - q;
          const b0 = iq * iq * iq;
          const b1 = 3 * iq * iq * q;
          const b2 = 3 * iq * q * q;
          const b3 = q * q * q;
          const px = b0 * ox + b1 * cx1 + b2 * cx2 + b3 * x1;
          const py = Math.min(yFloor, b0 * oy + b1 * cy1 + b2 * cy2 + b3 * y1);
          const dx = 3 * iq * iq * (cx1 - ox) + 6 * iq * q * (cx2 - cx1) + 3 * q * q * (x1 - cx2);
          const dy = 3 * iq * iq * (cy1 - oy) + 6 * iq * q * (cy2 - cy1) + 3 * q * q * (y1 - cy2);
          pts.push([px, py, q, dx, dy]);
        }

        ctx.lineCap = 'round';
        for (let k = 0; k < m; k++) {
          const a = pts[k];
          const d = pts[k + 1];
          const q = a[2];
          ctx.strokeStyle = q < 0.5 ? c.deep : c.dark;
          ctx.lineWidth = Math.max(
            1.2,
            (isFar ? baseThick * 1.25 : baseThick * 0.95) * (1 - q * 0.78) * (isFront ? 0.85 : 1)
          );
          ctx.beginPath();
          ctx.moveTo(a[0], a[1] + 1);
          ctx.lineTo(d[0], d[1] + 1);
          ctx.stroke();
        }

        const isSun = dirX > 0 || (isFront && R() < 0.55);
        const frontBias = isFront ? 0.32 : 0;

        if (!isFar && len > h * 0.06) {
          const nnSub = isHero ? Math.max(5, Math.round((dens * h) / 160)) : Math.max(5, Math.round((dens * h) / 130));
          for (let k = 1; k < m - 1; k += 2) {
            if (R() < (isHero ? 0.22 : 0.24)) continue;
            const p = pts[k];
            const room = yFloor - p[1];
            if (room < h * 0.018) continue;
            const subLen = Math.min(room * 0.9, len * (0.2 + 0.22 * R()) * (1 - p[2] * 0.32));
            const sx0 = p[0];
            const sy0 = p[1] + 1;
            const sdx = dirX * subLen * (0.34 + 0.38 * R());
            const sdy = subLen * (0.68 + 0.32 * R());
            let prevX = sx0;
            let prevY = sy0;
            for (let r = 1; r <= 3; r++) {
              const u = r / 3;
              const curX = sx0 + sdx * u * u;
              const curY = Math.min(yFloor, sy0 + sdy * u);
              ctx.strokeStyle = c.deep;
              ctx.lineWidth = Math.max(0.8, baseThick * 0.32 * (1 - u * 0.65));
              ctx.beginPath();
              ctx.moveTo(prevX, prevY);
              ctx.lineTo(curX, curY);
              ctx.stroke();
              addNeedles(
                curX,
                curY,
                curX - prevX,
                curY - prevY,
                dirX,
                nnSub,
                nl * 0.84,
                p[2] + u * 0.22,
                isSun,
                detail,
                frontBias - 0.1,
                snowDust * 0.6
              );
              prevX = curX;
              prevY = curY;
            }
          }
        }

        const nnMain = isFar
          ? Math.max(5, Math.round(dens * 8))
          : isHero
            ? Math.max(8, Math.round((dens * h) / 68))
            : Math.max(7, Math.round((dens * h) / 62));
        for (let k = 0; k <= m; k++) {
          const [px, py, q, dx, dy] = pts[k];
          addNeedles(px, py, dx, dy, dirX, k === m ? Math.ceil(nnMain * 0.65) : nnMain, nl, q, isSun, detail, frontBias, snowDust);
        }
        flushNeedles(ctx, cols, lw, needleCap);

        if (R() < sn) {
          const thick = isHero
            ? Math.max(1.4, h * 0.006 + len * 0.018)
            : isFar
              ? Math.max(1.5, h * 0.02 + len * 0.05)
              : Math.max(2.0, h * 0.011 + len * 0.042);
          if (isHero) {
            const a = Math.max(1, Math.floor(m * (0.46 + 0.22 * R())));
            const d = Math.min(m, a + Math.max(2, Math.floor(m * 0.28)));
            snowCap(ctx, pts, thick, c, a, d, R());
          } else if (!isFar && m >= 5) {
            const rPick = R();
            if (rPick < 0.55 && m >= 6) {
              const mid = Math.floor(m * (0.38 + 0.24 * R()));
              snowCap(ctx, pts, thick, c, 0, Math.max(2, mid - 1), R());
              snowCap(ctx, pts, thick * 0.82, c, Math.min(m - 2, mid + 1), m, R());
            } else if (rPick < 0.82) {
              const start = Math.floor(m * (0.1 + 0.2 * R()));
              snowCap(ctx, pts, thick * 0.92, c, start, m, R());
            } else {
              snowCap(ctx, pts, thick, c, 0, Math.max(2, m - 1), R());
            }
          } else {
            const start = R() < 0.35 ? 1 : 0;
            snowCap(ctx, pts, thick, c, start, m, R());
          }
        }

        // Register curved bough shelves for live dynamic snow accumulation & blow-off
        if (collectSnow && o.collectSnow && !isFar && m >= 4) {
          const sStart = isHero ? Math.max(1, Math.floor(m * 0.28)) : 1;
          const sEnd = Math.min(m, isHero ? m : m - 1);
          const maxCap = Math.max(3.8, Math.min(9.5, h * (isHero ? 0.017 : 0.02)));
          registerTreeShelf(pts, sStart, sEnd, c, maxCap, isHero ? 0.94 : 0.82);
        }

        if (allowSpot && o.spots && t < 0.84 && R() < 0.72) {
          const p = pts[Math.max(1, Math.round(m * (0.26 + 0.68 * R())))];
          if (p[1] < by - h * 0.055) o.spots.push([p[0], p[1] + nl * 0.18, t, isFront ? 1 : 0]);
        }
      };

      const tMax = isHero ? 0.89 : 0.91;
      for (let i = 0; i < whorls; i++) {
        const baseT = 0.035 + (i / (whorls - 1)) * (tMax - 0.035);
        const t = Math.min(tMax, Math.max(0.02, baseT + (R() - 0.5) * (0.5 / whorls)));
        const y = top + t * h * 0.95;
        const txPos = cxAt(t);
        const reach = maxW * env(t) * (isHero ? 1.02 : 1.0);
        const skirtFade = t > 0.8 ? 0.94 + 0.12 * R() : 1;

        for (const s of [-1, 1]) {
          if (!isHero && R() < 0.07 && t < 0.8 && t > 0.18) continue;
          const len = reach * skirtFade * (0.76 + 0.44 * R());
          const droop = isHero
            ? (0.2 + 0.16 * R() + 0.12 * t) * (t > 0.74 ? 0.65 : 1)
            : (0.28 + 0.22 * R() + 0.14 * t) * (t > 0.78 ? 0.7 : 1);
          const lift = (isHero ? 0.07 : 0.13) + 0.08 * R();
          const collect = isHero ? i % 2 === 0 && t > 0.12 && t < 0.86 : i % 3 === 0 && t > 0.16 && t < 0.82;
          paintBough(txPos + s * h * 0.004, y + (R() - 0.5) * h * 0.012, len, s, droop, lift, t, false, true, collect);
        }

        if (!isFar && t > 0.09) {
          const fronts = isHero ? (t > 0.22 ? 2 : 1) : R() < 0.82 ? 1 : 0;
          for (let fi = 0; fi < fronts; fi++) {
            const sign = R() < 0.5 ? -1 : 1;
            const offX = sign * reach * (0.04 + 0.28 * R());
            const flen = reach * (0.28 + 0.38 * R()) * (isHero ? 1.05 : 0.95);
            const fdir = (R() < 0.5 ? -1 : 1) * (0.42 + 0.58 * R());
            const fdroop = (0.38 + 0.22 * R() + 0.1 * t) * (t > 0.72 ? 0.58 : 1);
            const collect = isHero && fi === 0 && i % 3 === 1 && t > 0.22;
            paintBough(txPos + offX, y + (R() - 0.5) * h * 0.014, flen, fdir, fdroop, 0.05 + 0.05 * R(), t, true, true, collect);
          }
        }
        if (isHero && t > 0.18 && t < 0.85 && i % 2 === 0) {
          const s = R() < 0.5 ? -1 : 1;
          const len = reach * (0.68 + 0.32 * R());
          const droop = (0.22 + 0.15 * R() + 0.12 * t) * (t > 0.72 ? 0.65 : 1);
          paintBough(txPos + s * h * 0.008, y + h * 0.008, len, s, droop, 0.09 + 0.06 * R(), t, false, R() < 0.7, false);
        }
      }
    }

    function drawBlurred(blur, drawFn) {
      const ls = blur >= 1.2 ? 1 : Math.min(dpr, 1.5);
      const pad = Math.ceil(blur * 3) + 2;
      const cw = Math.ceil((W + pad * 2) * ls);
      const ch = Math.ceil((H + pad * 2) * ls);
      const dw = cw / ls;
      const dh = ch / ls;
      if (lc.width !== cw || lc.height !== ch) {
        lc.width = cw;
        lc.height = ch;
      } else {
        lx.setTransform(1, 0, 0, 1, 0, 0);
        lx.clearRect(0, 0, cw, ch);
      }
      lx.setTransform(ls, 0, 0, ls, pad * ls, pad * ls);
      drawFn(lx);
      if (hasFilter) {
        if (tc.width !== cw || tc.height !== ch) {
          tc.width = cw;
          tc.height = ch;
        } else {
          tx.setTransform(1, 0, 0, 1, 0, 0);
          tx.clearRect(0, 0, cw, ch);
        }
        tx.filter = `blur(${(blur * ls).toFixed(2)}px)`;
        tx.drawImage(lc, 0, 0);
        tx.filter = 'none';
        b.drawImage(tc, -pad, -pad, dw, dh);
      } else {
        const scale = 1 / (1 + blur * 0.75);
        const sw = Math.max(1, Math.round(cw * scale));
        const sh = Math.max(1, Math.round(ch * scale));
        tc.width = sw;
        tc.height = sh;
        tx.imageSmoothingEnabled = true;
        tx.imageSmoothingQuality = 'high';
        tx.drawImage(lc, 0, 0, sw, sh);
        b.save();
        b.imageSmoothingEnabled = true;
        b.imageSmoothingQuality = 'high';
        b.drawImage(tc, -pad, -pad, dw, dh);
        b.restore();
      }
    }

    function forest(xa, xb, fn, spread, hmin, hmax, count, t, ctx = b) {
      const list = Array.from({ length: count }, () => ({ x: xa + R() * (xb - xa), d: R() })).sort((a, c) => a.d - c.d);
      for (const p of list) {
        fir(p.x, fn(p.x) + p.d * spread, hmin + p.d * (hmax - hmin), pal(CFG.forest, t - p.d * 0.12), {
          snow: 0.9,
          dens: 0.65,
          detail: 'far',
        }, ctx);
      }
    }

    /* ---- decorations ---- */
    function bauble(x, y, r, col) {
      b.fillStyle = 'rgba(4,20,24,.38)';
      b.beginPath();
      b.arc(x - r * 0.16, y + r * 0.22, r * 1.08, 0, TAU);
      b.fill();
      b.strokeStyle = '#b9a15e';
      b.lineWidth = 1;
      b.beginPath();
      b.arc(x, y - r * 1.25, r * 0.2, 0, TAU);
      b.stroke();
      b.fillStyle = '#c8ab62';
      b.fillRect(x - r * 0.3, y - r * 1.12, r * 0.6, r * 0.3);
      const g = b.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.05, x, y, r);
      g.addColorStop(0, mix(col, '#ffffff', 0.58));
      g.addColorStop(0.35, mix(col, '#ffffff', 0.05));
      g.addColorStop(1, mix(col, '#000000', 0.58));
      b.fillStyle = g;
      b.beginPath();
      b.arc(x, y, r, 0, TAU);
      b.fill();
      b.fillStyle = 'rgba(255,255,255,.88)';
      b.beginPath();
      b.ellipse(x - r * 0.32, y - r * 0.38, r * 0.22, r * 0.14, -0.7, 0, TAU);
      b.fill();
      b.fillStyle = 'rgba(255,235,200,.2)';
      b.beginPath();
      b.ellipse(x + r * 0.3, y + r * 0.45, r * 0.3, r * 0.12, -0.7, 0, TAU);
      b.fill();
    }

    function star5(x, y, r, fill, stroke) {
      b.fillStyle = fill;
      b.strokeStyle = stroke;
      b.lineWidth = Math.max(1, r * 0.08);
      b.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const rr = i % 2 ? r * 0.42 : r;
        b.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      b.closePath();
      b.fill();
      b.stroke();
    }

    function starTopper(x, y, r) {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const rr = i % 2 ? r * 0.38 : r;
        pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
      }
      for (let i = 0; i < 10; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % 10];
        b.fillStyle = i % 2 === 0 ? '#eee6cb' : '#b8ab88';
        if (i >= 5) b.fillStyle = i % 2 === 0 ? '#d2c6a4' : '#9c906e';
        b.beginPath();
        b.moveTo(x, y);
        b.lineTo(p1[0], p1[1]);
        b.lineTo(p2[0], p2[1]);
        b.closePath();
        b.fill();
      }
      b.strokeStyle = CFG.starOutline;
      b.lineWidth = Math.max(0.8, r * 0.04);
      b.beginPath();
      pts.forEach(([px, py], i) => (i ? b.lineTo(px, py) : b.moveTo(px, py)));
      b.closePath();
      b.stroke();
    }

    function bow(x, y, w, col) {
      const g = b.createLinearGradient(x - w, y, x + w, y);
      g.addColorStop(0, mix(col, '#000000', 0.3));
      g.addColorStop(0.5, mix(col, '#ffffff', 0.2));
      g.addColorStop(1, mix(col, '#000000', 0.3));
      b.fillStyle = g;
      b.strokeStyle = mix(col, '#000000', 0.45);
      b.lineWidth = 1;
      for (const s of [-1, 1]) {
        b.beginPath();
        b.ellipse(x + s * w * 0.5, y - w * 0.1, w * 0.5, w * 0.28, s * -0.5, 0, TAU);
        b.fill();
        b.stroke();
      }
      b.fillStyle = mix(col, '#000000', 0.15);
      b.beginPath();
      b.arc(x, y, w * 0.16, 0, TAU);
      b.fill();
    }

    function gift(x, y, w, h, d, base, rib, dots) {
      b.fillStyle = 'rgba(90,125,165,.22)';
      b.beginPath();
      b.ellipse(x + w * 0.48 + d * 0.25, y + h * 0.02, w * 0.62, h * 0.1, 0, 0, TAU);
      b.fill();
      b.fillStyle = base;
      b.fillRect(x, y - h, w, h);
      const g = b.createLinearGradient(x, 0, x + w, 0);
      g.addColorStop(0, 'rgba(255,255,255,.18)');
      g.addColorStop(0.5, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,.18)');
      b.fillStyle = g;
      b.fillRect(x, y - h, w, h);
      b.fillStyle = mix(base, '#ffffff', 0.3);
      b.beginPath();
      b.moveTo(x, y - h);
      b.lineTo(x + d * 0.7, y - h - d * 0.45);
      b.lineTo(x + w + d * 0.7, y - h - d * 0.45);
      b.lineTo(x + w, y - h);
      b.fill();
      b.fillStyle = mix(base, '#000000', 0.35);
      b.beginPath();
      b.moveTo(x + w, y - h);
      b.lineTo(x + w + d * 0.7, y - h - d * 0.45);
      b.lineTo(x + w + d * 0.7, y - d * 0.45);
      b.lineTo(x + w, y);
      b.fill();
      if (dots) {
        b.fillStyle = dots;
        for (let i = 0; i < (w * h) / 55; i++) {
          b.fillRect(x + R() * w, y - R() * h, 2, 2);
        }
      }
      b.fillStyle = rib;
      b.fillRect(x + w * 0.44, y - h, w * 0.12, h);
      b.fillRect(x, y - h * 0.55, w, h * 0.1);
      b.beginPath();
      b.moveTo(x + w * 0.44, y - h);
      b.lineTo(x + w * 0.44 + d * 0.7, y - h - d * 0.45);
      b.lineTo(x + w * 0.56 + d * 0.7, y - h - d * 0.45);
      b.lineTo(x + w * 0.56, y - h);
      b.fill();
      bow(x + w * 0.5 + d * 0.3, y - h - d * 0.2, w * 0.32, rib);
    }

    function hero(x, by, h) {
      // At night, cast a whisper-soft warm rim around the tree so every branch & ornament stays sharp
      if (CFG.isNight) {
        const aura = b.createRadialGradient(x, by - h * 0.44, h * 0.04, x, by - h * 0.44, h * 0.54);
        aura.addColorStop(0, 'rgba(255,204,112,0.1)');
        aura.addColorStop(0.55, 'rgba(255,176,82,0.04)');
        aura.addColorStop(1, 'rgba(255,165,68,0)');
        b.fillStyle = aura;
        b.fillRect(x - h * 0.56, by - h * 0.98, h * 1.12, h * 1.08);

        const snowBounce = b.createRadialGradient(x, by + h * 0.02, h * 0.02, x, by + h * 0.02, h * 0.44);
        snowBounce.addColorStop(0, 'rgba(255,202,116,0.18)');
        snowBounce.addColorStop(0.55, 'rgba(255,176,82,0.06)');
        snowBounce.addColorStop(1, 'rgba(255,160,68,0)');
        b.fillStyle = snowBounce;
        b.beginPath();
        b.ellipse(x, by + h * 0.02, h * 0.46, h * 0.12, 0, 0, TAU);
        b.fill();
      }

      const spots = [];
      fir(x, by, h, pal(CFG.hero, 0), { wr: 0.33, snow: 0.28, dens: 1.45, detail: 'hero', spots, collectSnow: true });
      spots.sort(() => R() - 0.5);
      const ornCount = Math.min(82, Math.floor(spots.length * 0.62));
      spots.slice(0, ornCount).forEach(([sx, sy, t], i) => {
        const r = h * (0.013 + 0.01 * R()) * (0.78 + 0.32 * t);
        if (i % 9 === 0) star5(sx, sy, r * 1.12, '#c9301e', '#7d1a10');
        else bauble(sx, sy + r * 0.8, r, CFG.ornaments[Math.floor(R() * CFG.ornaments.length)]);
      });
      const lightCount = CFG.isNight ? 60 : 75;
      const lightSpots = spots.length > lightCount ? spots.slice(Math.max(0, spots.length - lightCount)) : spots;
      lights = lightSpots.map(([sx, sy]) => ({ x: sx, y: sy, r: h * (CFG.isNight ? 0.0044 : 0.0052), p: R() * 7 }));
      b.fillStyle = CFG.isNight ? '#fff5d4' : '#fff5d2';
      for (const l of lights) {
        b.beginPath();
        b.arc(l.x, l.y, Math.max(1.1, h * (CFG.isNight ? 0.0022 : 0.0026)), 0, TAU);
        b.fill();
      }
      const topY = by - h;
      const topperR = h * (CFG.isNight ? 0.13 : 0.11);
      let g = b.createRadialGradient(x, topY - h * 0.015, 0, x, topY - h * 0.015, topperR);
      g.addColorStop(0, CFG.isNight ? 'rgba(255,244,196,0.72)' : 'rgba(255,248,215,.85)');
      g.addColorStop(0.38, CFG.isNight ? 'rgba(255,212,118,0.2)' : 'rgba(255,248,215,.22)');
      g.addColorStop(1, 'rgba(255,248,215,0)');
      b.fillStyle = g;
      b.fillRect(x - topperR, topY - h * 0.015 - topperR, topperR * 2, topperR * 2);
      starTopper(x, topY - h * 0.018, h * 0.038);
      const u = h * 0.1;
      const gy = by + h * 0.015;
      gift(x - h * 0.3, gy + h * 0.005, u * 0.95, u * 0.9, u * 0.5, '#e9eeee', '#c62f2f', null);
      gift(x - h * 0.19, gy - h * 0.005, u * 0.85, u * 1.0, u * 0.45, '#b4372c', '#e2cf9a', '#e9c8a0');
      gift(x - h * 0.095, gy, u * 0.9, u * 1.05, u * 0.45, '#2f6e72', '#d9c58c', '#f0d9c0');
      gift(x + h * 0.0, gy + h * 0.012, u * 1.3, u * 1.05, u * 0.55, '#c52b27', '#e8d9a8', null);
      gift(x + h * 0.15, gy - h * 0.01, u * 0.7, u * 0.8, u * 0.4, '#c02d29', '#dfe6e8', null);
      gift(x + h * 0.225, gy + h * 0.012, u * 0.8, u * 0.5, u * 0.4, '#a8642f', '#d9c58c', null);
      b.fillStyle = CFG.isNight ? 'rgba(255,222,158,.28)' : 'rgba(255,255,255,.7)';
      b.beginPath();
      b.ellipse(x - h * 0.02, gy + h * 0.012, h * 0.34, h * 0.014, 0, 0, TAU);
      b.fill();
    }

    function drawNightSkyDetails(narrow) {
      // Soft polar aurora ribbons drifting high above the peaks
      b.save();
      const aurora1 = b.createRadialGradient(W * 0.32, H * 0.16, 10, W * 0.32, H * 0.18, W * 0.48);
      aurora1.addColorStop(0, 'rgba(58, 214, 186, 0.14)');
      aurora1.addColorStop(0.55, 'rgba(84, 165, 245, 0.07)');
      aurora1.addColorStop(1, 'rgba(20, 48, 80, 0)');
      b.fillStyle = aurora1;
      b.fillRect(0, 0, W, H * 0.58);

      const aurora2 = b.createRadialGradient(W * 0.62, H * 0.24, 10, W * 0.62, H * 0.24, W * 0.36);
      aurora2.addColorStop(0, 'rgba(130, 175, 255, 0.1)');
      aurora2.addColorStop(1, 'rgba(20, 48, 80, 0)');
      b.fillStyle = aurora2;
      b.fillRect(0, 0, W, H * 0.58);
      b.restore();

      // Static starry backdrop + live twinkling star subset
      nightStars = [];
      const starTotal = narrow ? 110 : 185;
      for (let i = 0; i < starTotal; i++) {
        const sx = R() * W;
        const sy = R() * H * 0.56;
        const sr = 0.55 + R() * R() * 1.6;
        const warm = R() > 0.78;
        const baseA = 0.28 + R() * 0.62;
        if (i < 55) {
          nightStars.push({ x: sx, y: sy, r: sr, warm, phase: R() * TAU, speed: 0.0018 + R() * 0.0024 });
        } else {
          b.globalAlpha = baseA;
          b.fillStyle = warm ? '#ffe9b8' : '#e6f2ff';
          b.beginPath();
          b.arc(sx, sy, sr, 0, TAU);
          b.fill();
        }
      }
      b.globalAlpha = 1;

      // Glowing realistic cratered full moon
      const mx = W * (narrow ? 0.78 : CFG.moon.x);
      const my = H * (narrow ? 0.13 : CFG.moon.y);
      const mr = Math.max(28, Math.min(narrow ? 42 : 62, Math.min(W, H) * 0.068));

      const halo = b.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 4.8);
      halo.addColorStop(0, 'rgba(225, 240, 255, 0.42)');
      halo.addColorStop(0.28, 'rgba(165, 204, 242, 0.18)');
      halo.addColorStop(0.62, 'rgba(92, 138, 188, 0.06)');
      halo.addColorStop(1, 'rgba(20, 48, 80, 0)');
      b.fillStyle = halo;
      b.fillRect(mx - mr * 4.8, my - mr * 4.8, mr * 9.6, mr * 9.6);

      b.save();
      b.beginPath();
      b.arc(mx, my, mr, 0, TAU);
      b.clip();
      const disc = b.createRadialGradient(mx - mr * 0.28, my - mr * 0.28, mr * 0.08, mx, my, mr * 1.15);
      disc.addColorStop(0, '#fffef8');
      disc.addColorStop(0.58, '#edf3fc');
      disc.addColorStop(1, '#bccde0');
      b.fillStyle = disc;
      b.fillRect(mx - mr, my - mr, mr * 2, mr * 2);

      // Subtle lunar craters / mare
      const craters = [
        [-0.28, -0.18, 0.26, 0.16],
        [0.18, -0.26, 0.18, 0.12],
        [0.32, 0.16, 0.22, 0.18],
        [-0.12, 0.28, 0.24, 0.15],
        [0.06, 0.04, 0.14, 0.10],
        [-0.42, 0.12, 0.12, 0.10],
      ];
      for (const [ox, oy, rr, al] of craters) {
        b.fillStyle = `rgba(118, 140, 168, ${al})`;
        b.beginPath();
        b.arc(mx + ox * mr, my + oy * mr, rr * mr, 0, TAU);
        b.fill();
      }
      b.restore();
    }

    /* ---- scene ---- */
    function paint() {
      R = rng(7);
      treeShelves = [];
      puffs = [];
      nightStars = [];

      const narrow = W < 700;
      let g = b.createLinearGradient(0, 0, 0, H * 0.72);
      CFG.sky.forEach((c, i) => g.addColorStop(i / 2, c));
      b.fillStyle = g;
      b.fillRect(0, 0, W, H);

      if (CFG.isNight) {
        drawNightSkyDetails(narrow);
      } else {
        g = b.createRadialGradient(W * CFG.sun.x, H * CFG.sun.y, 0, W * CFG.sun.x, H * CFG.sun.y, W * 0.6);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.4, 'rgba(255,255,255,.55)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        b.fillStyle = g;
        b.fillRect(0, 0, W, H);
        for (let i = 0; i < 8; i++) {
          const cx = R() * W;
          const cy = H * (0.12 + R() * 0.3);
          const cw = W * (0.2 + R() * 0.25);
          b.save();
          b.translate(cx, cy);
          b.scale(1, 0.2);
          g = b.createRadialGradient(0, 0, 0, 0, 0, cw);
          g.addColorStop(0, 'rgba(255,255,255,.6)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          b.fillStyle = g;
          b.beginPath();
          b.arc(0, 0, cw, 0, 7);
          b.fill();
          b.restore();
        }
      }

      CFG.mountains.forEach(mountain);
      mist(0.55, 0.16, CFG.isNight ? 0.38 : 0.7);

      const g1 = G(0.62, 0.03, 4, 2);
      const g2 = G(0.69, 0.03, 9, 2);
      const g3 = G(0.84, 0.02, 15, 1.5);
      ground(g1, CFG.ground1);
      drawBlurred(2.4, (ctx) => {
        forest(0, W * 0.3, g1, H * 0.03, H * 0.07, H * 0.14, 36, 0.72, ctx);
        forest(W * 0.55, W * 1.02, g1, H * 0.03, H * 0.07, H * 0.15, 44, 0.72, ctx);
      });
      mist(0.6, 0.09, CFG.isNight ? 0.28 : 0.55);
      if (!narrow) {
        drawBlurred(1.6, (ctx) => {
          fir(W * 0.2, H * 0.56, H * 0.3, pal(CFG.forest, 0.42), { snow: 0.96, wr: 0.26, detail: 'mid', collectSnow: true }, ctx);
          fir(W * 0.06, H * 0.58, H * 0.52, pal(CFG.forest, 0.3), { snow: 0.96, wr: 0.27, dens: 1.15, detail: 'mid', collectSnow: true }, ctx);
          fir(W * 0.76, H * 0.6, H * 0.28, pal(CFG.forest, 0.5), { snow: 0.96, wr: 0.26, detail: 'mid', collectSnow: true }, ctx);
        });
        drawBlurred(0.7, (ctx) => {
          fir(W * 0.9, H * 0.62, H * 0.5, pal(CFG.forest, 0.22), { snow: 0.96, wr: 0.27, dens: 1.25, detail: 'mid', collectSnow: true }, ctx);
        });
      } else {
        drawBlurred(1.2, (ctx) => {
          fir(W * 0.1, H * 0.6, H * 0.3, pal(CFG.forest, 0.3), { snow: 0.96, detail: 'mid', collectSnow: true }, ctx);
          fir(W * 0.92, H * 0.62, H * 0.28, pal(CFG.forest, 0.3), { snow: 0.96, detail: 'mid', collectSnow: true }, ctx);
        });
      }
      lc.width = lc.height = tc.width = tc.height = 0;
      ground(g2, CFG.ground2);
      mist(0.68, 0.07, CFG.isNight ? 0.32 : 0.6);
      if (!narrow) {
        b.beginPath();
        b.moveTo(0, H * 0.72);
        b.bezierCurveTo(W * 0.03, H * 0.54, W * 0.11, H * 0.52, W * 0.17, H * 0.64);
        b.bezierCurveTo(W * 0.2, H * 0.7, W * 0.24, H * 0.78, W * 0.3, H * 0.82);
        b.lineTo(0, H * 0.9);
        b.closePath();
        g = b.createLinearGradient(0, H * 0.5, W * 0.2, H * 0.8);
        g.addColorStop(0, CFG.mound[0]);
        g.addColorStop(1, CFG.mound[1]);
        b.fillStyle = g;
        b.fill();
      }
      ground(g3, CFG.ground3);
      hero(narrow ? W * 0.5 : W * 0.24, H * 0.86, narrow ? H * 0.58 : Math.min(H * 0.78, W * 0.45));
      ground(G(0.955, 0.03, 33, 2), CFG.ground4);
      g = b.createLinearGradient(0, H * 0.915, 0, H);
      g.addColorStop(0, CFG.isNight ? 'rgba(10,24,42,0)' : 'rgba(140,180,220,0)');
      g.addColorStop(1, CFG.isNight ? 'rgba(8,20,36,.42)' : 'rgba(140,180,220,.3)');
      const gx = b.createLinearGradient(0, 0, W * 0.55, 0);
      gx.addColorStop(0, CFG.isNight ? 'rgba(8,20,36,.35)' : 'rgba(140,180,220,.26)');
      gx.addColorStop(1, CFG.isNight ? 'rgba(8,20,36,0)' : 'rgba(140,180,220,0)');
      b.save();
      b.beginPath();
      b.moveTo(0, H);
      const gf = G(0.955, 0.03, 33, 2);
      for (let x = 0; x <= W; x += 4) b.lineTo(x, gf(x));
      b.lineTo(W, H);
      b.closePath();
      b.clip();
      b.fillStyle = g;
      b.fillRect(0, H * 0.9, W, H * 0.1);
      b.fillStyle = gx;
      b.fillRect(0, H * 0.93, W * 0.55, H * 0.07);
      b.restore();
      for (let i = 0; i < 320; i++) {
        const x = R() * W;
        const y = H * (0.74 + 0.26 * R());
        const l = 8 + R() * 40;
        b.strokeStyle = CFG.rippleLit;
        b.lineWidth = 1.2;
        b.beginPath();
        b.moveTo(x, y);
        b.quadraticCurveTo(x + l / 2, y - 2, x + l, y);
        b.stroke();
        b.strokeStyle = CFG.rippleShade;
        b.beginPath();
        b.moveTo(x, y + 2);
        b.quadraticCurveTo(x + l / 2, y, x + l, y + 2);
        b.stroke();
      }
      b.fillStyle = CFG.sparkleCol;
      for (let i = 0; i < 160; i++) {
        b.globalAlpha = 0.35 + 0.65 * R();
        b.fillRect(R() * W, H * (0.76 + 0.24 * R()), 1.5, 1.5);
      }
      b.globalAlpha = 1;
    }

    /* ---- warm twinkling fairy-light sprite + tree snow buildup & blow-off ---- */
    const sprite = (c) => {
      const s = document.createElement('canvas');
      s.width = s.height = 64;
      const x = s.getContext('2d');
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, c);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
      return s;
    };
    const warmImg = sprite(rgba('#ffd278', 1));
    const puffCol = () => (CFG.isNight ? '#d8e8f8' : '#f6faff');

    // Gentle cursor & touch blow-off so sweeping across a tree puffs snow off and regrows naturally
    let mx = -999;
    let my = -999;
    let lxPtr = null;
    let lyPtr = null;
    let ltPtr = 0;
    const BLOW = 56;

    function blowTrees(pvx, pvy) {
      for (let s = 0; s < treeShelves.length; s++) {
        const sh = treeShelves[s];
        if (mx < sh.minX - BLOW || mx > sh.maxX + BLOW || my < sh.minY - BLOW || my > sh.maxY + BLOW) continue;
        const len = sh.xs.length;
        for (let i = 0; i < len; i++) {
          const cur = sh.h[i];
          if (cur < 0.35) continue;
          const px = sh.xs[i];
          const py = sh.ys[i] - cur * 0.45;
          const d = Math.hypot(px - mx, py - my);
          if (d > BLOW) continue;
          const take = cur * (0.45 + 0.55 * (1 - d / BLOW));
          sh.h[i] -= take;
          const count = Math.min(isMobile() ? 2 : 3, Math.ceil(take * 0.65));
          const maxPuffs = isMobile() ? 140 : 240;
          for (let q = 0; q < count && puffs.length < maxPuffs; q++) {
            puffs.push({
              x: px + (Math.random() - 0.5) * 4,
              y: sh.ys[i] - cur * Math.random(),
              vx: pvx * 0.12 + (Math.random() - 0.5) * 2.6,
              vy: pvy * 0.1 - Math.random() * 1.4,
              r: 1.0 + Math.random() * 1.4,
              life: 75 + Math.random() * 65,
              maxLife: 140,
            });
          }
        }
      }
    }

    if (!reduce) {
      window.addEventListener(
        'pointerdown',
        (e) => {
          lxPtr = e.clientX;
          lyPtr = e.clientY;
          ltPtr = performance.now();
        },
        { passive: true }
      );
      window.addEventListener(
        'pointerup',
        () => {
          lxPtr = null;
          lyPtr = null;
        },
        { passive: true }
      );
      window.addEventListener(
        'pointercancel',
        () => {
          lxPtr = null;
          lyPtr = null;
        },
        { passive: true }
      );
      window.addEventListener(
        'pointermove',
        (e) => {
          const now = performance.now();
          mx = e.clientX;
          my = e.clientY;
          if (lxPtr !== null) {
            const k = 16.7 / Math.max(8, now - ltPtr);
            const pvx = (mx - lxPtr) * k;
            const pvy = (my - lyPtr) * k;
            if (Math.hypot(pvx, pvy) > 2.2) blowTrees(pvx, pvy);
          }
          lxPtr = mx;
          lyPtr = my;
          ltPtr = now;
        },
        { passive: true }
      );
    }

    function drawTreeSnow(dt) {
      // Natural visible accumulation across all registered boughs
      if (!reduce && treeShelves.length) {
        const landings = Math.max(2, Math.round(dt * 4.6));
        for (let l = 0; l < landings; l++) {
          const sh = treeShelves[(Math.random() * treeShelves.length) | 0];
          const len = sh.h.length;
          const idx = (Math.random() * len) | 0;
          const amt = 0.22 + Math.random() * 0.22;
          for (let j = idx - 3; j <= idx + 3; j++) {
            if (j < 0 || j >= len) continue;
            const falloff = Math.exp(-((j - idx) * (j - idx)) / 3.2);
            sh.h[j] = Math.min(sh.maxCap, sh.h[j] + amt * falloff);
          }
        }
      }

      for (let s = 0; s < treeShelves.length; s++) {
        const sh = treeShelves[s];
        const len = sh.xs.length;
        if (len < 3) continue;
        f.globalAlpha = sh.alpha;

        // Draw cool blue-grey underside + white sunlit pillow hugging each curved branch
        f.beginPath();
        f.moveTo(sh.xs[0], sh.ys[0] + 0.5);
        for (let i = 0; i < len; i++) {
          const py = sh.ys[i] - sh.h[i];
          if (i === 0) f.lineTo(sh.xs[i], py);
          else {
            const mxP = (sh.xs[i - 1] + sh.xs[i]) * 0.5;
            const myP = (sh.ys[i - 1] - sh.h[i - 1] + py) * 0.5;
            f.quadraticCurveTo(sh.xs[i - 1], sh.ys[i - 1] - sh.h[i - 1], mxP, myP);
          }
        }
        f.lineTo(sh.xs[len - 1], sh.ys[len - 1] + 1.5);
        for (let i = len - 2; i >= 0; i--) {
          f.lineTo(sh.xs[i], sh.ys[i] + 1.5);
        }
        f.closePath();
        f.fillStyle = sh.shade;
        f.fill();

        f.beginPath();
        f.moveTo(sh.xs[0], sh.ys[0]);
        for (let i = 0; i < len; i++) {
          const py = sh.ys[i] - sh.h[i] * 0.96;
          if (i === 0) f.lineTo(sh.xs[i], py);
          else {
            const mxP = (sh.xs[i - 1] + sh.xs[i]) * 0.5;
            const myP = (sh.ys[i - 1] - sh.h[i - 1] * 0.96 + py) * 0.5;
            f.quadraticCurveTo(sh.xs[i - 1], sh.ys[i - 1] - sh.h[i - 1] * 0.96, mxP, myP);
          }
        }
        f.lineTo(sh.xs[len - 1], sh.ys[len - 1] - 0.1);
        for (let i = len - 2; i >= 0; i--) {
          f.lineTo(sh.xs[i], sh.ys[i] - 0.1);
        }
        f.closePath();
        f.fillStyle = sh.snow;
        f.fill();
      }
      f.globalAlpha = 1;

      // Drifting puffs blown off tree branches
      f.fillStyle = puffCol();
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life -= dt;
        if (p.life <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(0.94, dt);
        p.vy = p.vy * Math.pow(0.94, dt) + 0.04 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        f.globalAlpha = Math.min(0.88, (p.life / 55) * 0.85);
        f.beginPath();
        f.arc(p.x, p.y, p.r, 0, TAU);
        f.fill();
      }
      f.globalAlpha = 1;
    }

    function frame(ts) {
      rafId = 0;
      if (document.hidden) return;
      if (document.body.classList.contains('intro-mode')) {
        if (!idleTimer) {
          idleTimer = window.setTimeout(() => {
            idleTimer = 0;
            startLoop();
          }, 250);
        }
        return;
      }
      const mobile = isMobile();
      if (mobile && lastTs && ts - lastTs < 32) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      const dt = lastTs ? Math.min(3, (ts - lastTs) / 16.667) : 1;
      lastTs = ts;
      f.clearRect(0, 0, W, H);

      // Twinkling upper-sky stars in Night Mode
      if (CFG.isNight && nightStars.length) {
        for (let i = 0; i < nightStars.length; i++) {
          const st = nightStars[i];
          const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(ts * st.speed + st.phase));
          f.globalAlpha = tw;
          f.fillStyle = st.warm ? '#ffeec4' : '#e8f4ff';
          f.beginPath();
          f.arc(st.x, st.y, st.r, 0, TAU);
          f.fill();
        }
        f.globalAlpha = 1;
      }

      drawTreeSnow(dt);

      // Crisp jewel-like twinkling fairy lights (soft restrained halo at night so tree stays razor-sharp)
      f.save();
      if (CFG.isNight) {
        f.globalCompositeOperation = 'lighter';
      }
      const haloScale = CFG.isNight ? 2.6 : 3.2;
      for (let i = 0; i < lights.length; i++) {
        const l = lights[i];
        const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(ts * 0.0032 + l.p));
        f.globalAlpha = CFG.isNight ? 0.16 + 0.18 * pulse : 0.36 + 0.52 * pulse;
        const r = l.r * haloScale;
        f.drawImage(warmImg, l.x - r, l.y - r, r * 2, r * 2);
        if (CFG.isNight) {
          f.globalAlpha = 0.8 + 0.2 * pulse;
          f.fillStyle = '#fff6d8';
          f.beginPath();
          f.arc(l.x, l.y, Math.max(1.1, l.r * 0.44), 0, TAU);
          f.fill();
        }
      }
      f.restore();
      f.globalAlpha = 1;

      if (!reduce && !document.hidden) rafId = requestAnimationFrame(frame);
    }

    function startLoop() {
      if (!reduce && !document.hidden && !rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    function setup(force) {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      if (!nw || !nh) return;
      // Ignore small mobile URL-bar height jitter so the forest doesn't repaint on scroll
      if (force !== true && nw === lastW && Math.abs(nh - lastH) < 90) return;
      if (force !== true && nw === W && nh === H) return;
      W = nw;
      H = nh;
      lastW = nw;
      lastH = nh;
      const mobile = isMobile();
      const maxDpr = mobile ? 1.3 : 2;
      dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, maxDpr, Math.sqrt(6e6 / (W * H))));
      const fxDpr = Math.min(dpr, mobile ? 1.15 : 1.5);
      bgc.width = Math.round(W * dpr);
      bgc.height = Math.round(H * dpr);
      b.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxc.width = Math.round(W * fxDpr);
      fxc.height = Math.round(H * fxDpr);
      f.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
      paint();
      if (reduce) frame(0);
      else startLoop();
    }

    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(setup, 200);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        startLoop();
      }
    });
    function setMode(nextMode) {
      const normalized = nextMode === 'night' ? 'night' : 'day';
      if (normalized === mode) return;
      mode = normalized;
      CFG = mode === 'night' ? NIGHT_CFG : DAY_CFG;
      setup(true);
    }

    setup(true);
    return {
      refresh: () => setup(true),
      setMode,
      getMode: () => mode,
    };
  }

  global.WinterScene = WinterScene;
})(window);
