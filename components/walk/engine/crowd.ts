/**
 * The people at Sughad. Paper puppets, printed once and then moved about:
 * turned away, looking at you, or cheering. The same crowd comes to the
 * birthday and to the haircut.
 */
import { c, Ctx, F, glow, hash, lim, pj, W } from './stage';
import { once, print } from './art';

const CW = 200,
  CH = 384;
/** Different people in the sheet. */
export const N = 16;
const CLOTH = [
  '#d4145a',
  '#ff9d1c',
  '#0f8f6e',
  '#7a2bb0',
  '#1c62c9',
  '#e8402a',
  '#f3efe4',
  '#12a5b8',
  '#f7c51e',
  '#b5123c',
  '#2c8f3a',
  '#f06aa8',
  '#fff4dc',
  '#3a47b5',
  '#ff6b2c',
  '#8c1d5b',
];
const DRAPE = [
  '#ffc531',
  '#c2186b',
  '#ffd86b',
  '#ff7ab0',
  '#ffb020',
  '#ffe07a',
  '#c9a24a',
  '#ff5a7d',
  '#d81f5c',
  '#ffcf40',
  '#ffe9a0',
  '#7b1fa2',
  '#b8863b',
  '#ffd166',
  '#1f9d74',
  '#ffb703',
];
const SKIN = ['#8a5433', '#a5693f', '#7a4629', '#b67a4c', '#935b37'];

/** Person i in state s: 0 turned away, 1 looking at you, 2 arms up. */
function puppet(k: Ctx, i: number, s: number, x: number) {
  const kid = i % 8 === 7,
    sari = i % 2 === 0 && !kid,
    col = CLOTH[i],
    dr = DRAPE[i],
    sk = SKIN[i % 5];
  const m = x + CW / 2,
    b = CH - 14,
    h = kid ? 0.62 : 1,
    Y = (v: number) => b - v * h,
    up = s === 2;
  k.lineCap = k.lineJoin = 'round';
  if (sari) {
    k.fillStyle = col;
    k.beginPath();
    k.moveTo(m - 30, Y(178));
    k.bezierCurveTo(m - 40, Y(110), m - 52, Y(40), m - 56, Y(0));
    k.lineTo(m + 56, Y(0));
    k.bezierCurveTo(m + 52, Y(40), m + 40, Y(110), m + 30, Y(178));
    k.fill();
    k.fillStyle = dr;
    k.fillRect(m - 55, Y(16), 110, 16 * h);
  } else {
    k.fillStyle = i % 3 ? '#efe7d6' : '#3a3550';
    for (const q of [-1, 1]) {
      k.beginPath();
      k.roundRect(m + q * 17 - 14, Y(120), 28, 118 * h, 8);
      k.fill();
    }
    k.fillStyle = '#2b1a12';
    for (const q of [-1, 1]) {
      k.beginPath();
      k.ellipse(m + q * 18, Y(4), 18, 8, 0, 0, 7);
      k.fill();
    }
    k.fillStyle = col;
    k.beginPath();
    k.moveTo(m - 36, Y(240));
    k.lineTo(m - 42, Y(78));
    k.lineTo(m + 42, Y(78));
    k.lineTo(m + 36, Y(240));
    k.fill();
    k.fillStyle = dr;
    k.fillRect(m - 3, Y(236), 6, 60 * h);
  }
  const arm = (q: number, a: [number, number][]) => {
    k.strokeStyle = sari ? dr : col;
    k.lineWidth = 21 * Math.max(0.8, h);
    k.beginPath();
    k.moveTo(m + q * 33, Y(236));
    k.quadraticCurveTo(...a[0], ...a[1]);
    k.stroke();
    k.fillStyle = sk;
    k.beginPath();
    k.arc(a[1][0], a[1][1], 10.5, 0, 7);
    k.fill();
  };
  if (up) {
    arm(-1, [
      [m - 74, Y(250)],
      [m - 66 + (i % 3) * 5, Y(338)],
    ]);
    arm(1, [
      [m + 74, Y(254)],
      [m + 62 - (i % 4) * 4, Y(346)],
    ]);
  } else {
    arm(-1, [
      [m - 56, Y(190)],
      [m - 47, Y(134)],
    ]);
    if (i % 5 === 1 && s === 1)
      arm(1, [
        [m + 62, Y(214)],
        [m + 34, Y(262)],
      ]);
    else
      arm(1, [
        [m + 56, Y(190)],
        [m + 47, Y(134)],
      ]);
  }
  k.fillStyle = col;
  k.beginPath();
  k.moveTo(m - 37, Y(240));
  k.quadraticCurveTo(m, Y(262), m + 37, Y(240));
  k.lineTo(m + 31, Y(172));
  k.lineTo(m - 31, Y(172));
  k.fill();
  if (sari) {
    k.fillStyle = dr;
    k.beginPath();
    k.moveTo(m - 37, Y(243));
    k.lineTo(m - 10, Y(250));
    k.lineTo(m + 36, Y(166));
    k.lineTo(m + 34, Y(132));
    k.lineTo(m + 6, Y(150));
    k.fill();
  }
  k.fillStyle = sk;
  k.fillRect(m - 9, Y(268), 18, 22);
  const hy = Y(292),
    r = kid ? 27 : 28;
  k.beginPath();
  k.ellipse(m, hy, r * 0.92, r, 0, 0, 7);
  k.fill();
  k.fillStyle = i % 7 === 3 ? '#8d8a88' : '#1a1012';
  if (s === 0) {
    k.beginPath();
    k.ellipse(m, hy - 2, r, r * 1.04, 0, 0, 7);
    k.fill();
    if (sari) {
      k.beginPath();
      k.arc(m, hy + 24, 15, 0, 7);
      k.fill();
      k.fillStyle = '#fff';
      for (let a = 0; a < 7; a++) {
        k.beginPath();
        k.arc(m - 15 + a * 5, hy + 12 + Math.sin(a) * 2, 3.4, 0, 7);
        k.fill();
      }
    }
    return;
  }
  k.beginPath();
  k.ellipse(m, hy - 8, r, r * 0.86, 0, Math.PI * 0.98, Math.PI * 2.02);
  k.quadraticCurveTo(m + r * 0.4, hy - 14, m, hy - 13);
  k.quadraticCurveTo(m - r * 0.5, hy - 14, m - r, hy - 8);
  k.fill();
  if (sari)
    for (const q of [-1, 1]) {
      k.beginPath();
      k.ellipse(m + q * 24, hy + 6, 7, 18, 0, 0, 7);
      k.fill();
    }
  k.fillStyle = '#160c0a';
  for (const q of [-1, 1]) {
    k.beginPath();
    k.arc(m + q * 9.5, hy + 1, 3.2, 0, 7);
    k.fill();
  }
  k.strokeStyle = '#4a1712';
  k.lineWidth = 3;
  k.beginPath();
  k.arc(m, hy + 6, up ? 9 : 8, 0.2, Math.PI - 0.2);
  if (up) {
    k.fillStyle = '#fff';
    k.closePath();
    k.fill();
  }
  k.stroke();
  if (sari) {
    k.fillStyle = '#d11';
    k.beginPath();
    k.arc(m, hy - 9, 2.6, 0, 7);
    k.fill();
  }
}

