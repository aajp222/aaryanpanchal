/**
 * Sughad, near Ahmedabad. Two memories of the same crowd.
 *
 * The birthday, from Aaryan's own account: he is one, sitting way up on a red,
 * green and yellow bouncy house, facing the farmhouse. The slide goes down on
 * his left. Behind the house the field keeps going. There is farmland next
 * door, a wall around the property, and one short, stubborn little tree in the
 * middle of all that open land. Then hundreds of people.
 *
 * The haircut: his Babri. The crowd again, from the height of a chair.
 *
 * Distances are in metres. He faces +z.
 */
import { disc, fillHand, INK, once, print, put, rect } from './art';
import { flashes, Guest, people, person, seat } from './crowd';
import type { Scene } from './scene';
import {
  aim,
  c,
  cam,
  F,
  ghost,
  glow,
  grad,
  H,
  hash,
  lim,
  mix,
  path,
  P3,
  pj,
  poly,
  RGB,
  shade,
  slim,
  sm,
  T,
  W,
} from './stage';

const RED: RGB = [226, 52, 32],
  YEL: RGB = [250, 190, 36],
  GRN: RGB = [40, 150, 86];
const HOUSE_Z = 42;

/* ── the place ────────────────────────────────────────────────── */

const farmhouse = () =>
  once('slide/house', () =>
    print(
      1200,
      430,
      (k) => {
        fillHand(k, '#f1e3c4', rect(60, 120, 1080, 300), 1);
        fillHand(k, '#d8573a', rect(40, 96, 1120, 30), 2);
        for (let i = 0; i < 24; i++) {
          k.fillStyle = '#f1e3c4';
          k.fillRect(66 + i * 45.6, 58, 14, 40);
        }
        fillHand(k, '#f8edd3', rect(56, 44, 1088, 16), 3);
        for (let i = 0; i < 9; i++) {
          const x = 104 + i * 113,
            door = i === 4;
          k.fillStyle = door ? '#1f6f78' : '#2c4a63';
          k.beginPath();
          k.moveTo(x, 420);
          k.lineTo(x, 234);
          k.arc(x + 42, 234, 42, Math.PI, 0);
          k.lineTo(x + 84, 420);
          k.fill();
          k.strokeStyle = '#c99a4a';
          k.lineWidth = 7;
          k.stroke();
          if (door) {
            k.fillStyle = '#e9b43c';
            k.fillRect(x + 38, 210, 6, 210);
          }
        }
        // marigolds along the front
        for (let i = 0; i < 9; i++)
          for (let j = 0; j <= 14; j++) {
            const t = j / 14;
            k.fillStyle = j % 2 ? '#f7a51e' : '#e8641c';
            k.beginPath();
            k.arc(88 + i * 113 + t * 113, 142 + 34 * 4 * t * (1 - t), 8, 0, 7);
            k.fill();
          }
      },
      4,
      0.7,
    ),
  );

/** One short, stubborn little tree. */
const tree = () =>
  once('slide/tree', () =>
    print(
      420,
      400,
      (k) => {
        k.strokeStyle = '#6a4426';
        k.lineCap = 'round';
        k.lineJoin = 'round';
        k.lineWidth = 34;
        k.beginPath();
        k.moveTo(206, 392);
        k.quadraticCurveTo(184, 320, 214, 262);
        k.quadraticCurveTo(226, 226, 204, 196);
        k.stroke();
        k.lineWidth = 17;
        k.beginPath();
        k.moveTo(210, 286);
        k.quadraticCurveTo(272, 262, 292, 206);
        k.moveTo(204, 262);
        k.quadraticCurveTo(142, 246, 122, 196);
        k.stroke();
        const leaf = (x: number, y: number, r: number, col: string) => {
          k.fillStyle = col;
          k.beginPath();
          for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2,
              q = r * (0.9 + 0.17 * hash(i + x));
            k.lineTo(x + Math.cos(a) * q * 1.15, y + Math.sin(a) * q);
          }
          k.fill();
        };
        leaf(118, 170, 62, '#2f7d4a');
        leaf(300, 176, 66, '#2f7d4a');
        leaf(208, 120, 82, '#3f9458');
        leaf(262, 104, 48, '#58ab68');
        leaf(150, 122, 44, '#58ab68');
      },
      5,
      0.8,
    ),
  );

