/*
 * snow-effect.js  -  falling snow, snow caps on element tops, cursor blow-off.
 * No dependencies. Add before </body>:
 *
 *   <script src="snow-effect.js"></script>
 *   <script>SnowEffect({ selector: '.card' });</script>
 *
 * Options (all optional):
 *   selector   CSS selector of elements that collect snow on their top edge (default '.card')
 *   flakeColor colour of falling flakes   (default '#eef3fb')
 *   capColor   colour of the snow caps    (default '#dde5f1')
 *   density    1 = normal, 0.5 = half, 2 = double (default 1)
 *   maxCap     tallest snow cap in px     (default 11)
 *   blowRadius cursor blow-off radius, px (default 58)
 *   zIndex     canvas z-index             (default 9999)
 */
(function (global) {
  function SnowEffect(opts) {
    opts = Object.assign({
      selector: '.card', flakeColor: '#eef3fb', capColor: '#dde5f1',
      density: 1, maxCap: 11, blowRadius: 58, zIndex: 9999
    }, opts || {});

    var STEP = 2, MAXH = opts.maxCap, BLOW = opts.blowRadius;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isMobile = matchMedia('(pointer: coarse)').matches || innerWidth < 768;

    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:' + opts.zIndex;
    document.body.appendChild(cv);
    var cx = cv.getContext('2d'), W, H, dpr;

    // Cache element query & computed border-radius to avoid forcing layout reflow 60x/sec
    var store = new WeakMap(), seedN = 0, cachedEls = [], cachedModal = null, lastQueryAt = 0;
    function size() {
      isMobile = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
      dpr = Math.min(devicePixelRatio || 1, isMobile ? 1.25 : 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastQueryAt = 0;
      cachedEls = [];
    }
    size(); addEventListener('resize', size);

    // Elements are refreshed periodically so cards added/shown later also collect snow without per-frame reflow.
    function getCards(now) {
      if (!lastQueryAt || now - lastQueryAt > 180) {
        cachedEls = document.querySelectorAll(opts.selector);
        cachedModal = document.querySelector('.studio-modal:not(.hidden)');
        lastQueryAt = now;
      }
      var out = [], els = cachedEls, modal = cachedModal;
      for (var k = 0; k < els.length; k++) {
        var el = els[k];
        if (modal && !modal.contains(el)) continue;
        var r = el.getBoundingClientRect();
        if (r.width < 40 || r.height < 24 || r.bottom < -40 || r.top > H + 40) continue;
        var c = store.get(el);
        if (!c) {
          c = {
            h: null,
            seed: (seedN++) * 3.1,
            R: Math.max(4, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 8),
            rW: r.width
          };
          store.set(el, c);
        } else if (Math.abs(c.rW - r.width) > 4) {
          c.R = Math.max(4, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 8);
          c.rW = r.width;
        }
        c.l = r.left; c.t = r.top; c.r = r.right;
        var n = Math.max(1, Math.floor((r.width - 2 * c.R) / STEP));
        if (!c.h) {
          c.h = new Float32Array(n);
          for (var i = 0; i < n; i++)
            c.h[i] = Math.max(1.2, 2.8 + 1.1 * Math.sin(i * 0.07 + c.seed) + 0.65 * Math.sin(i * 0.21 + c.seed * 2));
        } else if (c.h.length !== n) {
          var o = c.h, m = new Float32Array(n);
          for (var j = 0; j < n; j++) m[j] = o[Math.min(o.length - 1, Math.floor(j * o.length / n))];
          c.h = m;
        }
        out.push(c);
      }
      return out;
    }

    function deposit(c, x, amt) {
      var i = Math.round((x - c.l - c.R) / STEP);
      for (var j = i - 9; j <= i + 9; j++) {
        if (j < 0 || j >= c.h.length) continue;
        c.h[j] = Math.min(MAXH, c.h[j] + amt * Math.exp(-((j - i) * (j - i)) / 20));
      }
    }

    var flakes = [];
    function make(anywhere) {
      var p = Math.random();
      var f = { x: Math.random() * W, y: anywhere ? Math.random() * H : -12, ph: Math.random() * 6.28, vx: 0, uy: 0, life: Infinity, puff: false };
      if (p < 0.75) { f.r = 0.7 + Math.random() * 0.8; f.a = 0.5 + Math.random() * 0.4; }
      else if (p < 0.95) { f.r = 1.5 + Math.random() * 0.9; f.a = 0.25 + Math.random() * 0.2; }
      else { f.r = 3 + Math.random() * 2; f.a = 0.06 + Math.random() * 0.08; }
      f.vy = 0.35 + f.r * 0.22 + Math.random() * 0.25;
      f.sw = 0.15 + Math.random() * 0.35; f.py = f.y;
      return f;
    }
    var N = Math.max(60, Math.min(isMobile ? 110 : 400, Math.round(W * H / 9000 * opts.density)));
    var MAX_PUFFS = isMobile ? 180 : 700;
    if (!reduce) for (var i = 0; i < N; i++) flakes.push(make(true));

    var mx = -999, my = -999, lx = null, ly = null, lt = 0, live = [];
    if (!reduce) {
      addEventListener('pointerdown', function (e) {
        lx = e.clientX; ly = e.clientY; lt = performance.now();
      }, { passive: true });
      addEventListener('pointerup', function () { lx = null; ly = null; }, { passive: true });
      addEventListener('pointercancel', function () { lx = null; ly = null; }, { passive: true });
      addEventListener('pointermove', function (e) {
        var now = performance.now(); mx = e.clientX; my = e.clientY;
        if (lx !== null) {
          var k = 16.7 / Math.max(8, now - lt), pvx = (mx - lx) * k, pvy = (my - ly) * k;
          if (Math.hypot(pvx, pvy) > 2) blow(pvx, pvy);
        }
        lx = mx; ly = my; lt = now;
      }, { passive: true });
    }

    function blow(pvx, pvy) {
      for (var a = 0; a < live.length; a++) {
        var c = live[a];
        if (my < c.t - 40 || my > c.t + 60 || mx < c.l - 40 || mx > c.r + 40) continue;
        for (var i = 0; i < c.h.length; i++) {
          var h = c.h[i]; if (h < 0.3) continue;
          var x = c.l + c.R + i * STEP, y = c.t - h * 0.5, d = Math.hypot(x - mx, y - my);
          if (d > BLOW) continue;
          var take = h * (0.45 + 0.55 * (1 - d / BLOW));
          c.h[i] -= take;
          var n = Math.ceil(take * 1.1);
          for (var q = 0; q < n && flakes.length < N + MAX_PUFFS; q++) {
            var f = make(false);
            f.puff = true; f.x = x; f.y = c.t - h * Math.random(); f.py = f.y;
            f.r = 0.5 + Math.random() * 0.8; f.a = 0.9; f.life = 140 + Math.random() * 120;
            f.vx = pvx * 0.12 + (Math.random() - 0.5) * 3; f.uy = pvy * 0.12 - Math.random() * 1.6;
            f.vy = 0.3 + Math.random() * 0.3;
            flakes.push(f);
          }
        }
      }
      for (var b = 0; b < flakes.length; b++) {
        var g = flakes[b];
        if (Math.hypot(g.x - mx, g.y - my) < BLOW) { g.vx += pvx * 0.04; g.uy += pvy * 0.04; }
      }
    }

    function drawCaps() {
      for (var a = 0; a < live.length; a++) {
        var c = live[a], h = c.h, i = 0;
        while (i < h.length) {
          if (h[i] < 0.35) { i++; continue; }
          var j = i;
          // Cool slate underside lip so crisp white snow caps pop on BOTH Day and Night backgrounds
          cx.fillStyle = 'rgba(30, 58, 92, 0.34)';
          cx.beginPath(); cx.moveTo(c.l + c.R + i * STEP, c.t + 1.8);
          for (var p = i; p < h.length && h[p] >= 0.35; p++) {
            cx.lineTo(c.l + c.R + p * STEP, c.t - h[p] + 1.2);
          }
          cx.lineTo(c.l + c.R + (p - 1) * STEP, c.t + 1.8); cx.closePath(); cx.fill();

          cx.fillStyle = opts.capColor;
          cx.beginPath(); cx.moveTo(c.l + c.R + i * STEP, c.t + 0.6);
          while (j < h.length && h[j] >= 0.35) { cx.lineTo(c.l + c.R + j * STEP, c.t - h[j]); j++; }
          cx.lineTo(c.l + c.R + (j - 1) * STEP, c.t + 0.6); cx.closePath(); cx.fill(); i = j;
        }
      }
    }

    var last = performance.now(), idleCheckTimer = 0;
    function frame(now) {
      if (document.hidden || document.body.classList.contains('intro-mode')) {
        cx.clearRect(0, 0, W, H);
        if (!idleCheckTimer) {
          idleCheckTimer = setTimeout(function () {
            idleCheckTimer = 0;
            last = performance.now();
            requestAnimationFrame(frame);
          }, 220);
        }
        return;
      }
      if (isMobile && now - last < 30) {
        requestAnimationFrame(frame);
        return;
      }
      var dt = Math.min(2.5, (now - last) / 16.667); last = now;
      live = getCards(now); cx.clearRect(0, 0, W, H);
      var wind = 0.04 + Math.sin(now * 0.0003) * 0.08;
      for (var i = flakes.length - 1; i >= 0; i--) {
        var f = flakes[i];
        f.ph += 0.02 * dt; f.vx *= Math.pow(0.95, dt); f.uy *= Math.pow(0.95, dt);
        f.py = f.y; f.x += (Math.sin(f.ph) * f.sw + wind + f.vx) * dt; f.y += (f.vy + f.uy) * dt;
        if (f.puff) { f.life -= dt; if (f.life <= 0) { flakes.splice(i, 1); continue; } }
        if (f.y > H + 10 || f.x < -20 || f.x > W + 20) {
          if (f.puff) flakes.splice(i, 1); else Object.assign(f, make(false));
          continue;
        }
        if (f.r < 2.5 && f.vy + f.uy > 0) {
          for (var a = 0; a < live.length; a++) {
            var c = live[a];
            if (f.py < c.t && f.y >= c.t && f.x > c.l + c.R && f.x < c.r - c.R && Math.random() < 0.65) {
              deposit(c, f.x, 0.85);
              if (f.puff) flakes.splice(i, 1); else Object.assign(f, make(false));
              break;
            }
          }
        }
      }
      // Batch falling flakes into 3 alpha buckets (3 fill calls instead of 100s)
      cx.fillStyle = opts.flakeColor;
      var buckets = [[], [], []], alphas = [0.16, 0.42, 0.82];
      for (var k = 0; k < flakes.length; k++) {
        var s = flakes[k];
        var al = s.a * (s.puff ? Math.min(1, s.life / 60) : 1);
        buckets[al < 0.28 ? 0 : al < 0.6 ? 1 : 2].push(s);
      }
      for (var bi = 0; bi < 3; bi++) {
        var list = buckets[bi];
        if (!list.length) continue;
        cx.globalAlpha = alphas[bi];
        cx.beginPath();
        for (var m = 0; m < list.length; m++) {
          var fl = list[m];
          cx.moveTo(fl.x + fl.r, fl.y);
          cx.arc(fl.x, fl.y, fl.r, 0, 6.283);
        }
        cx.fill();
      }
      cx.globalAlpha = 1; drawCaps();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  global.SnowEffect = SnowEffect;
})(window);
