/**
 * The stage: a small 3D painter on a 2D canvas.
 *
 * One unit is about a metre. +z leads into the work, -z leads into the past.
 * Shapes are given as points in the world, cut at the near plane so nothing
 * pops when you walk past it, and filled with flat colour.
 */
export type P3 = readonly [number, number, number];
export type RGB = readonly [number, number, number];
export type Ctx = CanvasRenderingContext2D;

export const lim = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
/** Smooth step from 0 to 1. */
export const sm = (x: number) => {
  x = lim(x, 0, 1);
  return x * x * (3 - 2 * x);
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const blend = (a: RGB, b: RGB, t: number): RGB => [
  mix(a[0], b[0], t) | 0,
  mix(a[1], b[1], t) | 0,
  mix(a[2], b[2], t) | 0,
];
export const rgb = (a: RGB, o?: number) => (o === undefined ? `rgb(${a})` : `rgba(${a},${o})`);
export const shade = (a: RGB, k: number): string =>
  rgb([lim(a[0] * k, 0, 255) | 0, lim(a[1] * k, 0, 255) | 0, lim(a[2] * k, 0, 255) | 0]);
/** The same "random" number for the same input, so nothing shimmers. */
export const hash = (i: number) => {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};
/** 0 before a, 1 between b and c, 0 after d, smooth on both sides. */
export const window4 = (v: number, a: number, b: number, c4: number, d: number) =>
  Math.min(sm((v - a) / (b - a)), sm((d - v) / (d - c4)));

export let c: Ctx;
export let W = 1,
  H = 1,
  F = 1,
  T = 0,
  cs = 1,
  sn = 0,
  slim = false;
/** Where you stand, which way you face, the horizon, and how far the end of the path sits from the middle of the screen. */
export const cam = { x: 0, y: 1.5, z: 0, yaw: 0, hor: 0, off: 0 };

/** Family names for the canvas, read from the CSS variables in fonts.ts. */
export const faces = {
  body: 'sans-serif',
  heavy: 'sans-serif',
  brush: 'serif',
  pen: 'cursive',
  typed: 'monospace',
  serif: 'serif',
};

const NEAR = 0.14;
let main: HTMLCanvasElement,
  depth = 0;
const spares: HTMLCanvasElement[] = [];

export function attach(cv: HTMLCanvasElement, root: HTMLElement) {
  main = cv;
  c = cv.getContext('2d', { alpha: false })!;
  const st = getComputedStyle(root);
  for (const k of Object.keys(faces) as (keyof typeof faces)[]) {
    const v = st.getPropertyValue(`--f-${k}`).trim();
    if (v) faces[k] = v;
  }
}

export function size(w: number, h: number) {
  W = w;
  H = h;
  slim = w < 700;
  F = Math.max(h * 0.86, w * 0.5);
  const d = Math.min(devicePixelRatio || 1, slim ? 2 : 1.6);
  main.width = Math.round(w * d);
  main.height = Math.round(h * d);
  c.setTransform(main.width / w, 0, 0, main.height / h, 0, 0);
}

export function aim(t = T) {
  cs = Math.cos(cam.yaw);
  sn = Math.sin(cam.yaw);
  T = t;
}
/** Stand somewhere for a moment, draw, and step back. */
export function stand(p: Partial<typeof cam>, draw: () => void) {
  const keep = { ...cam };
  Object.assign(cam, p);
  aim();
  draw();
  Object.assign(cam, keep);
  aim();
}

const turn = (x: number, y: number, z: number): [number, number, number] => {
  const dx = x - cam.x,
    dz = z - cam.z;
  return [dx * cs - dz * sn, y, dx * sn + dz * cs];
};
const flat = (p: readonly number[]): [number, number] => [
  W / 2 + cam.off + (F * p[0]) / p[2],
  cam.hor + (F * (cam.y - p[1])) / p[2],
];
/** World point to [screen x, screen y, distance], or null when it is behind you. */
export function pj(x: number, y: number, z: number): [number, number, number] | null {
  const p = turn(x, y, z);
  if (p[2] < NEAR) return null;
  const s = flat(p);
  return [s[0], s[1], p[2]];
}

export function path(pts: P3[]) {
  const o: [number, number][] = [];
  let a = turn(...pts[pts.length - 1]);
  for (const p of pts) {
    const b = turn(...p),
      ia = a[2] >= NEAR,
      ib = b[2] >= NEAR;
    if (ia !== ib) {
      const t = (NEAR - a[2]) / (b[2] - a[2]);
      o.push(flat([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]));
    }
    if (ib) o.push(flat(b));
    a = b;
  }
  if (o.length < 3) return false;
  c.beginPath();
  o.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
  c.closePath();
  return true;
}
export const poly = (pts: P3[], col: string | CanvasGradient) => {
  if (path(pts)) {
    c.fillStyle = col;
    c.fill();
  }
};
export const box = (x0: number, y0: number, x1: number, y1: number, z: number, col: string | CanvasGradient) =>
  poly(
    [
      [x0, y0, z],
      [x1, y0, z],
      [x1, y1, z],
      [x0, y1, z],
    ],
    col,
  );

export function grad(x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  s.forEach((q) => g.addColorStop(q[0], q[1]));
  return g;
}
export function glow(x: number, y: number, r: number, ...s: [number, string][]) {
  if (r <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  s.forEach((q) => g.addColorStop(q[0], q[1]));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
/** Where the end of the path is on screen. */
export const vanish = () => W / 2 + cam.off - F * Math.tan(lim(cs < 0 ? -sn : sn, -0.9, 0.9));

/** Draws something as one see-through layer, so its own parts don't show through each other. */
export function ghost(alpha: number, draw: () => void) {
  if (alpha <= 0.004) return;
  if (alpha >= 0.996) {
    draw();
    return;
  }
  const spare = (spares[depth] ??= document.createElement('canvas'));
  if (spare.width !== main.width || spare.height !== main.height) {
    spare.width = main.width;
    spare.height = main.height;
  }
  const k = spare.getContext('2d')!,
    keep = c;
  k.setTransform(1, 0, 0, 1, 0, 0);
  k.globalAlpha = 1;
  k.globalCompositeOperation = 'source-over';
  k.clearRect(0, 0, spare.width, spare.height);
  k.setTransform(main.width / W, 0, 0, main.height / H, 0, 0);
  c = k;
  depth++;
  try {
    draw();
  } finally {
    c = keep;
    depth--;
  }
  c.globalAlpha = alpha;
  c.drawImage(spare, 0, 0, W, H);
  c.globalAlpha = 1;
}

/** Covers the screen with an image, like `background-size: cover`. */
export function cover(im: CanvasImageSource & { width: number; height: number }, a = 1, zoom = 1, ox = 0.5, oy = 0.5) {
  const k = Math.max(W / im.width, H / im.height) * zoom,
    w = im.width * k,
    h = im.height * k;
  c.globalAlpha = a;
  c.drawImage(im, (W - w) * ox, (H - h) * oy, w, h);
  c.globalAlpha = 1;
}