const farTrees = () =>
  once('slide/far', () =>
    print(
      1400,
      120,
      (k) => {
        for (let i = 0; i < 46; i++) {
          const x = 20 + i * 30 + hash(i) * 14,
            r = 20 + hash(i + 7) * 26;
          k.fillStyle = ['#6fa58a', '#84b594', '#5f9680'][i % 3];
          k.beginPath();
          k.ellipse(x, 104 - r * 0.6, r, r * 0.86, 0, 0, 7);
          k.fill();
        }
        k.fillStyle = '#6fa58a';
        k.fillRect(0, 100, 1400, 20);
      },
      2,
      0.6,
    ),
  );

/** Sky, field, farmland, wall and house, seen from wherever the camera is. */
function place(sun: [number, number, number, number]) {
  const h = cam.hor;
  c.fillStyle = grad(0, h - H * 0.9, 0, h, [0, '#4f9fc9'], [0.45, '#9fcfd6'], [0.82, '#f3e6bf'], [1, '#fbd99a']);
  c.fillRect(0, 0, W, H);
  if (sun[2] > 0) {
    glow(sun[0], sun[1], sun[2] * 3.2, [0, '#fff3c8cc'], [0.35, '#ffe9a655'], [1, '#ffe9a600']);
    disc(sun[0], sun[1], sun[2], sun[3]);
  }
  c.fillStyle = grad(0, h, 0, H, [0, '#ecd08a'], [0.1, '#dfb665'], [0.45, '#d3a14f'], [1, '#c08a40']);
  c.fillRect(0, h, W, H - h);
  // the field behind the house keeps going, and next door is farmland
  for (let i = 0; i < 7; i++) {
    const z = 58 * 1.34 ** i;
    poly(
      [
        [-400, 0, z],
        [400, 0, z],
        [400, 0, z * 1.15],
        [-400, 0, z * 1.15],
      ],
      i % 2 ? '#a9bd6e88' : '#d9c06f88',
    );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 9; i++) {
      const x = s * (17.5 + i * 3.4);
      poly(
        [
          [x, 0, 3],
          [x + s * 1.7, 0, 3],
          [x + s * 1.7, 0, 60],
          [x, 0, 60],
        ],
        i % 2 ? '#7fa552' : '#97b565',
      );
    }
  const a = pj(0, 0, 190);
  if (a) {
    const w = Math.max(W * 1.2, 900);
    put(farTrees(), W / 2 + (a[0] - W / 2), a[1] + 3, w);
  }
  wall();
  const b = pj(1.2, 0, HOUSE_Z);
  if (b) put(farmhouse(), b[0], b[1], (16.5 * F) / b[2]);
}
function wall() {
  const face = '#e6d2a6',
    top = '#c9573a',
    X = 15.5,
    Z = 47,
    y = 1.35;
  const run = (p: P3, q: P3) => {
    poly(
      [
        [p[0], 0, p[2]],
        [q[0], 0, q[2]],
        [q[0], y, q[2]],
        [p[0], y, p[2]],
      ],
      face,
    );
    poly(
      [
        [p[0], y, p[2]],
        [q[0], y, q[2]],
        [q[0], y + 0.16, q[2]],
        [p[0], y + 0.16, p[2]],
      ],
      top,
    );
    if (
      path([
        [p[0], 0, p[2]],
        [q[0], 0, q[2]],
        [q[0], y + 0.16, q[2]],
        [p[0], y + 0.16, p[2]],
      ])
    ) {
      c.strokeStyle = INK;
      c.lineWidth = 1;
      c.stroke();
    }
  };
  run([-X, 0, Z], [X, 0, Z]);
  run([-X, 0, 1], [-X, 0, Z]);
  run([X, 0, 1], [X, 0, Z]);
}

