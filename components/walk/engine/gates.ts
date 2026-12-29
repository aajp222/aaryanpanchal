/**
 * The gates. One tunnel, drawn four ways:
 *
 *   gate   the vermilion gates of Fushimi Inari, lanterns lit after dark
 *   sea    a woodblock print: gates standing in the water under his sun or moon
 *   red    black ink on crumpled red paper, like his line drawing of the crab
 *   blue   the same gates as a working drawing, pale lines on indigo
 *
 * At Fushimi the writing is on the backs of the gates, so you only read it on
 * the way out. The poems here work the same way.
 */
import { disc, off, pic, sky } from './art';
import {
  blend,
  box,
  c,
  cam,
  cover,
  cs,
  faces,
  F,
  glow,
  grad,
  H,
  hash,
  lim,
  path,
  pj,
  poly,
  rgb,
  RGB,
  sm,
  sn,
  T,
  vanish,
  W,
} from './stage';

/** Spacing, half width, post half width, depth and height of a gate, in metres. */
export const GAP = 0.95,
  HW = 1.45,
  PR = 0.2,
  PD = 0.34,
  HT = 3.05;

export type SkinName = 'gate' | 'sea' | 'red' | 'blue';
export type Gate = { i: number; z: number; /** near face */ zf: number; dist: number; front: boolean; fog: number };
export type Writing = { line: string; title: string } | null;
type Skin = {
  back(n: number, beat: number): void;
  gate(g: Gate, n: number): void;
  font: () => string;
  ink: (n: number) => string;
  em: number;
  row?(z: number, k: number, n: number, beat: number): void;
};

/* ── small painted things ─────────────────────────────────────── */

let lamp: HTMLCanvasElement | null = null;
const lantern = () =>
  (lamp ??= off(120, 160, (k) => {
    const g = k.createRadialGradient(60, 84, 4, 60, 80, 62);
    g.addColorStop(0, '#fff1c4');
    g.addColorStop(0.35, '#ff7a3a');
    g.addColorStop(1, '#b3120f');
    k.fillStyle = g;
    k.beginPath();
    k.ellipse(60, 80, 46, 58, 0, 0, 7);
    k.fill();
    k.strokeStyle = '#7a0c0a66';
    k.lineWidth = 2;
    for (let y = 32; y < 134; y += 11) {
      const w = 46 * Math.sqrt(1 - ((y - 80) / 58) ** 2);
      k.beginPath();
      k.ellipse(60, y, w, 5, 0, 0, Math.PI);
      k.stroke();
    }
    k.fillStyle = '#17100d';
    k.fillRect(36, 16, 48, 9);
    k.fillRect(36, 134, 48, 9);
  }));

/** The five shapes every gate is made of, handed to whoever is colouring it in. */
function shape(
  g: Gate,
  foot: number,
  part: (kind: 'side' | 'post' | 'beam' | 'cap', pts: [number, number, number][]) => void,
) {
  const { z, zf: q } = g;
  for (const s of [-1, 1]) {
    const x = s * HW,
      xi = x - s * PR;
    part('side', [
      [xi, foot, z],
      [xi, foot, z + PD],
      [xi, HT, z + PD],
      [xi, HT, z],
    ]);
    part('post', [
      [x - PR, foot, q],
      [x + PR, foot, q],
      [x + PR * 0.88, HT, q],
      [x - PR * 0.88, HT, q],
    ]);
  }
  part('side', [
    [-HW, HT, z],
    [HW, HT, z],
    [HW, HT, z + PD],
    [-HW, HT, z + PD],
  ]);
  part('beam', [
    [-HW - 0.32, HT - 0.58, q],
    [HW + 0.32, HT - 0.58, q],
    [HW + 0.32, HT - 0.36, q],
    [-HW - 0.32, HT - 0.36, q],
  ]);
  part('beam', [
    [-HW - 0.7, HT + 0.14, q],
    [-HW, HT, q],
    [HW, HT, q],
    [HW + 0.7, HT + 0.14, q],
    [HW + 0.74, HT + 0.4, q],
    [HW, HT + 0.26, q],
    [-HW, HT + 0.26, q],
    [-HW - 0.74, HT + 0.4, q],
  ]);
  part('cap', [
    [-HW - 0.76, HT + 0.4, q],
    [-HW, HT + 0.26, q],
    [HW, HT + 0.26, q],
    [HW + 0.76, HT + 0.4, q],
    [HW + 0.86, HT + 0.58, q],
    [HW, HT + 0.42, q],
    [-HW, HT + 0.42, q],
    [-HW - 0.86, HT + 0.58, q],
  ]);
}
/** Flat colour with an ink line round it. */
function inked(
  g: Gate,
  foot: number,
  col: Record<'side' | 'post' | 'beam' | 'cap', RGB>,
  line: RGB,
  far: RGB,
  w = 0.028,
) {
  const f = g.fog * 0.85,
    lw = Math.max(0.8, (w * F) / Math.max(0.6, g.dist)),
    ln = rgb(blend(line, far, f));
  shape(g, foot, (kind, pts) => {
    if (!path(pts.map((p, i) => [p[0] + (hash(g.i * 31 + i) - 0.5) * 0.03, p[1], p[2]]))) return;
    c.fillStyle = rgb(blend(col[kind], far, f));
    c.fill();
    c.strokeStyle = ln;
    c.lineWidth = lw;
    c.lineJoin = 'round';
    c.stroke();
  });
}

