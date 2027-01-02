import {
  LENGTH,
  stageAt,
  railX,
  sectionForRun,
  timedBranch,
  crossing,
  trainX,
  createRun,
  opponent,
  incomingPose,
} from './simulation.mjs';
import { crashPose, crashParticles, particlePose, ghostWreckPose } from './crash.mjs';
import { recordParticles } from './record.mjs';
import { CROSSING_ARCS, crossingForecast } from './crossingForecast.mjs';
import { trainFor } from './shop.mjs';
import { districtTransition, mixPalette } from './environment.mjs';
import { CONSIST_OFFSETS } from './consist.mjs';

/** 2D renderer. A future Three.js renderer can implement this same interface. */
export function createCanvasRenderer(canvas, { graphics = () => ({ particles: true }) } = {}) {
  const ctx = canvas.getContext('2d');
  let run = createRun(1),
    mode = 'ready',
    W = 1,
    H = 1,
    sx = 1,
    sy = 1,
    cy = 1,
    dpr = 1,
    now = 0,
    particles = [];
  let partCache = new Map(),
    wreckAge = 0,
    recordAge = -1,
    crashSpecs = null,
    crashKey = null,
    decorativeTime = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const partAt = (i) => {
    if (!partCache.has(i)) partCache.set(i, sectionForRun(run, i));
    return partCache.get(i);
  };
  const wind = (a, b, c = 0) => {
    let n = Math.sin(a * 127.13 + b * 311.77 + c * 74.21) * 43758.5453;
    return n - Math.floor(n);
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
  function resize() {
    const b = canvas.getBoundingClientRect();
    W = b.width;
    H = b.height;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    sx = Math.min(W / 23, H / 31, 35);
    sy = H / 57;
    cy = H * 0.735;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  window.addEventListener('resize', resize);
  resize();
  function pt(x, z) {
    return [W / 2 + x * sx, cy - (z - run.d) * sy];
  }
  function circle(x, y, r, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0.01, r), 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function round(x, y, w, h, r, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2)));
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  function label(str, x, y, size, color, weight = 900) {
    ctx.font = weight + ' ' + size + 'px system-ui,sans-serif';
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  }
  function path(i, side, offset = 0, from = 0, to = LENGTH) {
    const part = partAt(i);
    let first = true;
    ctx.beginPath();
    for (let t = from; t < to + 0.001; t += 0.4) {
      const [x, y] = pt(railX(Math.min(t, to), side, part) + offset, i * LENGTH + Math.min(t, to));
      if (first) {
        ctx.moveTo(x, y);
        first = false;
      } else ctx.lineTo(x, y);
    }
    const [x, y] = pt(railX(to, side, part) + offset, i * LENGTH + to);
    ctx.lineTo(x, y);
  }
  function strokePath(i, side, offset, from, to, color, w, dash = []) {
    path(i, side, offset, from, to);
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const themes = [
    {
      base: '#365641',
      stripe: '#9bbf7d0c',
      deep: '#203c30',
      bed: '#6d644d',
      edge: '#303c32',
      rail: '#c3c6b0',
    },
    {
      base: '#50504b',
      stripe: '#c7b28c14',
      deep: '#313d3b',
      bed: '#827665',
      edge: '#363a37',
      rail: '#d5c7ac',
    },
    {
      base: '#8aa9b2',
      stripe: '#d9f1f723',
      deep: '#648390',
      bed: '#66727a',
      edge: '#364b58',
      rail: '#e6f3ef',
    },
    {
      base: '#202a42',
      stripe: '#6b74a21b',
      deep: '#141f34',
      bed: '#42485c',
      edge: '#111c31',
      rail: '#9ab9ce',
    },
  ];
  const ghostTheme = {
    base: '#5e2037',
    stripe: '#e9497138',
    deep: '#32132b',
    bed: '#51273e',
    edge: '#331e36',
    rail: '#e7b4ce',
  };
  function themeAt(z) {
    if (run.invincible) return ghostTheme;
    const { from, to, mix } = districtTransition(z);
    return mixPalette(themes[from], themes[to], mix);
  }
  function landscapeObject(px, py, q, s, theme, ix, z) {
    const rad = (10 + wind(ix, z, 4) * 13) * s;
    if (theme === 1) {
      // Cargo-yard loading bays with ribbed metal roofs and asphalt markings.
      const colors = ['#b96344', '#5c8e88', '#c6a255', '#6f8091'];
      if (q > 0.49) {
        const w = rad * 1.7,
          h = rad * 0.95,
          c = colors[Math.floor(wind(ix, z, 9) * colors.length)];
        round(px - w / 2 + 2, py - h / 2 + 3, w, h, 2, '#252c2a90');
        round(px - w / 2, py - h / 2, w, h, 2, c, '#333c39', Math.max(1, s));
        for (let k = -3; k <= 3; k++)
          line(
            px + (k * w) / 8,
            py - h * 0.4,
            px + (k * w) / 8,
            py + h * 0.4,
            '#333e3760',
            Math.max(1, s),
          );
        line(
          px - w * 0.43,
          py - h * 0.34,
          px + w * 0.43,
          py - h * 0.34,
          '#fff0b655',
          Math.max(1, s),
        );
      } else {
        line(px - rad * 0.7, py, px + rad * 0.7, py, '#e1ce8660', Math.max(1, s * 1.7));
        line(
          px - rad * 0.7,
          py + 3 * s,
          px - rad * 0.7,
          py - 3 * s,
          '#e1ce8660',
          Math.max(1, s * 1.7),
        );
      }
    } else if (theme === 2) {
      if (q > 0.57) {
        circle(px + rad * 0.15, py + rad * 0.2, rad * 0.9, '#41657555');
        for (let k = 0; k < 3; k++) {
          const r = rad * (0.95 - k * 0.21),
            yy = py - rad * 0.45 * k;
          ctx.beginPath();
          ctx.moveTo(px, yy - r * 1.0);
          ctx.lineTo(px - r, yy + r * 0.52);
          ctx.lineTo(px + r, yy + r * 0.52);
          ctx.closePath();
          ctx.fillStyle = k === 0 ? '#315b66' : '#426f7b';
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(px, yy - r);
          ctx.lineTo(px - r * 0.52, yy - 0.18 * r);
          ctx.lineTo(px + r * 0.43, yy - 0.08 * r);
          ctx.closePath();
          ctx.fillStyle = '#e2f2ef';
          ctx.fill();
        }
      } else {
        round(px - rad * 0.65, py - rad * 0.35, rad * 1.24, rad * 0.72, rad * 0.22, '#577d8e');
        round(px - rad * 0.73, py - rad * 0.48, rad * 1.2, rad * 0.6, rad * 0.2, '#e1f0ed');
      }
    } else if (theme === 3) {
      const colors = ['#304a69', '#454568', '#2e5663'];
      const glow = wind(ix, z, 8) > 0.5 ? '#79e8de' : '#f7a9c8';
      const w = rad * 1.62,
        h = rad * 1.4,
        c = colors[Math.floor(wind(ix, z, 9) * 3)];
      round(px - w / 2 + 4, py - h / 2 + 5, w, h, 3, '#0c142761');
      round(px - w / 2, py - h / 2, w, h, 3, c, '#536b91', 1);
      round(px - w * 0.33, py - h * 0.29, w * 0.66, h * 0.58, 2, '#17283e');
      for (let k = -1; k <= 1; k++)
        line(
          px - w * 0.26,
          py + k * h * 0.19,
          px + w * 0.26,
          py + k * h * 0.19,
          glow,
          Math.max(1, s),
        );
      circle(px - w * 0.36, py - h * 0.36, Math.max(1, s * 1.2), glow);
    } else {
      if (wind(ix, z, 8) > 0.37) {
        circle(px + rad * 0.2, py + rad * 0.4, rad * 1.04, '#183b2c72');
        circle(px, py, rad, '#254839');
        circle(px - rad * 0.18, py - rad * 0.18, rad * 0.83, q > 0.72 ? '#5b7e43' : '#477049');
        circle(px - rad * 0.45, py - rad * 0.34, rad * 0.43, q > 0.72 ? '#77954e' : '#5f8a50');
        circle(px + rad * 0.35, py + rad * 0.17, rad * 0.38, '#385a3c');
      } else {
        round(px - rad * 0.64, py - rad * 0.33, rad * 1.2, rad * 0.7, rad * 0.25, '#223b3066');
        round(px - rad * 0.7, py - rad * 0.49, rad * 1.15, rad * 0.65, rad * 0.25, '#82907b');
        line(px - rad * 0.47, py - rad * 0.34, px, py - rad * 0.41, '#a7b49b', 1.3 * s);
      }
    }
  }
  function ground() {
    const left = Math.floor(-W / (2 * sx)) - 2,
      right = -left,
      z0 = Math.floor(run.d - 26),
      z1 = Math.ceil(run.d + 59);
    // Real world-space district boundaries scroll into view ahead of the train.
    ctx.fillStyle = themeAt(run.d).base;
    ctx.fillRect(0, 0, W, H);
    for (let z = Math.floor(z0 / 2) * 2; z <= z1; z += 2) {
      const [, y] = pt(0, z),
        p = themeAt(z);
      ctx.fillStyle = p.base;
      ctx.fillRect(0, y - sy * 2, W, sy * 2 + 1);
      if (wind(z, 1) > 0.5) {
        ctx.fillStyle = p.stripe;
        ctx.fillRect(0, y - sy * 2, W, sy * 2);
      }
    }
    const [l] = pt(-9.4, 0),
      [r] = pt(9.4, 0);
    const strip = ctx.createLinearGradient(l, 0, r, 0);
    strip.addColorStop(0, '#968b5c00');
    strip.addColorStop(0.18, '#7c795233');
    strip.addColorStop(0.5, '#a797642d');
    strip.addColorStop(0.82, '#7c795233');
    strip.addColorStop(1, '#968b5c00');
    ctx.fillStyle = strip;
    ctx.fillRect(l, 0, r - l, H);
    for (let z = Math.floor(z0 / 3) * 3; z <= z1; z += 3) {
      for (let ix = Math.floor(left / 3); ix <= Math.ceil(right / 3); ix++) {
        const x = ix * 3 + (wind(ix, z, 1) - 0.5) * 2.4,
          zz = z + (wind(ix, z, 2) - 0.5) * 2.4,
          [px, py] = pt(x, zz);
        if (px < -40 || px > W + 40 || py < -45 || py > H + 45) continue;
        const q = wind(ix, z, 3),
          s = clamp(sx / 18, 0.55, 1.6),
          theme = stageAt(Math.floor(zz / LENGTH)).theme;
        const sec = partAt(Math.floor(zz / LENGTH)),
          nearCrossing = sec?.risk && Math.abs(zz - sec.index * LENGTH - sec.check) < 3;
        if (Math.abs(x) > (nearCrossing ? 10.25 : 8.9) && q > 0.41)
          landscapeObject(px, py, q, s, theme, ix, z);
        else if (q > 0.55 || Math.abs(x) > 9) {
          const c =
            theme === 2
              ? '#e3f7f4a0'
              : theme === 3
                ? '#7997c159'
                : q > 0.82
                  ? '#a6af6470'
                  : '#20382e6e';
          line(px - 2 * s, py + 2 * s, px - 3 * s, py - 1 * s, c, 1.25 * s);
          line(px, py + 2 * s, px + 1 * s, py - 3 * s, c, 1.25 * s);
          line(px + 2 * s, py + 2 * s, px + 4 * s, py - 1 * s, c, 1.25 * s);
        }
      }
    }
  }
  function island(i, part) {
    if (part.risk) return; // leave the entire moving crossing visibly open
    const z = part.check + 1.0,
      x = (railX(z, -1, part) + railX(z, 1, part)) / 2,
      [px, py] = pt(x, i * LENGTH + z),
      scale = clamp(sx / 19, 0.48, 1.6),
      theme = part.stage.theme;
    if (py < -45 || py > H + 45) return;
    if (theme === 0) {
      const r = sx * 0.98;
      ctx.beginPath();
      ctx.ellipse(px, py, r * 1.5, r * 0.72, -0.18, 0, Math.PI * 2);
      ctx.fillStyle = '#263f34';
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(px, py - r * 0.07, r * 1.36, r * 0.62, -0.18, 0, Math.PI * 2);
      ctx.fillStyle = '#71978b';
      ctx.fill();
      line(
        px - r * 0.78,
        py - r * 0.12,
        px - r * 0.18,
        py - r * 0.24,
        '#b0c7a27a',
        Math.max(1, sx * 0.07),
      );
      circle(px + r * 0.66, py - r * 0.1, r * 0.28, '#b7bd88');
    } else if (theme === 1) {
      const w = sx * 2.55,
        h = sy * 2.35;
      round(px - w / 2, py - h / 2, w, h, 3, '#343e3c', '#9b8f74', 1.2);
      round(px - w * 0.4, py - h * 0.36, w * 0.8, h * 0.72, 2, '#bd9860');
      for (let k = -2; k <= 2; k++)
        line(
          px + k * w * 0.15,
          py - h * 0.32,
          px + k * w * 0.15,
          py + h * 0.32,
          '#6f6650',
          Math.max(1, scale),
        );
      line(px - w * 0.37, py - h * 0.33, px + w * 0.37, py - h * 0.33, '#f2dca366', 1.2);
    } else if (theme === 2) {
      landscapeObject(px - sx * 0.6, py, 0.82, scale * 0.76, theme, i, 4);
      landscapeObject(px + sx * 0.85, py + sy * 0.51, 0.45, scale * 0.74, theme, i + 1, 5);
    } else {
      landscapeObject(px, py, 0.76, scale * 0.9, theme, i, 6);
      circle(px + sx * 1.15, py - sy * 0.6, sx * 0.13, '#c8f4db');
    }
  }
  function sleeper(x, y, angle, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    round(
      -scale * 0.95,
      -Math.max(1.3, sy * 0.21),
      scale * 1.9,
      Math.max(2.5, sy * 0.42),
      1.15,
      '#342f29',
    );
    round(
      -scale * 0.91,
      -Math.max(1.3, sy * 0.21),
      scale * 1.82,
      Math.max(1.2, sy * 0.18),
      1,
      '#8a7960',
    );
    ctx.restore();
  }
  function track() {
    const first = Math.max(0, Math.floor((run.d - 23) / LENGTH)),
      lastI = Math.ceil((run.d + 58) / LENGTH);
    const scale = clamp(sx, 0.01, 35);
    for (let i = first; i <= lastI; i++) island(i, partAt(i));
    if (run.d < 23) {
      const [x, y1] = pt(0, -60),
        [, y2] = pt(0, 0);
      line(x, y1, x, y2, '#364137', scale * 2.65);
    }
    for (let i = first; i <= lastI; i++)
      for (const side of [-1, 1])
        strokePath(i, side, 0, 0, LENGTH, themes[partAt(i).stage.theme].edge, scale * 2.7);
    if (run.d < 23) {
      const [x, y1] = pt(0, -60),
        [, y2] = pt(0, 0);
      line(x, y1, x, y2, '#695f4b', scale * 2.28);
    }
    for (let i = first; i <= lastI; i++)
      for (const side of [-1, 1])
        strokePath(i, side, 0, 0, LENGTH, themes[partAt(i).stage.theme].bed, scale * 2.25);
    if (run.d < 23) {
      const [, y1] = pt(0, -60),
        [, y2] = pt(0, 0);
      for (let z = -59; z < 0; z += 1.2) {
        const [px, py] = pt(0, z);
        if (py > H + 15) continue;
        sleeper(px, py, 0, scale);
      }
      for (let k of [-0.59, 0.59]) {
        const [px] = pt(k, 0);
        line(px, y1, px, y2, '#283a32', Math.max(2.4, scale * 0.21));
        line(px - 0.55, y1, px - 0.55, y2, '#c1c6ae', Math.max(1, scale * 0.105));
      }
    }
    for (let i = first; i <= lastI; i++) {
      const part = partAt(i);
      for (let t = 0.35; t < LENGTH; t += 1.16) {
        for (let side of [-1, 1]) {
          if (side === 1 && (t <= part.fork || t >= 24.6)) continue;
          const [x, y] = pt(railX(t, side, part), i * LENGTH + t),
            dx = (railX(t + 0.16, side, part) - railX(t - 0.16, side, part)) * sx;
          if (y < -20 || y > H + 20) continue;
          sleeper(x, y, Math.atan2(dx, 0.32 * sy), scale);
        }
      }
      for (const side of [-1, 1])
        for (let k of [-0.59, 0.59]) {
          strokePath(i, side, k, 0, LENGTH, '#2d3a31', Math.max(2.4, scale * 0.22));
          strokePath(
            i,
            side,
            k - 0.035,
            0,
            LENGTH,
            themes[part.stage.theme].rail,
            Math.max(1.1, scale * 0.105),
          );
        }
      const chosen = i === run.target ? run.selection : run.locks[i];
      if (chosen && i >= run.lastPass) {
        const active = i === run.target;
        strokePath(
          i,
          chosen,
          0,
          part.fork + 0.3,
          part.check + 2.6,
          active ? '#f9cc64' : '#e1b65d68',
          Math.max(1.5, scale * 0.15),
          [Math.max(3, sy * 0.65), Math.max(3, sy * 0.72)],
        );
      }
    }
    for (let i = first; i <= lastI; i++) decorations(i);
  }
  function signal(i, side, safe, x, z) {
    const [px, py] = pt(x, z),
      size = clamp(sx * 0.62, 5, 18),
      pulse = reduced.matches ? 1 : 0.6 + 0.4 * Math.sin(decorativeTime * 5 + i);
    // Attach signal to the outside of each branch, with traffic-light shape and explicit check/cross.
    let xx = px + side * sx * 1.18;
    line(xx, py, xx, py + size * 1.5, '#203d30', Math.max(2, size * 0.22));
    line(
      px + side * sx * 0.72,
      py + size * 1.12,
      xx,
      py + size * 1.12,
      '#9d976e',
      Math.max(2, size * 0.15),
    );
    round(
      xx - size * 0.73,
      py - size * 1.15,
      size * 1.46,
      size * 1.75,
      size * 0.3,
      '#1a3029',
      '#a9b294',
      Math.max(1, size * 0.09),
    );
    circle(
      xx,
      py - size * 0.25,
      size * 0.55,
      safe ? '#b0f4a2' : '#ff7964',
      safe ? '#76b57c' : '#a74638',
      Math.max(1, size * 0.07),
    );
    ctx.save();
    ctx.globalAlpha = pulse * 0.27;
    circle(xx, py - size * 0.25, size * 0.78, safe ? '#b0f4a2' : '#fa6d58');
    ctx.restore();
    const a = size * 0.24,
      yy = py - size * 0.25;
    if (safe) {
      line(xx - a, yy, xx - a * 0.25, yy + a * 0.8, '#224632', Math.max(1.3, size * 0.13));
      line(xx - a * 0.25, yy + a * 0.8, xx + a, yy - a, '#224632', Math.max(1.3, size * 0.13));
    } else {
      line(xx - a, yy - a, xx + a, yy + a, '#772b25', Math.max(1.3, size * 0.13));
      line(xx + a, yy - a, xx - a, yy + a, '#772b25', Math.max(1.3, size * 0.13));
    }
  }
  function engine(px, py, w, h, angle, enemy = false, wagon = false) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);
    round(-w * 0.53 + 2, -h * 0.46 + 3, w * 1.13, h, Math.min(w, h) * 0.18, '#10281e91');
    for (let k of [-1, 1])
      for (let y of [-0.31, 0.24])
        round(
          k * w * 0.5 - w * 0.12,
          h * y,
          w * 0.24,
          h * 0.21,
          w * 0.08,
          '#172b24',
          '#a0a58d',
          0.7,
        );
    const playerColor = trainFor(run.trainModel).color;
    if (wagon) {
      round(-w * 0.45, -h * 0.47, w * 0.9, h * 0.94, w * 0.12, '#98703d', '#f3c779', 1.2);
      round(-w * 0.33, -h * 0.37, w * 0.66, h * 0.74, w * 0.08, '#634c32');
      for (let y of [-0.21, 0, 0.21])
        line(-w * 0.3, h * y, w * 0.3, h * y, '#b99157', Math.max(1, w * 0.06));
    } else {
      round(
        -w * 0.47,
        -h * 0.49,
        w * 0.94,
        h * 0.98,
        w * 0.16,
        enemy ? '#a04f40' : '#b87920',
        '#2a3d2a',
        1.5,
      );
      round(
        -w * 0.42,
        -h * 0.48,
        w * 0.84,
        h * 0.87,
        w * 0.15,
        enemy ? '#ed7a56' : playerColor,
        enemy ? '#f9b082' : '#fff09d',
        Math.max(1, w * 0.065),
      );
      round(-w * 0.31, h * 0.05, w * 0.62, h * 0.31, w * 0.07, enemy ? '#874638' : '#b46e32');
      round(
        -w * 0.31,
        -h * 0.27,
        w * 0.62,
        h * 0.2,
        w * 0.075,
        '#345b54',
        '#ebefbd',
        Math.max(0.9, w * 0.048),
      );
      round(-w * 0.23, -h * 0.25, w * 0.34, h * 0.11, w * 0.05, '#a9d9bd');
      circle(
        0,
        h * 0.14,
        w * 0.19,
        enemy ? '#6d372c' : '#5b6340',
        '#e3d4a4',
        Math.max(0.8, w * 0.04),
      );
      line(
        -w * 0.28,
        -h * 0.4,
        w * 0.28,
        -h * 0.4,
        enemy ? '#eedba7' : '#fff0b2',
        Math.max(1.4, w * 0.1),
      );
      for (const k of [-1, 1]) circle(k * w * 0.26, -h * 0.39, w * 0.085, '#fffac5');
      line(-w * 0.33, h * 0.37, w * 0.33, h * 0.37, '#374a32', Math.max(1.2, w * 0.065));
      if (!enemy && ['bramble', 'ember'].includes(run.trainModel)) {
        round(-w * 0.25, -h * 0.31, w * 0.5, h * 0.63, w * 0.23, playerColor, '#273c41', 1.3);
        circle(0, -h * 0.21, w * 0.15, '#243944', '#d9b97b', 1.5);
        round(-w * 0.42, h * 0.17, w * 0.84, h * 0.24, w * 0.14, '#fff0cc');
      }
    }
    ctx.restore();
  }
  function hazard(i, part) {
    const t = opponent(run, part);
    if (!t) return;
    for (let j = 0; j <= t.cars; j++) {
      const ghost = run.ghostWrecks?.[i],
        pose = ghost
          ? ghostWreckPose(run.time - ghost.time, ghost.direction, j, reduced.matches)
          : null,
        z = (ghost?.trafficD ?? t.d) + j * 3.2,
        pos = incomingPose(run, part, z),
        [x, y] = pt(pos.x, z);
      if (y < -75 || y > H + 75) continue;
      const dx = (incomingPose(run, part, z + 0.12).x - incomingPose(run, part, z - 0.12).x) * sx;
      engine(
        x + (pose?.x ?? 0) * sx,
        y + (pose?.z ?? 0) * sy,
        Math.max(12, sx * 1.5),
        Math.max(20, sy * 3.3),
        Math.PI + Math.atan2(dx, 0.24 * sy) + (pose?.yaw ?? 0),
        true,
        j > 0,
      );
    }
  }
  function cargoBadge(x, y, text, r) {
    circle(x, y, r * 1.4, '#f5cf6933');
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    round(-r * 0.65, -r * 0.65, r * 1.3, r * 1.3, r * 0.22, '#f7ce66', '#fff0b7', 1.4);
    ctx.restore();
    label(text, x, y, Math.max(9, r * 0.88), '#523d25');
  }
  function timedCrossing(i, part) {
    const side = part.risk;
    if (!side) return;
    const center = railX(part.check, side, part),
      z = i * LENGTH + part.check,
      [x, y] = pt(center, z),
      scale = clamp(sx, 5, 35);
    const [a] = pt(center - 4.9, z),
      [b] = pt(center + 4.9, z),
      width = scale * 0.83;
    // The transverse shuttle line stops short of the guaranteed-safe branch.
    line(a, y, b, y, '#27353a', width * 1.3);
    for (let xx = a + scale * 0.3; xx < b; xx += scale * 0.63)
      line(xx, y - width * 0.46, xx, y + width * 0.46, '#897b6c', Math.max(1.3, scale * 0.1));
    for (let k of [-0.29, 0.29])
      line(a, y + k * width, b, y + k * width, '#bec7b4', Math.max(1, scale * 0.08));
    round(
      x - scale * 0.98,
      y - width * 0.72,
      scale * 1.96,
      width * 1.44,
      1.5,
      '#5a5d50',
      '#dcbd77',
      1,
    );
    for (let k = -2; k <= 2; k++)
      line(
        x + k * scale * 0.38 - 2,
        y - width * 0.48,
        x + k * scale * 0.38 + 2,
        y - width * 0.22,
        '#efcd83',
        Math.max(1, scale * 0.055),
      );
    const ghost = run.ghostWrecks?.[i],
      pose = ghost
        ? ghostWreckPose(run.time - ghost.time, ghost.direction, 0, reduced.matches)
        : null,
      gate = crossing(part, ghost?.time ?? run.time),
      direction = Math.sin(gate.phase * Math.PI * 2) > 0 ? -Math.PI / 2 : Math.PI / 2;
    engine(
      x + (gate.position + (pose?.x ?? 0)) * sx,
      y + (pose?.z ?? 0) * sy,
      Math.max(11, sx * 0.93),
      Math.max(15, sx * 2.4),
      direction + (pose?.yaw ?? 0),
      true,
    );
  }
  function riskSignal(i, part) {
    const side = part.risk,
      local = part.fork + (part.check - part.fork) * 0.61,
      [px, py] = pt(railX(local, side, part), i * LENGTH + local),
      r = clamp(sx * 0.9, 10, 24),
      xx = clamp(px + side * sx * 1.42, r + 3, W - r - 3);
    const forecast = crossingForecast(run, part),
      live = crossing(part, run.time);
    line(xx, py, xx, py + r * 1.6, '#283c32', Math.max(2, r * 0.18));
    line(px + side * sx * 0.67, py + r * 0.9, xx, py + r * 0.9, '#c6a76b', Math.max(1.2, r * 0.13));
    circle(xx, py, r * 1.07, '#202c2b', '#f5cb71', Math.max(1.2, r * 0.12));
    // Color arcs indicate open/blocked windows; white needle forecasts arrival.
    for (const [start, end, closed] of CROSSING_ARCS) {
      ctx.beginPath();
      ctx.arc(xx, py, r * 0.83, start - Math.PI / 2, end - Math.PI / 2);
      ctx.strokeStyle = closed ? '#f27867' : '#a5e6a1';
      ctx.lineWidth = Math.max(2, r * 0.23);
      ctx.stroke();
    }
    const theta = forecast.phase * Math.PI * 2 - Math.PI / 2;
    line(
      xx,
      py,
      xx + Math.cos(theta) * r * 0.68,
      py + Math.sin(theta) * r * 0.68,
      forecast.blocked ? '#ff7964' : '#c9ffd2',
      Math.max(1.5, r * 0.15),
    );
    circle(xx, py, r * 0.14, '#fff1c4');
    const by = py - r * 1.6,
      bw = Math.max(27, r * 2.1),
      bh = Math.max(14, r * 0.82);
    round(xx - bw / 2, by - bh / 2, bw, bh, 4, '#eec262', '#fff0bd', 0.8);
    label('+4', xx, by, Math.max(10, r * 0.65), '#333421');
    // The shuttle's live status is a separate cue from the forecast dial.
    circle(
      xx,
      py + r * 1.37,
      Math.max(2.5, r * 0.2),
      live.blocked ? '#ff7964' : '#b0f4a2',
      '#1e342c',
      0.7,
    );
  }
  function decorations(i) {
    const part = partAt(i);
    if (!part) return;
    for (const side of [-1, 1]) {
      const gate = timedBranch(part, side);
      if (gate) {
        timedCrossing(i, gate);
        riskSignal(i, gate);
        continue;
      }
      const local = part.fork + (part.check - part.fork) * 0.61;
      signal(i, side, part.hazard !== side, railX(local, side, part), i * LENGTH + local);
    }
    hazard(i, part);
    if (part.cargo && run.lastPass < i) {
      const [x, y] = pt(railX(part.check, part.cargo, part), i * LENGTH + part.check);
      cargoBadge(x, y, '+2', clamp(sx * 0.55, 6, 18));
    }
    if (i === run.target) {
      const [x, y] = pt(0, i * LENGTH + part.fork),
        r = clamp(sx * 0.64, 6, 18);
      circle(x, y, r * 1.35, '#eac05a33', '#f5d678', Math.max(1.1, r * 0.12));
      circle(x, y, r * 0.75, '#f7cb65', '#fff2c5', 1.2);
      line(
        x - r * 0.26 * run.selection,
        y + r * 0.3,
        x + r * 0.36 * run.selection,
        y - r * 0.32,
        '#344331',
        Math.max(2, r * 0.22),
      );
      circle(x - r * 0.26 * run.selection, y + r * 0.3, r * 0.14, '#344331');
      let side = run.selection,
        local = part.fork + (part.peak - part.fork) * 0.55;
      const [bx, by] = pt(railX(local, side, part), i * LENGTH + local),
        sz = clamp(sx * 0.48, 4, 10);
      ctx.beginPath();
      ctx.moveTo(bx + side * sz, by - sz);
      ctx.lineTo(bx - side * sz, by - sz * 0.2);
      ctx.lineTo(bx + side * sz * 0.12, by + sz);
      ctx.closePath();
      ctx.fillStyle = '#ffd36c';
      ctx.fill();
    }
  }
  function addParticles(x, z, count, type) {
    for (let i = 0; i < count; i++) {
      const a = wind(i, now * 100, type === 'crash' ? 2 : 1) * Math.PI * 2,
        v = 15 + wind(i, now, 5) * 55;
      particles.push({
        x,
        z,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        dx: 0,
        dy: 0,
        age: 0,
        lifetime: 0.35 + wind(i, now, 8) * 0.55,
        r: 1.5 + wind(i, now, 9) * 3.5,
        c:
          type === 'crash'
            ? ['#ff7863', '#f4c968', '#394b36'][i % 3]
            : ['#fff8c6', '#f6d36c', '#b3f1a2'][i % 3],
      });
    }
  }
  function effects(dt) {
    for (const p of particles) {
      p.age += dt;
      p.dx += p.vx * dt;
      p.dy += p.vy * dt;
      p.vy += 24 * dt;
      const [x, y] = pt(p.x, p.z);
      ctx.globalAlpha = Math.max(0, 1 - p.age / p.lifetime);
      circle(x + p.dx, y + p.dy, p.r, p.c);
    }
    ctx.globalAlpha = 1;
    particles = particles.filter((p) => p.age < p.lifetime);
  }
  function train() {
    function angle(z) {
      return Math.atan2((trainX(run, z + 0.1) - trainX(run, z - 0.1)) * sx, 0.2 * sy);
    }
    const w = Math.max(12, sx * 1.5),
      h = Math.max(20, sy * 3.3);
    let [wx, wy] = pt(trainX(run, run.d - CONSIST_OFFSETS[1]), run.d - CONSIST_OFFSETS[1]),
      [x, y] = pt(trainX(run), run.d);
    const wPose =
      run.crash && run.dead
        ? crashPose(wreckAge, run.speed, run.crash.hitWagon, run.crash.direction, reduced.matches)
        : null;
    if (wPose) {
      wx += wPose.wagon.x * sx;
      wy += wPose.wagon.z * sy;
      x += wPose.engine.x * sx;
      y += wPose.engine.z * sy;
    }
    // The additional cars only change the visual consist, not ranked hitboxes.
    let previous = [wx, wy];
    for (const offset of CONSIST_OFFSETS.slice(2)) {
      const z = run.d - offset;
      const [cx, cy] = pt(trainX(run, z), z);
      line(previous[0], previous[1], cx, cy, '#283d2c', Math.max(2, sx * 0.15));
      engine(cx, cy, w * 0.92, h * 0.79, angle(z), false, true);
      previous = [cx, cy];
    }
    line(x, y, wx, wy, '#283d2c', Math.max(2, sx * 0.15));
    engine(
      wx,
      wy,
      w * 0.92,
      h * 0.79,
      angle(run.d - CONSIST_OFFSETS[1]) + (wPose?.wagon.yaw ?? 0),
      false,
      true,
    );
    if (!run.dead && !reduced.matches && graphics().particles) {
      const t = (decorativeTime * 2.3) % 1;
      circle(
        x + Math.sin(decorativeTime * 3) * 2,
        y + h * 0.27 + t * 14,
        w * 0.12 * (1 + t),
        'rgba(225,232,194,' + (1 - t) * 0.28 + ')',
      );
    }
    engine(x, y, w, h, angle(run.d) + (wPose?.engine.yaw ?? 0), false);
  }
  function crashEffects() {
    const c = run.dead ? run.crash : run.ghostImpact;
    if (!c) return;
    const age = run.dead ? wreckAge : run.time - c.time;
    if (age > 1.3) return;
    if (crashKey !== c) {
      crashKey = c;
      crashSpecs = crashParticles(run.seed + c.index * 71, reduced.matches);
    }
    const [x, y] = pt(c.impactX, c.impactZ);
    for (const p of crashSpecs) {
      const q = particlePose(p, age);
      if (!q) continue;
      ctx.globalAlpha = q.alpha;
      const px = x + q.x * sx,
        py = y + q.z * sy - q.y * sy * 0.45;
      if (p.kind === 0)
        line(
          px,
          py,
          px + Math.cos(q.angle) * q.size * sx * q.stretch,
          py + Math.sin(q.angle) * q.size * sx * q.stretch,
          '#ffe3a0',
          Math.max(1.3, q.size * sx),
        );
      else if (p.kind === 1) round(px, py, q.size * sx, q.size * sx, 1, '#786b5d');
      else circle(px, py, q.size * sx, '#a2aba0');
    }
    ctx.globalAlpha = 1;
  }
  function recordEffects() {
    const [x, y] = pt(trainX(run), run.d),
      colors = ['#ffd166', '#fff2ba', '#eeae42', '#83e0c2'];
    for (const p of recordParticles(run.seed + run.lastPass * 37, recordAge, reduced.matches)) {
      const px = x + p.x * sx,
        py = y + p.z * sy - p.y * sy * 0.65;
      if (p.kind === 1) {
        ctx.globalAlpha = 0.53;
        circle(px, py, p.size * sx, '#fff8dd');
        ctx.globalAlpha = 1;
      } else {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.angle);
        ctx.fillStyle = colors[p.color];
        ctx.fillRect(-p.size * sx, -p.size * sx * 0.3, p.size * sx * 2, p.size * sx * 0.6);
        ctx.restore();
      }
    }
  }
  function drawFrame(dt) {
    if (W < 2 || H < 2) return;
    if (partCache.size > 32) {
      const current = Math.floor(run.d / LENGTH);
      for (const i of partCache.keys()) if (i < current - 4) partCache.delete(i);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ground();
    track();
    train();
    if (graphics().particles) {
      effects(dt);
      crashEffects();
      recordEffects();
    } else particles = [];
    const vignette = ctx.createRadialGradient(
      W / 2,
      H * 0.5,
      H * 0.12,
      W / 2,
      H * 0.5,
      Math.max(W, H) * 0.69,
    );
    vignette.addColorStop(0.3, '#0c261d00');
    vignette.addColorStop(1, '#0b241e63');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);
  }

  function renderState(nextRun, nextMode, time, dt, crashAge = 0, celebrationAge = -1) {
    if (run.seed !== nextRun.seed || run.trialRoute !== nextRun.trialRoute) {
      partCache.clear();
      particles = [];
      crashSpecs = null;
    }
    run = nextRun;
    mode = nextMode;
    now = time;
    wreckAge = crashAge;
    recordAge = celebrationAge;
    if (mode !== 'paused') decorativeTime += Math.max(0, dt);
    drawFrame(dt);
  }
  return {
    draw: renderState,
    burst(x, z, count, type, time) {
      now = time;
      if (graphics().particles) addParticles(x, z, count, type);
    },
    reset() {
      partCache.clear();
      particles = [];
      crashSpecs = null;
      recordAge = -1;
      decorativeTime = 0;
    },
    dispose() {
      observer.disconnect();
      window.removeEventListener('resize', resize);
    },
  };
}