/* ── the bouncy house ─────────────────────────────────────────── */

const TOP = 4.75,
  SZ0 = 0.9,
  SZ1 = 11.4;
const slideX = () => (slim ? -1.12 : -2.05);
const slideY = (z: number) => {
  const k = lim((z - SZ0) / (SZ1 - SZ0), 0, 1);
  return mix(TOP, 0.16, k + 0.05 * Math.sin(k * Math.PI));
};
let bounce = 0,
  push = 0,
  cheer = 0;
let confetti: { x: number; y: number; z: number; vx: number; vy: number; r: number; col: string }[] = [];
const PAPER = ['#e23420', '#fabe24', '#289656', '#fff7e2', '#ff5aa5'];

/** Tapping the bouncy house does what you'd expect. */
export function hop() {
  push = 5.2;
  cheer = 2.6;
  for (let i = 0; i < 90; i++)
    confetti.push({
      x: (Math.random() - 0.5) * 8,
      y: 5.4 + Math.random() * 2.6,
      z: 3 + Math.random() * 10,
      vx: (Math.random() - 0.5) * 1.2,
      vy: Math.random() * 1.4,
      r: Math.random() * 6,
      col: PAPER[i % 5],
    });
}
const outline = (w: number) => {
  c.strokeStyle = INK;
  c.lineWidth = w;
  c.lineJoin = 'round';
  c.stroke();
};

function slide() {
  const n = 16,
    x0 = slideX(),
    hw = 0.82,
    S: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const z = mix(SZ0, SZ1, i / n);
    S.push([slideY(z) + 0.02 * Math.sin(T * 1.6 + i * 0.6) + bounce * 0.06, z]);
  }
  const strip = (a: number, b: number, la: number, lb: number): P3[] => [
    ...S.map((s): P3 => [x0 + a, s[0] + la, s[1]]),
    ...S.slice()
      .reverse()
      .map((s): P3 => [x0 + b, s[0] + lb, s[1]]),
  ];
  const lit = (col: RGB) => grad(0, cam.hor, 0, H, [0, shade(col, 0.86)], [0.5, shade(col, 1.06)], [1, shade(col, 1)]);
  for (const s of [-1, 1]) {
    const col = s < 0 ? GRN : RED,
      up = 0.44 + bounce * 0.05;
    // the outer wall, which only shows from outside it
    if (s * (cam.x - x0) > hw + 0.45)
      poly(
        [
          ...S.map((q): P3 => [x0 + s * (hw + 0.4), q[0] + up * 0.9, q[1]]),
          ...S.slice()
            .reverse()
            .map((q): P3 => [x0 + s * (hw + 0.4), 0, q[1]]),
        ],
        shade(col, 0.6),
      );
    poly(strip(s * hw, s * hw, 0, up), shade(col, 0.72));
    if (path(strip(s * hw, s * (hw + 0.4), up, up * 0.9))) {
      c.fillStyle = lit(col);
      c.fill();
      outline(1.6);
    }
    poly(strip(s * (hw + 0.1), s * (hw + 0.17), up + 0.02, up + 0.02), '#ffffff66');
  }
  [RED, YEL, GRN].forEach((col, k) => {
    const w = (hw * 2) / 3,
      a = -hw + k * w;
    poly(strip(a, a + w, 0, 0), lit(col));
    poly(strip(a + w * 0.16, a + w * 0.3, 0, 0), '#ffffff40');
    poly(strip(a + w * 0.95, a + w, 0, 0), '#00000026');
  });
  for (let i = 1; i < n; i++) {
    const p = pj(x0 - hw, S[i][0], S[i][1]),
      q = pj(x0 + hw, S[i][0], S[i][1]);
    if (!p || !q) continue;
    const d = lim((0.025 * F) / p[2], 0.6, 9),
      m = (p[0] + q[0]) / 2;
    c.strokeStyle = '#1d0f1230';
    c.lineWidth = d;
    c.beginPath();
    c.moveTo(p[0], p[1]);
    c.quadraticCurveTo(m, p[1] + d * 2.4, q[0], q[1]);
    c.stroke();
  }
}