/* ── the four skins ───────────────────────────────────────────── */

const FUSHIMI = {
  red: [226, 54, 22],
  lit: [246, 92, 46],
  dark: [128, 24, 8],
  far: [255, 226, 200],
  blk: [24, 13, 10],
} as const;
let far: RGB | undefined;
/** How big the sun is, for when you come out of the gates. */
let grown = 1;
const FUSHIMI_NIGHT = {
  red: [160, 30, 17],
  lit: [226, 66, 34],
  dark: [66, 12, 10],
  far: [70, 40, 48],
  blk: [12, 6, 8],
} as const;

export const SKIN: Record<SkinName, Skin> = {
  gate: {
    back(n) {
      const h = cam.hor,
        v = vanish();
      c.fillStyle = rgb(blend([42, 16, 9], [10, 6, 14], n));
      c.fillRect(0, 0, W, H);
      c.fillStyle = grad(
        0,
        h,
        0,
        H,
        [0, rgb(blend([255, 238, 221], [92, 34, 26], n))],
        [0.16, rgb(blend([207, 196, 189], [54, 30, 34], n))],
        [1, rgb(blend([140, 132, 130], [24, 17, 24], n))],
      );
      c.fillRect(0, h, W, H - h);
      glow(
        v,
        h,
        Math.max(W, H) * 0.42,
        [0, rgb(blend([255, 246, 234], [255, 150, 84], n))],
        [0.35, rgb(blend([255, 185, 138], [190, 44, 26], n), 1 - 0.35 * n)],
        [1, rgb(blend([255, 185, 138], [120, 16, 16], n), 0)],
      );
    },
    gate(g, n) {
      const p = (k: keyof typeof FUSHIMI) => blend(FUSHIMI[k], FUSHIMI_NIGHT[k], n),
        f = g.fog,
        air = far ?? p('far');
      const red = rgb(blend(p('red'), air, f)),
        lit = rgb(blend(p('lit'), air, f)),
        side = rgb(blend(p('dark'), air, f)),
        blk = rgb(blend(p('blk'), air, f * 0.9)),
        z = g.z,
        q = g.zf;
      poly(
        [
          [-HW, 0, z],
          [HW, 0, z],
          [HW, 0, z + PD * 1.5],
          [-HW, 0, z + PD * 1.5],
        ],
        rgb([60, 25, 15], 0.24 * (1 - f)),
      );
      for (const s of [-1, 1]) {
        const x = s * HW,
          xi = x - s * PR;
        poly(
          [
            [xi, 0, z],
            [xi, 0, z + PD],
            [xi, HT, z + PD],
            [xi, HT, z],
          ],
          side,
        );
        box(x - PR, 0, x + PR, HT, q, red);
        box(x - s * PR, 0, x - s * PR * 0.55, HT, q, lit);
        box(x - PR, 0, x + PR, 0.34, q, blk);
      }
      poly(
        [
          [-HW, HT, z],
          [HW, HT, z],
          [HW, HT, z + PD],
          [-HW, HT, z + PD],
        ],
        side,
      );
      box(-HW - 0.3, HT - 0.55, HW + 0.3, HT - 0.36, q, red);
      poly(
        [
          [-HW - 0.7, HT + 0.14, q],
          [-HW, HT, q],
          [HW, HT, q],
          [HW + 0.7, HT + 0.14, q],
          [HW + 0.74, HT + 0.42, q],
          [HW, HT + 0.27, q],
          [-HW, HT + 0.27, q],
          [-HW - 0.74, HT + 0.42, q],
        ],
        red,
      );
      poly(
        [
          [-HW - 0.74, HT + 0.42, q],
          [-HW, HT + 0.27, q],
          [HW, HT + 0.27, q],
          [HW + 0.74, HT + 0.42, q],
          [HW + 0.8, HT + 0.55, q],
          [HW, HT + 0.39, q],
          [-HW, HT + 0.39, q],
          [-HW - 0.8, HT + 0.55, q],
        ],
        blk,
      );
      if (n > 0.05 && g.i % 2 === 0)
        for (const s of [-1, 1]) {
          const a = pj(s * (HW - 0.46), HT - 0.92, q);
          if (!a) continue;
          const r = (0.17 * F) / a[2],
            was = c.globalAlpha;
          c.globalAlpha = n * (1 - f * 0.6);
          c.globalCompositeOperation = 'lighter';
          glow(a[0], a[1], r * 4.5, [0, '#ff6a2a88'], [0.4, '#c8201a33'], [1, '#0000']);
          c.globalCompositeOperation = 'source-over';
          c.drawImage(lantern(), a[0] - r, a[1] - r * 1.33, r * 2, r * 2.67);
          c.globalAlpha = was;
        }
    },
    font: () => `$px ${faces.brush}`,
    em: 0.25,
    ink: (n) => rgb(n > 0.5 ? [255, 214, 170] : [22, 12, 9]),
  },

  sea: {
    back(n, beat) {
      const h = cam.hor,
        v = vanish(),
        r = Math.min(W, H) * (0.25 + 0.015 * beat) * grown,
        w = Math.max(W * 1.25, 1000);
      sky(n);
      disc(v, h - r * 0.42, r, n);
      const hills = pic(n > 0.5 ? 'hills-night.webp' : 'hills-day.webp'),
        mist = pic(n > 0.5 ? 'mist-night.webp' : 'mist-day.webp');
      if (hills) c.drawImage(hills, W / 2 - w / 2 + (v - W / 2) * 0.4, h - w * 0.215, w, w * 0.26);
      if (mist)
        for (let i = 0; i < 4; i++) {
          const m = Math.min(W * 0.7, 520) * (0.6 + 0.5 * hash(i + 3)),
            x = (((hash(i + 9) * 1.4 + T * 0.004 * (1 + (i % 2))) % 1.5) - 0.3) * W;
          c.drawImage(mist, x, h * (0.16 + i * 0.17), m, m * 0.155);
        }
      c.fillStyle = rgb(blend([34, 68, 116], [20, 42, 76], n));
      c.fillRect(0, h, W, H - h);
    },
    row(z, k, n, beat) {
      const d = Math.abs(z - cam.z);
      if (d < 0.5 || d > 27) return;
      const far = blend([222, 214, 198], [48, 74, 108], n),
        xw = (d * (W / 2 + Math.abs(cam.off))) / F + 1.2,
        m = cam.off ? 46 : 30,
        f = sm((d - 3) / 24) * 0.75,
        up: [number, number, number][] = [],
        lift = 1 + beat * 1.6;
      for (let i = 0; i <= m; i++) {
        const x = cam.x + ((i / m) * 2 - 1) * xw;
        up.push([
          x,
          -0.12 +
            0.15 * lift * Math.abs(Math.sin(x * 1.3 + k * 1.7 + T * 0.45)) +
            0.06 * Math.sin(x * 0.55 - T * 0.7 + k),
          z,
        ]);
      }
      const base = (
        [
          [33, 66, 114],
          [42, 82, 132],
          [25, 52, 94],
        ] as RGB[]
      )[((k % 3) + 3) % 3];
      if (path([...up, [cam.x + xw, -2.2, z], [cam.x - xw, -2.2, z]])) {
        c.fillStyle = rgb(blend(blend(base, [base[0] * 0.55, base[1] * 0.6, base[2] * 0.66], n), far, f));
        c.fill();
      }
      const s = up.map((p) => pj(...p)),
        lw = (0.05 * F) / d;
      if (lw < 0.5 || s.some((a) => !a)) return;
      const trace = (dy: number) => {
        c.beginPath();
        s.forEach((a, i) => (i ? c.lineTo(a![0], a![1] + dy) : c.moveTo(a![0], a![1] + dy)));
        c.stroke();
      };
      c.lineJoin = 'round';
      c.strokeStyle = rgb(blend([250, 243, 224], far, f));
      c.lineWidth = lw;
      trace(0);
      if (d < 9) {
        c.lineWidth = lw * 0.34;
        trace(lw * 2.1);
        trace(lw * 3.5);
      }
    },
    gate(g, n) {
      const far = blend([238, 226, 198], [58, 84, 116], n);
      inked(
        g,
        -0.4,
        {
          post: blend([232, 74, 34], [176, 56, 38], n),
          beam: blend([232, 74, 34], [176, 56, 38], n),
          side: blend([172, 44, 20], [104, 32, 28], n),
          cap: [24, 30, 48],
        },
        blend([24, 20, 30], [8, 14, 28], n),
        far,
      );
    },
    font: () => `$px ${faces.brush}`,
    em: 0.25,
    ink: (n) => (n > 0.5 ? '#ffe2b0' : '#1d0f12'),
  },

  red: {
    back() {
      const h = cam.hor,
        v = vanish(),
        p = pic('red-paper.jpg'),
        coin = pic('coin.webp'),
        r = Math.min(W, H) * 0.21 * grown;
      c.fillStyle = '#c93a1b';
      c.fillRect(0, 0, W, H);
      if (p) cover(p);
      c.fillStyle = grad(0, h, 0, H, [0, '#8f1d0c00'], [1, '#6d120766']);
      c.fillRect(0, h, W, H - h);
      if (coin) c.drawImage(coin, v - r, h - r * 1.42, r * 2, (r * 2 * coin.height) / coin.width);
      c.strokeStyle = '#1a0a08';
      c.lineWidth = 2;
      for (const x of [-1.3, 1.3]) {
        const a = pj(x, 0, cam.z + (cs < 0 ? -40 : 40)),
          b = pj(x, 0, cam.z + (cs < 0 ? -1.2 : 1.2));
        if (a && b) {
          c.beginPath();
          c.moveTo(a[0], a[1]);
          c.lineTo(b[0], b[1]);
          c.stroke();
        }
      }
    },
    gate(g) {
      inked(
        g,
        0,
        { post: [168, 34, 18], beam: [168, 34, 18], side: [126, 20, 10], cap: [22, 10, 9] },
        [18, 8, 8],
        [206, 62, 30],
        0.036,
      );
    },
    font: () => `$px ${faces.typed}`,
    em: 0.2,
    ink: () => '#ffc93a',
  },

  blue: {
    back() {
      const h = cam.hor,
        v = vanish(),
        k = pic('paper-night.jpg');
      c.fillStyle = '#24487f';
      c.fillRect(0, 0, W, H);
      if (k) cover(k, 0.45);
      c.strokeStyle = '#f7eed62e';
      c.lineWidth = 1;
      c.beginPath();
      const s = Math.max(34, W / 34);
      for (let x = v % s; x < W; x += s) {
        c.moveTo(x, 0);
        c.lineTo(x, h);
      }
      for (let y = h % s; y < h; y += s) {
        c.moveTo(0, y);
        c.lineTo(W, y);
      }
      for (let i = -16; i <= 16; i++) {
        c.moveTo(v, h);
        c.lineTo(v + i * W * 0.16, H);
      }
      for (let d = 1; d < 26; d *= 1.32) {
        const y = h + (F * cam.y) / d;
        c.moveTo(0, y);
        c.lineTo(W, y);
      }
      c.stroke();
      const r = Math.min(W, H) * 0.2 * grown,
        y = h - r * 0.5;
      c.strokeStyle = '#f7eed6cc';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(v, y, r, 0, 7);
      c.stroke();
      c.lineWidth = 1;
      c.setLineDash([14, 4, 3, 4]);
      c.beginPath();
      c.moveTo(v - r * 1.5, y);
      c.lineTo(v + r * 1.5, y);
      c.moveTo(v, y - r * 1.5);
      c.lineTo(v, y + r * 1.5);
      c.stroke();
      c.setLineDash([]);
    },
    gate(g) {
      inked(
        g,
        0,
        { post: [40, 78, 134], beam: [40, 78, 134], side: [28, 58, 106], cap: [22, 46, 88] },
        [247, 238, 214],
        [44, 80, 132],
        0.026,
      );
    },
    font: () => `700 $px ${faces.body}`,
    em: 0.19,
    ink: () => '#f7eed6',
  },
};

