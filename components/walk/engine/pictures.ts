/**
 * The memories there are photographs of. All of them are real: the view from
 * the car, the school, stills from the morning show he worked on, his own
 * drawing of the crab, and the crab itself.
 */
import { INK, pic } from './art';
import type { Melt, Side } from './melt';
import type { Scene } from './scene';
import { c, faces, grad, H, lim, mix, slim, sm, T, W } from './stage';

type Rect = { x: number; y: number; w: number; h: number };
/** Pours one photo, or fades it in flat where there is no WebGL. */
function show(melt: Melt | null, name: string, r: Rect, a: number, o: { reach?: number; m?: number; p?: number } = {}) {
  if (a <= 0) return;
  if (melt) {
    const t = melt.tex(name);
    if (t.ready)
      melt.pour({
        a: { o: t, x: r.x, y: r.y, w: r.w / 2, h: r.h / 2, m: o.m, p: o.p ?? 1.7 },
        alpha: a,
        reach: o.reach,
      });
    return;
  }
  const im = pic(`${name}.jpg`);
  if (im) {
    c.globalAlpha = a;
    c.fillStyle = '#0c090b';
    c.fillRect(0, 0, W, H);
    c.drawImage(im, r.x - r.w / 2, r.y - r.h / 2, r.w, r.h);
    c.globalAlpha = 1;
  }
}
/** A row of photos that flow into one another. `at` is which one you are on, and how far to the next. */
function row(melt: Melt | null, names: string[], rect: (i: number) => Rect, at: number, a: number, reach = 99) {
  const i = Math.min(names.length - 1, Math.floor(at + 0.0005)),
    f = lim(at - i, 0, 1),
    next = f > 0 ? names[i + 1] : undefined,
    r = rect(i);
  if (!melt || !next) {
    show(melt, names[i], r, a, { reach, p: i * 2.17 + 0.6 });
    if (next) show(melt, next, rect(i + 1), a * f, { p: (i + 1) * 2.17 + 0.6 });
    return;
  }
  const A = melt.tex(names[i]),
    B = melt.tex(next),
    q = rect(i + 1),
    ma = sm(f * 1.7),
    mb = sm((1 - f) * 1.7);
  const side = (o: Side['o'], s: Rect, x: number, m: number, p: number): Side => ({
    o,
    x,
    y: s.y,
    w: (s.w / 2) * (1 - 0.4 * m),
    h: (s.h / 2) * (1 - 0.4 * m),
    m,
    p,
  });
  if (A.ready)
    melt.pour({
      a: side(A, r, r.x - f * W, ma, i * 2.17 + 0.6),
      b: B.ready ? side(B, q, q.x + (1 - f) * W, mb, (i + 1) * 2.17 + 0.6) : null,
      edge: r.x - f * W + W / 2,
      wob: sm(Math.min(1, Math.min(f, 1 - f) * 2.4)),
      reach,
      alpha: a,
    });
}
/** Moves in steps: stays on a picture, then goes to the next between these two points. */
const steps = (v: number, at: [number, number][]) => at.reduce((n, [from, to]) => n + sm((v - from) / (to - from)), 0);
/** Coming out of the gates, a photo starts small at the end of the tunnel and spreads. */
const arrive = (v: number, a: number) =>
  v < 0.2
    ? { alpha: lim(a * 2.4, 0, 1), reach: a >= 1 ? 99 : a ** 1.8 * 11, grow: mix(0.4, 1, sm(a)) }
    : { alpha: a, reach: 99, grow: 1 };

/* ── 04 the car window ────────────────────────────────────────── */

const carRect = (v: number): Rect => {
  const w = (slim ? W * 1.3 : Math.min(W * 0.78, H * 1.18)) * (1 + 0.03 * v);
  return { x: W * (slim ? 0.54 : 0.5), y: H * (slim ? 0.4 : 0.44), w, h: (w * 724) / 1086 };
};
export const car: Scene = {
  photos: ['car'],
  // the real sun in the photo, just above the side mirror
  disc: (v) => {
    const r = carRect(v);
    return [r.x + (0.508 - 0.5) * r.w, r.y + (0.54 - 0.5) * r.h, r.w * 0.028, 0.6];
  },
  pour(melt, v, len, a) {
    // leave through the dark corner of the window frame
    const e = sm((v - (len - 0.3)) / 0.6),
      r = carRect(v),
      w = r.w * (1 + e * 3),
      h = r.h * (1 + e * 3),
      px = 0.13,
      py = 0.1;
    show(melt, 'car', { x: mix(r.x, W / 2 - (px - 0.5) * w, e), y: mix(r.y, H * 0.5 - (py - 0.5) * h, e), w, h }, a, {
      p: 0.4,
    });
  },
};