function balloon(x: number, y: number, z: number, col: RGB, s = 1) {
  const a = pj(x + 0.12 * Math.sin(T * 0.8 + x * 3), y + 0.08 * Math.sin(T * 1.3 + z), z);
  if (!a) return;
  const r = (0.23 * s * F) / a[2];
  c.strokeStyle = '#1d0f1266';
  c.lineWidth = Math.max(0.6, r * 0.05);
  c.beginPath();
  c.moveTo(a[0], a[1] + r);
  c.quadraticCurveTo(a[0] + r * 0.5, a[1] + r * 3, a[0] + r * 0.1, a[1] + r * 5);
  c.stroke();
  c.fillStyle = shade(col, 1);
  c.beginPath();
  c.ellipse(a[0], a[1], r * 0.88, r, 0, 0, 7);
  c.fill();
  outline(Math.max(1, r * 0.07));
  c.fillStyle = '#ffffff88';
  c.beginPath();
  c.ellipse(a[0] - r * 0.32, a[1] - r * 0.36, r * 0.16, r * 0.26, 0.5, 0, 7);
  c.fill();
}

/** Strings of flags between the poles. */
function bunting(rows: [P3, P3, number][]) {
  for (const [a, b, sag] of rows) {
    const pts: ([number, number, number] | null)[] = [],
      n = 22;
    for (let i = 0; i <= n; i++) {
      const k = i / n;
      pts.push(pj(mix(a[0], b[0], k), mix(a[1], b[1], k) - sag * 4 * k * (1 - k), mix(a[2], b[2], k)));
    }
    for (let i = 0; i < n; i++) {
      const p = pts[i],
        q = pts[i + 1];
      if (!p || !q) continue;
      const s = (0.34 * F) / p[2];
      c.fillStyle = PAPER[i % 5];
      c.beginPath();
      c.moveTo(p[0], p[1]);
      c.lineTo(q[0], q[1]);
      c.lineTo((p[0] + q[0]) / 2 + Math.sin(T * 2 + i) * s * 0.12, (p[1] + q[1]) / 2 + s);
      c.closePath();
      c.fill();
      outline(Math.max(0.6, s * 0.045));
    }
  }
}