/* ── writing and hanging things on them ───────────────────────── */

/** One line, painted down the back of a post. */
function down(x: number, z: number, text: string, font: string, col: string, em: number, len = 2.02, top = HT - 0.6) {
  const a = pj(x, top, z);
  if (!a || !text) return;
  const u = F / a[2];
  let px = em * u;
  if (px < 6 || a[0] < -px * 2 || a[0] > W + px * 2) return;
  c.save();
  c.translate(a[0], a[1]);
  c.rotate(Math.PI / 2);
  c.font = font.replace('$', String(px));
  const w = c.measureText(text).width,
    m = len * u;
  if (w > m) {
    px *= m / w;
    c.font = font.replace('$', String(px));
  }
  c.textBaseline = 'middle';
  c.textAlign = 'left';
  c.fillStyle = col;
  c.fillText(text, 0, 0);
  c.restore();
}

/** Breaks text into lines that fit, as large as it can. */
function wrap(text: string, w: number, h: number, font: (px: number) => string, max: number, lead: number) {
  let px = max,
    lines: string[] = [];
  for (; px > 5; px *= 0.94) {
    c.font = font(px);
    lines = [''];
    for (const word of text.split(' ')) {
      const t = `${lines[lines.length - 1]} ${word}`.trim();
      if (lines[lines.length - 1] && c.measureText(t).width > w) lines.push(word);
      else lines[lines.length - 1] = t;
    }
    if (lines.length * px * lead <= h && lines.every((l) => c.measureText(l).width <= w)) break;
  }
  return { px, lines };
}
const lettering = (
  text: string,
  x: number,
  y: number,
  w: number,
  h: number,
  font: (px: number) => string,
  col: string,
  max: number,
  lead: number,
) => {
  const { px, lines } = wrap(text, w, h, font, max, lead);
  c.fillStyle = col;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  lines.forEach((l, i) => c.fillText(l, x, y + (i - (lines.length - 1) / 2) * px * lead));
  c.textAlign = 'left';
};