/** Everyone, small: rows are people, columns are states. */
const everyone = () =>
  once('crowd/all', () =>
    print(
      CW * 3,
      CH * N,
      (k) => {
        for (let i = 0; i < N; i++)
          for (let s = 0; s < 3; s++) {
            k.save();
            k.translate(0, i * CH);
            puppet(k, i, s, s * CW);
            k.restore();
          }
      },
      3,
      0.5,
    ),
  );
/** One person, large enough to stand right in front of you. */
export const person = (i: number, s: number) =>
  once(`crowd/${i}.${s}`, () =>
    print(
      CW * 2.4,
      CH * 2.4,
      (k) => {
        k.scale(2.4, 2.4);
        puppet(k, i, s, 0);
      },
      5,
      0.6,
    ),
  );

export type Guest = {
  x: number;
  z: number;
  i: number;
  /** height in metres */ h: number;
  /** own rhythm */ p: number;
  /** own mind */ w: number;
};

/** Draws the guests far to near. `look` is how many have turned round, `cheer` counts down after a tap. */
export function people(guests: Guest[], t: number, o: { look: number; cheer: number; near?: number }) {
  const sheet = everyone(),
    list: [number, Guest, [number, number, number]][] = [];
  for (const p of guests) {
    const a = pj(p.x, 0, p.z);
    if (!a || a[2] < (o.near ?? 0.75)) continue;
    const w = (p.h * 1.12 * F * CW) / CH / a[2];
    if (a[0] > -w && a[0] < W + w) list.push([a[2], p, a]);
  }
  list.sort((a, b) => b[0] - a[0]);
  for (const [Z, p, a] of list) {
    const turned = lim(o.look * 3.4 - p.z * 0.05 - p.w * 0.5, 0, 1),
      s = turned > 0.5 ? (o.cheer > 0.15 && p.w > 0.22 ? 2 : p.w > 0.9 ? 2 : 1) : 0;
    const hop =
      o.cheer > 0 ? Math.max(0, Math.sin(t * 9 + p.p)) * 0.17 * Math.min(1, o.cheer) : 0.012 * Math.sin(t * 1.6 + p.p);
    const h = (p.h * 1.12 * F) / Z,
      w = (h * CW) / CH,
      ww = w * Math.max(0.06, Math.abs(Math.cos(turned * Math.PI))),
      y = a[1] - (hop * F) / Z;
    c.fillStyle = '#2a171233';
    c.beginPath();
    c.ellipse(a[0], a[1], w * 0.36, w * 0.08, 0, 0, 7);
    c.fill();
    if (h > 330) c.drawImage(person(p.i, s), a[0] - ww / 2, y - h * 0.97, ww, h);
    else c.drawImage(sheet, s * CW, p.i * CH, CW, CH, a[0] - ww / 2, y - h * 0.97, ww, h);
  }
}

/** A camera going off somewhere in the crowd. */
export function flashes(guests: Guest[], t: number) {
  c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const beat = t * 1.3 + i * 0.37,
      f = beat % 1,
      p = guests[(Math.floor(beat) * 97 + i * 131) % guests.length],
      a = pj(p.x, 1.5, p.z);
    if (a && f < 0.14)
      glow(a[0], a[1], ((1 - f / 0.14) * 0.7 * F) / a[2] + 6, [0, '#ffffff'], [0.2, '#fff6d8aa'], [1, '#fff0']);
  }
  c.globalCompositeOperation = 'source-over';
}

export const seat = (n: number, at: (i: number, r: () => number) => [number, number] | null): Guest[] => {
  let s = 3;
  const r = () => hash(s++),
    out: Guest[] = [];
  for (let i = 0; i < n; i++) {
    const q = at(i, r);
    if (q) out.push({ x: q[0], z: q[1], i: (r() * N) | 0, h: 1.62 + r() * 0.26, p: r() * 7, w: r() });
  }
  return out;
};