/** Two small legs at the bottom of what you can see, and the edge you are sitting on. */
function lap(k: number) {
  const s = Math.min(W, H * 0.62),
    x = W / 2,
    y = H + (1 - k) * s * 0.7 + bounce * 26,
    lip = y - s * 0.115;
  c.fillStyle = shade(YEL, 1);
  c.beginPath();
  c.moveTo(-20, H + 80);
  c.lineTo(-20, lip + s * 0.06);
  c.bezierCurveTo(W * 0.25, lip - s * 0.05, W * 0.75, lip - s * 0.05, W + 20, lip + s * 0.06);
  c.lineTo(W + 20, H + 80);
  c.closePath();
  c.fill();
  outline(3);
  c.strokeStyle = '#ffffff77';
  c.lineWidth = s * 0.018;
  c.beginPath();
  c.moveTo(-20, lip + s * 0.1);
  c.bezierCurveTo(W * 0.25, lip - s * 0.012, W * 0.75, lip - s * 0.012, W + 20, lip + s * 0.1);
  c.stroke();
  for (let i = -5; i <= 5; i++) {
    c.strokeStyle = '#1d0f1238';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x + i * s * 0.2, lip + Math.abs(i) * s * 0.004);
    c.quadraticCurveTo(x + i * s * 0.215, lip + s * 0.1, x + i * s * 0.23, H + 60);
    c.stroke();
  }
  for (const q of [-1, 1]) {
    const sw = Math.sin(T * 1.4 + q) * s * 0.008,
      ax = x + q * s * 0.105 + sw,
      ay = y - s * 0.2;
    c.lineCap = 'round';
    for (const [col, w] of [
      [INK, 0.147],
      ['#fbf5e6', 0.13],
    ] as const) {
      c.strokeStyle = col;
      c.lineWidth = s * w;
      c.beginPath();
      c.moveTo(x + q * s * 0.082, y + s * 0.14);
      c.lineTo(ax, ay + s * 0.06);
      c.stroke();
    }
    c.strokeStyle = '#d9a72c';
    c.lineWidth = s * 0.018;
    c.beginPath();
    c.moveTo(ax - s * 0.058, ay + s * 0.012);
    c.lineTo(ax + s * 0.058, ay + s * 0.012);
    c.stroke();
    c.fillStyle = '#d2261c';
    c.beginPath();
    c.ellipse(ax + q * s * 0.01, ay - s * 0.05, s * 0.064, s * 0.082, q * 0.14, 0, 7);
    c.fill();
    outline(Math.max(2, s * 0.007));
    c.fillStyle = '#fabe24';
    c.beginPath();
    c.ellipse(ax + q * s * 0.01, ay - s * 0.018, s * 0.05, s * 0.014, q * 0.14, 0, 7);
    c.fill();
    c.fillStyle = '#ffffff88';
    c.beginPath();
    c.ellipse(ax + q * s * 0.026, ay - s * 0.09, s * 0.013, s * 0.02, 0, 0, 7);
    c.fill();
  }
  c.lineCap = 'butt';
}

const TREE: [number, number] = [2.1, 18];
/** Hundreds of people, leaving the slide clear and a respectful circle round the tree. */
let crowd: Guest[] | null = null,
  crowdFor = false;
const guests = () => {
  if (!crowd || crowdFor !== slim) {
    crowdFor = slim;
    crowd = seat(620, (i, r) => {
      const z = 7.2 * 1.0031 ** (i * 0.92),
        w = Math.min(14, 3.4 + z * 0.62),
        x = (r() * 2 - 1) * w,
        Z = z + r() * 0.9;
      if (Math.abs(x - slideX()) < 1.65 && Z < SZ1 + 1.4) return null;
      if (Math.hypot(x - TREE[0], (Z - TREE[1]) * 0.62) < 2.5 || Z > HOUSE_Z - 5) return null;
      return [x, Z];
    });
  }
  return crowd;
};

function toss(dt: number) {
  confetti = confetti.filter((p) => p.y > -0.2);
  for (const p of confetti) {
    p.vy = Math.max(p.vy - 3.2 * dt, -1.5);
    p.x += (p.vx + 0.3 * Math.sin(T * 3 + p.r)) * dt;
    p.y += p.vy * dt;
    p.r += dt * 6;
    const a = pj(p.x, p.y, p.z);
    if (!a) continue;
    const s = (0.075 * F) / a[2],
      hh = Math.abs(Math.cos(p.r));
    c.fillStyle = p.col;
    c.fillRect(a[0] - s, a[1] - s * hh, s * 2, s * 2 * hh + 1);
  }
}