/** A lacquered board with a gold edge, hung in the middle of a gate. */
export function board(text: string, z: number, al: number, half: number, tall: number, brush = false) {
  const a = pj(-half, HT - 0.6, z),
    b = pj(half, HT - 0.6 - tall, z);
  if (!a || !b || al <= 0) return;
  const x = Math.min(a[0], b[0]),
    w = Math.abs(b[0] - a[0]),
    h = b[1] - a[1],
    e = Math.max(1.5, h * 0.05);
  if (w < 8) return;
  c.globalAlpha = al;
  c.fillStyle = '#d9a72c';
  c.fillRect(x - e, a[1] - e, w + e * 2, h + e * 2);
  c.fillStyle = '#17100d';
  c.fillRect(x, a[1], w, h);
  if (brush) {
    c.strokeStyle = '#d9a72c88';
    c.lineWidth = Math.max(1, e * 0.4);
    c.strokeRect(x + e, a[1] + e, w - e * 2, h - e * 2);
  }
  lettering(
    text,
    x + w / 2,
    a[1] + h * 0.52,
    w * 0.86,
    h * 0.84,
    (px) => `${px}px ${brush ? faces.brush : faces.heavy}`,
    '#fff',
    h * (brush ? 0.46 : 0.78),
    1.12,
  );
  c.globalAlpha = 1;
}