/* ── 05 to 07 St. Bernard's and the morning show ──────────────── */

const SCHOOL = () =>
  slim ? ['banner', 'doors', 'news-air', 'news-field', 'news-hoop'] : ['doors', 'news-air', 'news-field', 'news-hoop'];
export const school: Scene = {
  photos: ['banner', 'doors', 'news-air', 'news-field', 'news-hoop'],
  pour(melt, v, _len, a) {
    const names = SCHOOL(),
      up = arrive(v, a),
      pan = sm((v - (slim ? 0.72 : 0.1)) / (slim ? 0.42 : 0.95)),
      y = H * (slim ? 0.36 : 0.41);
    const at = steps(
      v,
      slim
        ? [
            [0.46, 0.74],
            [1.06, 1.34],
            [2.06, 2.34],
            [3.06, 3.34],
          ]
        : [
            [1.06, 1.34],
            [2.06, 2.34],
            [3.06, 3.34],
          ],
    );
    row(
      melt,
      names,
      (i) => {
        const n = names[i];
        if (n === 'banner') {
          const h = H * 0.6 * up.grow;
          return { x: W / 2, y: y + H * 0.03 * (1 - sm(v / 0.5)), w: (h * 724) / 1086, h };
        } // look up the pole
        if (n === 'doors') {
          const w = (slim ? H * 0.72 : Math.min(W * 0.82, H * 1.12)) * up.grow,
            spare = slim ? (w - W * 0.9) / 2 : w * 0.05;
          return { x: W / 2 + mix(-spare, spare, pan), y, w, h: (w * 724) / 1086 };
        } // along the windows to the entrance
        const w = slim ? W * 0.98 : Math.min(W * 0.72, H * 1.1);
        return { x: W / 2, y, w, h: n === 'news-hoop' ? (w * 640) / 1200 : (w * 9) / 16 };
      },
      at,
      up.alpha,
      up.reach,
    );
  },
};

/* ── 11 Fukui ─────────────────────────────────────────────────── */

/** Width of the tag's coin, as a share of the whole drawing, and how far down the wall the poster hangs. */
const COIN = 0.0643,
  POSTER = 0.585;