export const birthday: Scene = {
  sheets: ['slide/', 'crowd/'],
  disc: (v) => [
    W * mix(0.5, slim ? 0.8 : 0.78, sm(v / 0.8)),
    mix(H * 0.4, H * (slim ? 0.075 : 0.13), sm(v / 0.9)),
    Math.min(W, H) * mix(0.3, slim ? 0.1 : 0.085, sm(v / 0.9)),
    1,
  ],
  draw(v, len, sun, dt) {
    push += (-bounce * 60 - push * 5) * dt;
    bounce += push * dt * 0.35;
    cheer = Math.max(0, cheer - dt);
    const tilt = sm((v + 0.1) / 0.75),
      focus = sm((v - 0.95) / 0.6),
      away = sm((v - (len - 0.62)) / 0.75),
      top = H * (slim ? 0.3 : 0.29);
    // up on the edge, then down the slide on the left
    cam.yaw = 0;
    cam.x = slideX() * away;
    cam.z = mix(0.35, SZ1 - 0.6, away);
    cam.y = (away > 0 ? Math.max(0.7, slideY(cam.z) + 0.72) : TOP + 0.72) + bounce * 0.5 + 0.02 * Math.sin(T * 1.3);
    cam.hor = mix(mix(H * 1.25, top, tilt), H * 0.45, away);
    aim();
    place(sun);
    const all = guests(),
      tr = pj(TREE[0], 0, TREE[1]),
      look = lim((v - 0.9) / 0.9, 0, 1);
    const tall = (2.5 * F) / (tr ? tr[2] : 1);
    // the eye settles on the tree before the crowd comes into focus
    ghost(0.1 + 0.9 * focus, () =>
      people(
        all.filter((g) => g.z >= TREE[1]),
        T,
        { look, cheer },
      ),
    );
    if (tr) {
      c.fillStyle = '#7a4a1c44';
      c.beginPath();
      c.ellipse(tr[0] + tall * 0.12, tr[1], tall * 0.42, tall * 0.07, 0, 0, 7);
      c.fill();
      put(tree(), tr[0], tr[1] + 2, tall);
    }
    bunting([
      [[-9, 5.2, 27], [9, 5.2, 27], 1.2],
      [[-8, 5.4, 14], [8, 5.4, 14], 1.1],
    ]);
    ghost(0.06 + 0.94 * focus, () =>
      people(
        all.filter((g) => g.z < TREE[1]),
        T,
        { look, cheer, near: 1.1 },
      ),
    );
    if (focus > 0.9) flashes(all, T);
    for (let i = 0; i < 12; i++)
      balloon(
        (i % 2 ? 1 : -1) * (slim ? 2.4 : 5) * (0.6 + hash(i + 5)),
        3.6 + hash(i + 9) * 2.4,
        9 + hash(i + 2) * 11,
        [RED, YEL, GRN][i % 3],
        1.1,
      );
    slide();
    const one = pj(slim ? 1.5 : 4.6, 4.7 + 0.1 * Math.sin(T * 0.7), 12);
    if (one) {
      const s = (1.5 * F) / one[2];
      c.save();
      c.translate(one[0], one[1]);
      c.rotate(0.06 * Math.sin(T * 0.6));
      put(numberOne(), 0, s * 0.62, s * 0.8);
      c.restore();
    }
    toss(dt);
    lap(tilt * (1 - sm((v - (len - 0.3)) / 0.35)));
    // out of the door, into the light
    const white = 1 - sm((v + 0.05) / 0.5);
    if (white > 0) {
      c.globalAlpha = white;
      c.fillStyle = '#fff6dc';
      c.fillRect(0, 0, W, H);
      c.globalAlpha = 1;
    }
  },
};
const numberOne = () =>
  once('slide/one', () =>
    print(
      260,
      360,
      (k) => {
        k.fillStyle = '#f2b62c';
        k.beginPath();
        k.moveTo(62, 92);
        k.lineTo(146, 34);
        k.lineTo(186, 34);
        k.lineTo(186, 268);
        k.lineTo(226, 268);
        k.lineTo(226, 326);
        k.lineTo(58, 326);
        k.lineTo(58, 268);
        k.lineTo(112, 268);
        k.lineTo(112, 122);
        k.lineTo(76, 144);
        k.closePath();
        k.lineJoin = 'round';
        k.lineWidth = 26;
        k.strokeStyle = '#f2b62c';
        k.stroke();
        k.fill();
        k.strokeStyle = '#fff3c0';
        k.lineWidth = 9;
        k.lineCap = 'round';
        k.beginPath();
        k.moveTo(152, 58);
        k.lineTo(152, 214);
        k.stroke();
      },
      6,
      0.8,
    ),
  );

/* ── the haircut ──────────────────────────────────────────────── */