/** A paper slip on a string, turning a little in the air. */
export function slip(text: string, z: number, al: number, i: number) {
  const sway = Math.sin(T * 0.9 + i * 2) * 0.05,
    a = pj(-0.62 + sway, HT - 0.72, z),
    b = pj(0.62 + sway, HT - 1.92, z),
    k = pj(0, HT - 0.4, z);
  if (!a || !b || !k || al <= 0) return;
  const x = Math.min(a[0], b[0]),
    w = Math.abs(b[0] - a[0]),
    h = b[1] - a[1];
  if (w < 8) return;
  c.globalAlpha = al;
  c.save();
  c.translate(x + w / 2, a[1]);
  c.rotate(sway * 0.6);
  c.strokeStyle = '#f3e8d0';
  c.lineWidth = Math.max(1, w * 0.008);
  c.beginPath();
  c.moveTo(-w * 0.3, 0);
  c.lineTo(0, k[1] - a[1]);
  c.lineTo(w * 0.3, 0);
  c.stroke();
  c.fillStyle = '#0003';
  c.fillRect(-w / 2 + w * 0.025, h * 0.03, w, h);
  c.fillStyle = '#fbf6e8';
  c.fillRect(-w / 2, 0, w, h);
  c.fillStyle = '#c2331c';
  c.fillRect(-w / 2, 0, w, h * 0.05);
  lettering(text, 0, h * 0.54, w * 0.84, h * 0.8, (px) => `${px}px ${faces.pen}`, '#20325e', h * 0.24, 0.92);
  c.restore();
  c.globalAlpha = 1;
}

