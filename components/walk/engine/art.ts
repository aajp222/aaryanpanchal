/**
 * Pictures. Two kinds:
 *
 *  - Aaryan's own: the crab, the sun and moon, the sea, hills, mist and paper
 *    from his Fukui artwork, loaded from public/walk.
 *  - Things no photograph exists of (a door, a lectern, a pair of shoes). Those
 *    are drawn once on the spot and "printed" to match his crab: flat colour, a
 *    dark line round the outside, and specks of paper showing through.
 */
import { c, Ctx, H, W, cover, hash } from './stage';

const files = new Map<string, HTMLImageElement>();
/** The image once it has arrived, or null. Asking for it starts the download. */
export function pic(name: string): HTMLImageElement | null {
  let i = files.get(name);
  if (!i) {
    i = new Image();
    i.decoding = 'async';
    i.src = `/walk/${name}`;
    files.set(name, i);
  }
  return i.complete && i.naturalWidth > 0 ? i : null;
}

export function off(w: number, h: number, draw: (k: Ctx) => void) {
  const k = document.createElement('canvas');
  k.width = Math.round(w);
  k.height = Math.round(h);
  draw(k.getContext('2d')!);
  return k;
}

const sheets = new Map<string, HTMLCanvasElement>();
/** Makes something the first time it is asked for, and keeps it. */
export function once(key: string, make: () => HTMLCanvasElement) {
  let s = sheets.get(key);
  if (!s) {
    s = make();
    sheets.set(key, s);
  }
  return s;
}
/** Hands the memory back. Phones have very little of it for canvases. */
export function forget(keep: (key: string) => boolean) {
  for (const [k, s] of sheets)
    if (!keep(k)) {
      s.width = s.height = 0;
      sheets.delete(k);
    }
}

export const INK = '#1d0f12';

/** Prints a drawing: outline, flat colour, paper specks. */
export function print(w: number, h: number, draw: (k: Ctx) => void, line = 4, speck = 1) {
  const flat = off(w, h, draw);
  const shape = off(w, h, (k) => {
    k.drawImage(flat, 0, 0);
    k.globalCompositeOperation = 'source-in';
    k.fillStyle = INK;
    k.fillRect(0, 0, w, h);
  });
  const done = off(w, h, (k) => {
    if (line)
      for (let i = 0; i < 12; i++)
        k.drawImage(shape, Math.cos((i * Math.PI) / 6) * line, Math.sin((i * Math.PI) / 6) * line);
    k.drawImage(flat, 0, 0);
    if (!speck) return;
    k.globalCompositeOperation = 'source-atop';
    for (let i = 0, n = ((w * h) / 700) * speck; i < n; i++) {
      k.fillStyle = i % 4 ? '#fbf1da66' : '#1d0f1233';
      const r = 0.5 + hash(i) * 1.3;
      k.fillRect(hash(i + 0.31) * w, hash(i + 0.73) * h, r, r);
    }
  });
  flat.width = shape.width = 0;
  return done;
}

/** A wavering line through points, as if by hand. */
export function hand(k: Ctx, pts: [number, number][], seed = 0, wob = 1.6, close = true) {
  k.beginPath();
  const n = pts.length;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = pts[i],
      b = pts[(i + 1) % n],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      m = Math.max(1, Math.round(d / 46));
    if (!i) k.moveTo(a[0], a[1]);
    for (let j = 1; j <= m; j++) {
      const t = j / m,
        e = j === m ? 0 : wob;
      k.lineTo(
        a[0] + (b[0] - a[0]) * t + (hash(seed + i * 13 + j) - 0.5) * 2 * e,
        a[1] + (b[1] - a[1]) * t + (hash(seed + i * 17 + j + 9) - 0.5) * 2 * e,
      );
    }
  }
  if (close) k.closePath();
}
export const fillHand = (k: Ctx, col: string, pts: [number, number][], seed = 0, wob = 1.6) => {
  hand(k, pts, seed, wob);
  k.fillStyle = col;
  k.fill();
};
export const rect = (x: number, y: number, w: number, h: number): [number, number][] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Washi over everything, so gates, drawings and sky sit on the same sheet. */
export function washi(a = 0.5) {
  const p = pic('paper-day.jpg');
  if (!p || a <= 0) return;
  c.globalCompositeOperation = 'multiply';
  cover(p, a);
  c.globalCompositeOperation = 'source-over';
}

/** The sky: his daytime paper turning into his night paper. `n` is 0 by day and 1 at night. */
export function sky(n: number, a = 1) {
  const d = pic('paper-day.jpg'),
    k = pic('paper-night.jpg');
  c.globalAlpha = a;
  c.fillStyle = n > 0.5 ? '#1c3049' : '#efe5cd';
  if (!d || !k) c.fillRect(0, 0, W, H);
  c.globalAlpha = 1;
  if (d && n < 1) cover(d, a);
  if (k && n > 0) cover(k, a * n);
}

/** His sun, turning into his moon. The same disc follows the whole story. */
export function disc(x: number, y: number, r: number, n: number, a = 1) {
  const s = pic('sun.webp'),
    m = pic('moon.webp');
  if (s && n < 1) {
    c.globalAlpha = a * (n > 0.5 ? 2 * (1 - n) : 1);
    c.drawImage(s, x - r, y - r, r * 2, r * 2);
  }
  if (m && n > 0) {
    c.globalAlpha = a * (n < 0.5 ? 2 * n : 1);
    c.drawImage(m, x - r, y - r, r * 2, r * 2);
  }
  c.globalAlpha = 1;
}

/** A drawing placed by its bottom centre, `w` wide. */
export function put(im: HTMLImageElement | HTMLCanvasElement | null, x: number, y: number, w: number, a = 1, rot = 0) {
  if (!im || !im.width || a <= 0) return;
  const h = (im.height * w) / im.width;
  c.globalAlpha = a;
  if (rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.drawImage(im, -w / 2, -h, w, h);
    c.restore();
  } else c.drawImage(im, x - w / 2, y - h, w, h);
  c.globalAlpha = 1;
}