const blade = (side: number) =>
  once(`hair/blade${side}`, () =>
    print(
      220,
      720,
      (k) => {
        k.save();
        if (side) {
          k.translate(220, 0);
          k.scale(-1, 1);
        }
        k.fillStyle = '#c9d3da';
        k.beginPath();
        k.moveTo(112, 372);
        k.lineTo(84, 330);
        k.quadraticCurveTo(88, 160, 116, 14);
        k.quadraticCurveTo(128, 180, 130, 340);
        k.closePath();
        k.fill();
        k.fillStyle = '#eef3f5';
        k.beginPath();
        k.moveTo(118, 330);
        k.quadraticCurveTo(114, 170, 117, 40);
        k.quadraticCurveTo(127, 180, 129, 332);
        k.fill();
        k.strokeStyle = '#d9a72c';
        k.lineWidth = 24;
        k.lineCap = 'round';
        k.beginPath();
        k.moveTo(112, 366);
        k.quadraticCurveTo(122, 450, 92, 520);
        k.stroke();
        k.lineWidth = 26;
        k.beginPath();
        k.ellipse(82, 610, 50, 74, 0.12, 0, 7);
        k.stroke();
        k.restore();
      },
      5,
      0.6,
    ),
  );
/** His fringe, along the top of what he can see. */
const fringe = (cut: boolean) =>
  once(`hair/fringe${cut ? 1 : 0}`, () =>
    print(
      1100,
      190,
      (k) => {
        for (let i = 0; i < 40; i++) {
          const x = 14 + i * 27,
            mid = Math.abs(i - 23) < 7,
            l = (cut && mid ? 46 : 96) + hash(i) * 56;
          k.fillStyle = i % 3 ? '#1c1216' : '#2c1c20';
          k.beginPath();
          k.moveTo(x - 24, -4);
          k.quadraticCurveTo(x - 20, l * 0.6, x + (hash(i + 4) - 0.5) * 34, l);
          k.quadraticCurveTo(x + 22, l * 0.55, x + 26, -4);
          k.fill();
        }
      },
      3,
      0.2,
    ),
  );
const lock = () =>
  once('hair/lock', () =>
    print(
      110,
      170,
      (k) => {
        k.fillStyle = '#1c1216';
        k.beginPath();
        k.moveTo(30, 14);
        k.quadraticCurveTo(100, 40, 72, 156);
        k.quadraticCurveTo(40, 110, 34, 96);
        k.quadraticCurveTo(12, 60, 30, 14);
        k.fill();
        k.strokeStyle = '#4a343a';
        k.lineWidth = 4;
        k.beginPath();
        k.moveTo(46, 34);
        k.quadraticCurveTo(76, 66, 66, 126);
        k.stroke();
      },
      3,
      0,
    ),
  );

const circle = seat(150, (i, r) => {
  const z = 3.9 + (i / 150) ** 1.35 * 13,
    w = 1.4 + z * 0.62,
    x = (r() * 2 - 1) * w;
  return [x, z + r() * 0.5];
}).filter((p, i, a) => a.every((q, j) => j >= i || Math.hypot(q.x - p.x, (q.z - p.z) * 0.8) > 0.46));
let snipped = false;