export const fukui: Scene = {
  photos: ['bus', 'held', 'held-tag'],
  disc: (v) => [W / 2, H * mix(0.36, 0.3, lim(v, 0, 1)), Math.min(W, H) * 0.24, 0],
  draw(v) {
    // only the yellow tag, then the claw, then the crab, then a picture of a crab
    const back = sm((v - 0.68) / 0.55),
      wall = sm((v - 1.75) / 0.42),
      near = Math.min(W * 0.62, H * 0.42) / COIN,
      full = Math.max(W, (H * 4) / 3) * (slim ? 1 : 1.03),
      small = Math.min(W * 0.8, H * 0.52);
    const iw =
        Math.exp(mix(mix(Math.log(near), Math.log(full), back), Math.log(small), wall)) *
        (1 + 0.012 * Math.sin(T * 0.5) * (1 - wall)),
      ih = iw * 0.75;
    const fx = mix(mix(0.386, slim ? 0.45 : 0.5, back), 0.5, wall),
      fy = mix(mix(0.395, 0.5, back), 0.5, wall),
      x = W / 2 - fx * iw,
      y = H * mix(mix(0.53, slim ? 0.55 : 0.52, back), POSTER, wall) - fy * ih;
    if (wall > 0) {
      c.fillStyle = grad(0, 0, 0, H, [0, '#f0e7d2'], [0.7, '#e2d5b6'], [1, '#b9a782']);
      c.fillRect(0, 0, W, H);
      const t = Math.max(44, small * 0.16);
      c.strokeStyle = '#1d0f1216';
      c.lineWidth = 1.5;
      c.beginPath();
      for (let i = 0; i * t < H * 0.88; i++) {
        c.moveTo(0, i * t);
        c.lineTo(W, i * t);
        for (let j = -1; j * t * 2 < W + t; j++) {
          const q = j * t * 2 + (i % 2) * t;
          c.moveTo(q, i * t);
          c.lineTo(q, (i + 1) * t);
        }
      }
      c.stroke();
      c.fillStyle = '#5b6b8c';
      c.fillRect(0, H * 0.88, W, H);
      c.fillStyle = '#e8b52c';
      c.fillRect(0, H * 0.9, W, H * 0.022);
      sign(small, wall);
      for (const q of [-1, 1]) flyer(W / 2 + q * small * 0.92, H * (POSTER + 0.02), small * 0.42, q);
      c.fillStyle = `rgba(29,15,18,${0.3 * wall})`;
      c.fillRect(x + small * 0.02, y + small * 0.03, iw, ih);
    } else {
      c.fillStyle = '#c93a1b';
      c.fillRect(0, 0, W, H);
    }
    const red = pic('red.jpg'),
      tag = pic('red-tag.jpg');
    if (red) c.drawImage(red, x, y, iw, ih);
    if (tag && back < 1) c.drawImage(tag, x + 0.27616 * iw, y + 0.27132 * ih, 0.25436 * iw, 0.2907 * ih);
    if (wall > 0) {
      c.globalAlpha = wall;
      c.lineWidth = small * 0.035;
      c.strokeStyle = '#2f3b55';
      c.strokeRect(x, y, iw, ih);
      c.lineWidth = 2;
      c.strokeStyle = INK;
      c.strokeRect(x - small * 0.018, y - small * 0.018, iw + small * 0.036, ih + small * 0.036);
      c.fillStyle = '#ffffff22';
      c.beginPath();
      c.moveTo(x + iw * 0.08, y);
      c.lineTo(x + iw * 0.24, y);
      c.lineTo(x + iw * 0.04, y + ih);
      c.lineTo(x, y + ih);
      c.lineTo(x, y + ih * 0.4);
      c.fill();
      c.globalAlpha = 1;
    }
  },
  pour(melt, v, _len, a) {
    if (v < 2.6) {
      if (melt) for (const n of ['bus', 'held']) melt.tex(n);
      return;
    }
    const inn = sm((v - 2.7) / 0.35),
      e = sm((v - 4.56) / 0.42),
      at = steps(v, [[3.52, 3.84]]),
      y = H * (slim ? 0.38 : 0.42);
    const bw = slim ? W * 0.78 : H * 0.52,
      hw = slim ? W * 1.12 : Math.min(W * 0.72, H * 1.02),
      hh = (hw * 1099) / 1500;
    // from the whole crab to the tag on its claw, which says exactly where it came from
    const Q = slim ? W * 0.9 : Math.min(W * 0.46, H * 0.62),
      w = Math.exp(mix(Math.log(hw), Math.log(Q / 0.2279), e)),
      h = (w * 1099) / 1500,
      tx = mix(W / 2 + (0.5827 - 0.5) * hw, W / 2, e),
      ty = mix(y + (0.36 - 0.5) * hh, y, e);
    if (at < 1)
      row(
        melt,
        ['bus', 'held'],
        (i) => (i ? { x: W / 2, y, w: hw, h: hh } : { x: W / 2, y, w: bw, h: (bw * 1300) / 979 }),
        at,
        a * inn,
        inn >= 1 ? 99 : inn ** 1.8 * 11,
      );
    else show(melt, 'held', { x: tx - (0.5827 - 0.5) * w, y: ty - (0.36 - 0.5) * h, w, h }, a, { p: 2.77 });
    if (e > 0.6) show(melt, 'held-tag', { x: W / 2, y, w: Q, h: Q }, a * sm((e - 0.6) / 0.4), { p: 2.77 });
  },
};
function sign(s: number, a: number) {
  const w = s * 0.62,
    h = s * 0.2,
    x = W / 2 - w / 2,
    y = H * POSTER - s * 0.375 - h * 1.4;
  c.globalAlpha = a;
  c.fillStyle = '#fffaf0';
  c.fillRect(x, y, w, h);
  c.fillStyle = '#d2481f';
  c.fillRect(x, y + h * 0.7, w, h * 0.13);
  c.strokeStyle = INK;
  c.lineWidth = 2;
  c.strokeRect(x, y, w, h);
  c.fillStyle = INK;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = `${h * 0.44}px ${faces.heavy}`;
  c.fillText('福井', x + w * 0.36, y + h * 0.37);
  c.font = `700 ${h * 0.3}px ${faces.body}`;
  c.fillText('Fukui', x + w * 0.68, y + h * 0.39);
  c.textAlign = 'left';
  c.globalAlpha = 1;
}
function flyer(x: number, y: number, w: number, q: number) {
  const h = w * 1.4,
    coin = pic('coin.webp');
  c.fillStyle = q < 0 ? '#27446d' : '#fff6de';
  c.fillRect(x - w / 2, y - h / 2, w, h);
  c.strokeStyle = INK;
  c.lineWidth = 2;
  c.strokeRect(x - w / 2, y - h / 2, w, h);
  if (coin) c.drawImage(coin, x - w * 0.27, y - h * 0.3, w * 0.54, w * 0.47);
  c.fillStyle = q < 0 ? '#f7eed6' : '#27446d';
  for (let i = 0; i < 4; i++)
    c.fillRect(x - w * 0.34, y + h * (0.14 + i * 0.075), w * (i === 3 ? 0.4 : 0.68), h * 0.022);
}