/* ── the tunnel ───────────────────────────────────────────────── */

export type TunnelOptions = {
  /** 0 by day, 1 at night. */
  night?: number;
  beat?: number;
  /** Leave the background alone. */
  bare?: boolean;
  /** What far-off gates fade into, when it isn't the skin's own background. */
  haze?: RGB;
  /** 1 is the sun at the end of the path. More, and it grows. */
  sun?: number;
  /** Open water past the last gate, in gate-lengths. */
  open?: number;
  /** What is painted on the back of gate i. */
  say?: (i: number) => Writing;
  /** Called for each gate, far to near, to hang something from it. */
  hang?: (g: Gate) => void;
};

/** Draws gates i0 to i1 as seen from the camera, far to near. */
export function tunnel(name: SkinName, i0: number, i1: number, o: TunnelOptions = {}) {
  const k = SKIN[name],
    n = o.night || 0,
    beat = o.beat || 0,
    turning = Math.abs(sn) > 0.3,
    near = Math.floor(cam.z / GAP),
    dir = cs >= 0 ? 1 : -1;
  far = o.haze;
  grown = o.sun || 1;
  if (!o.bare) k.back(n, beat);
  const ids: number[] = [];
  for (let i = Math.max(i0 - (o.open || 0), near - 29); i <= Math.min(i1, near + 29); i++) ids.push(i);
  ids.sort((p, q) => Math.abs(q * GAP - cam.z) - Math.abs(p * GAP - cam.z));
  for (const i of ids) {
    const z = i * GAP;
    if (!turning && (z - cam.z) * dir <= -1.2) continue;
    const dist = Math.abs(z - cam.z),
      t = lim((dist - 1.5) / 22, 0, 1),
      front = cam.z < z,
      g: Gate = { i, z, dist, front, zf: front ? z : z + PD, fog: t * t * (3 - 2 * t) * 0.92 };
    if (i >= i0) k.gate(g, n);
    if (i >= i0 && !front && !turning && dist < 9 && o.say) {
      const w = o.say(i);
      if (w) for (const s of [-1, 1]) down(s * HW, g.zf, s < 0 ? w.line : w.title, k.font(), k.ink(n), k.em);
    }
    o.hang?.(g);
    if (k.row) {
      const zz = z - dir * 0.32;
      k.row(zz + dir * 0.1, i * 2, n, beat);
      k.row(zz - dir * GAP * 0.5, i * 2 + 1, n, beat);
    }
  }
}