export const haircut: Scene = {
  sheets: ['hair/', 'slide/', 'crowd/'],
  disc: (v) => {
    const m = sm((v - 1.74) / 0.42),
      s = Math.min(W, H * 0.62);
    return [
      mix(W * (slim ? 0.2 : 0.3), W / 2, m),
      mix(H * 0.24, H * 0.52 - s * 0.17, m),
      mix(s * 0.12, s * 0.27, m),
      1,
    ];
  },
  draw(v, _len, sun, dt) {
    cheer = Math.max(0, cheer - dt);
    const s = Math.min(W, H * 0.62),
      snip = sm((v - 0.72) / 0.2),
      alone = sm((v - 1.74) / 0.42);
    if (v > 0.93 && !snipped) {
      snipped = true;
      cheer = 1.6;
    } else if (v < 0.7) snipped = false;
    cam.x = 0.05 * Math.sin(T * 0.4);
    cam.y = 1.12;
    cam.z = v * 0.22;
    cam.yaw = 0;
    cam.hor = H * 0.5;
    aim();
    place(sun);
    bunting([[[-7, 4.3, 12], [7, 4.3, 12], 0.9]]);
    ghost(1 - alone, () => people(circle, T, { look: 1, cheer }));
    // another family: she steps out of the crowd first, and then they fade
    const here = sm((v - 1.52) / 0.24);
    if (here > 0) {
      disc(sun[0], sun[1], sun[2], sun[3], alone);
      const a = pj(0, 0, 3.6 - 0.4 * alone),
        im = person(0, 1);
      if (a) {
        const h = (1.72 * F) / a[2];
        c.fillStyle = '#7a4a1c44';
        c.beginPath();
        c.ellipse(a[0], a[1], h * 0.16, h * 0.03, 0, 0, 7);
        c.fill();
        put(im, a[0], a[1] + h * 0.03, (h * im.width) / im.height, here);
      }
    }
    // the cloth round his shoulders
    c.fillStyle = '#f7efdc';
    c.beginPath();
    c.moveTo(-10, H + 20);
    c.lineTo(-10, H - s * 0.06);
    c.bezierCurveTo(W / 2 - s * 0.5, H - s * 0.13, W / 2 - s * 0.24, H - s * 0.17, W / 2, H - s * 0.17);
    c.bezierCurveTo(W / 2 + s * 0.24, H - s * 0.17, W / 2 + s * 0.5, H - s * 0.13, W + 10, H - s * 0.06);
    c.lineTo(W + 10, H + 20);
    c.closePath();
    c.fill();
    outline(3);
    c.strokeStyle = '#1d0f1222';
    c.lineWidth = 2;
    for (let i = -4; i <= 4; i++) {
      c.beginPath();
      c.moveTo(W / 2 + i * s * 0.07, H - s * 0.16 + Math.abs(i) * s * 0.008);
      c.quadraticCurveTo(W / 2 + i * s * 0.12, H - s * 0.06, W / 2 + i * s * 0.16, H + 10);
      c.stroke();
    }
    // hair, scissors, snip
    const fw = Math.max(W * 1.06, 560),
      fh = (fw * 190) / 1100,
      hx = W / 2 + fw * 0.08;
    c.globalAlpha = (1 - snip) * (1 - alone);
    c.drawImage(fringe(false), (W - fw) / 2, -fh * 0.16, fw, fh);
    c.globalAlpha = snip * (1 - alone);
    c.drawImage(fringe(true), (W - fw) / 2, -fh * 0.16, fw, fh);
    c.globalAlpha = 1;
    const fall = lim((v - 0.92) / 0.5, 0, 1);
    if (fall > 0 && fall < 1)
      put(
        lock(),
        hx - s * 0.1 + Math.sin(fall * 9) * s * 0.05,
        fh * 0.8 + fall * fall * H * 0.95,
        s * 0.13,
        1 - sm((fall - 0.8) / 0.2),
        fall * 2.6,
      );
    const inn = sm((v + 0.05) / 0.4) * (1 - sm((v - 1.15) / 0.35));
    if (inn > 0) {
      const q = 0.36 * (1 - snip) + 0.025,
        bw = s * 0.26,
        bh = (bw * 720) / 220;
      c.save();
      c.translate(hx + s * 0.16 + (1 - inn) * s * 0.9, fh * 0.62 + s * 0.24 + (1 - inn) * s * 0.3);
      c.rotate(-0.62);
      for (const k of [0, 1]) {
        c.save();
        c.rotate(k ? -q : q);
        c.drawImage(blade(k), -bw / 2, -bh * 0.49, bw, bh);
        c.restore();
      }
      c.fillStyle = INK;
      c.beginPath();
      c.arc(0, 0, s * 0.016, 0, 7);
      c.fill();
      c.restore();
    }
  },
};
