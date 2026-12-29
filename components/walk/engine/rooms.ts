/**
 * The memories that have no photograph: a hallway, a hall, a room at night, a
 * page, the Campus Center, a lecture seat, and a pair of shoes.
 *
 * They are diagrams of a feeling more than records of a place. The doors in the
 * hallway carry no numbers on purpose, and the phone can never be read.
 */
import { disc, fillHand, hand, INK, once, pic, print, put, rect, sky } from './art';
import type { Scene } from './scene';
import {
  aim,
  c,
  cam,
  Ctx,
  F,
  faces,
  ghost,
  glow,
  grad,
  H,
  hash,
  lim,
  mix,
  P3,
  path,
  pj,
  poly,
  slim,
  sm,
  T,
  W,
} from './stage';

const stroke = (w: number, col = INK) => {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.lineJoin = 'round';
  c.stroke();
};
/** A flat panel in the world with an ink line round it. */
const panel = (pts: P3[], col: string | CanvasGradient, w = 1.5) => {
  if (path(pts)) {
    c.fillStyle = col;
    c.fill();
    stroke(w);
  }
};
/** The measure these flat scenes are laid out in: the same on a phone and a wide screen. */
const unit = () => Math.min(W, H * 0.62);

/* ── 01 the first door ────────────────────────────────────────── */

const END = 15;
/** Where you stop in front of the first door, in screens from the start of the hallway. */
export const DOORSTEP = 1.66;
export const door: Scene = {
  disc: (v, len) => [W / 2, H * 0.4, Math.min(W, H) * mix(0.06, 0.3, sm((v - DOORSTEP) / (len - DOORSTEP))), 1],
  draw(v, len, sun) {
    const X = 1.22,
      Y = 2.55,
      open = sm((v - DOORSTEP - 0.04) / 0.72),
      z =
        v < DOORSTEP
          ? mix(0, 12.3, sm((v + 0.25) / (DOORSTEP + 0.25)))
          : mix(12.3, 14.3, sm((v - DOORSTEP) / (len - DOORSTEP)));
    cam.x = 0.04 * Math.sin(v * 3);
    cam.y = 0.66;
    cam.z = z;
    cam.yaw = 0;
    cam.hor = H * 0.56;
    aim();
    c.fillStyle = '#17233f';
    c.fillRect(0, 0, W, H);
    poly(
      [
        [-X, 0, 0],
        [X, 0, 0],
        [X, 0, END],
        [-X, 0, END],
      ],
      '#1b2845',
    );
    poly(
      [
        [-0.62, 0.004, 0],
        [0.62, 0.004, 0],
        [0.62, 0.004, END],
        [-0.62, 0.004, END],
      ],
      '#74291f',
    );
    poly(
      [
        [-X, Y, 0],
        [X, Y, 0],
        [X, Y, END],
        [-X, Y, END],
      ],
      '#22335a',
    );
    const lit = (a: string, b: string) => {
      const p = pj(-X, 1, END),
        q = pj(X, 1, END);
      return p && q ? ([p[0], q[0], a, b] as const) : null;
    };
    const l = lit('#46639a', '#2a3f6b');
    for (const s of [-1, 1]) {
      const g = l
        ? s < 0
          ? grad(l[0], 0, 0, 0, [0, l[2]], [1, l[3]])
          : grad(l[1], 0, W, 0, [0, l[2]], [1, l[3]])
        : '#2a3f6b';
      poly(
        [
          [s * X, 0, 0],
          [s * X, Y, 0],
          [s * X, Y, END],
          [s * X, 0, END],
        ],
        g,
      );
      poly(
        [
          [s * X, 0, 0],
          [s * X, 0.12, 0],
          [s * X, 0.12, END],
          [s * X, 0, END],
        ],
        '#121b33',
      );
      poly(
        [
          [s * X, 1.02, 0],
          [s * X, 1.1, 0],
          [s * X, 1.1, END],
          [s * X, 1.02, END],
        ],
        '#6f88b8',
      );
    }
    // the neighbours' doors, far to near
    for (let i = 4; i >= 0; i--)
      for (const s of [-1, 1]) {
        const a = 1.7 + i * 2.9 + (s > 0 ? 0.9 : 0),
          b = a + 1,
          x = s * (X - 0.012);
        if (b < z + 0.2) continue;
        panel(
          [
            [x, 0, a - 0.1],
            [x, 2.16, a - 0.1],
            [x, 2.16, b + 0.1],
            [x, 0, b + 0.1],
          ],
          '#8ea1c6',
        );
        panel(
          [
            [x * 0.995, 0, a],
            [x * 0.995, 2.06, a],
            [x * 0.995, 2.06, b],
            [x * 0.995, 0, b],
          ],
          '#7d3527',
        );
        for (const y of [0.24, 1.16])
          panel(
            [
              [x * 0.99, y, a + 0.16],
              [x * 0.99, y + 0.72, a + 0.16],
              [x * 0.99, y + 0.72, b - 0.16],
              [x * 0.99, y, b - 0.16],
            ],
            '#6b2b20',
            1,
          );
        const k = pj(x * 0.985, 0.98, s < 0 ? a + 0.12 : a + 0.12);
        if (k) {
          c.fillStyle = '#e4b23c';
          c.beginPath();
          c.arc(k[0], k[1], (0.042 * F) / k[2], 0, 7);
          c.fill();
          stroke(1);
        }
      }
    for (let i = 5; i >= 0; i--) {
      const q = 1.4 + i * 2.6,
        p = pj(0, Y - 0.02, q);
      if (p && q > z + 0.3) {
        const r = (0.24 * F) / p[2];
        c.globalAlpha = lim((p[1] / H - 0.2) / 0.1, 0.12, 1);
        c.fillStyle = '#ffe9b4';
        c.beginPath();
        c.ellipse(p[0], p[1], r, r * 0.3, 0, 0, 7);
        c.fill();
        c.globalCompositeOperation = 'lighter';
        glow(p[0], p[1], r * 4, [0, '#ffd98a55'], [1, '#ffd98a00']);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
    }
    // the way out
    poly(
      [
        [-X, 0, END],
        [X, 0, END],
        [X, Y, END],
        [-X, Y, END],
      ],
      '#4a679e',
    );
    const w = 0.62,
      h = 2.12;
    panel(
      [
        [-w - 0.1, 0, END],
        [w + 0.1, 0, END],
        [w + 0.1, h + 0.1, END],
        [-w - 0.1, h + 0.1, END],
      ],
      '#a9bbdc',
    );
    if (
      path([
        [-w, 0, END],
        [w, 0, END],
        [w, h, END],
        [-w, h, END],
      ])
    ) {
      c.save();
      c.clip();
      const p = pj(0, 1.1, END)!,
        r = (1.6 * F) / p[2];
      sky(0);
      glow(p[0], p[1], r * 2.2, [0, '#fff6d8'], [0.6, '#ffe7a8cc'], [1, '#ffe7a800']);
      disc(p[0], p[1] - r * 0.12, Math.min(r * 0.42, sun[2] * 1.4), 1);
      // the colours waiting on the other side
      ['#e23420', '#fabe24', '#289656', '#fff7e2', '#e23420', '#fabe24', '#289656'].forEach((col, i) => {
        const u = pj(-0.62 + i * 0.2, 1.96 - 0.12 * Math.sin((i / 6) * Math.PI), END)!,
          q = (0.2 * F) / u[2];
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(u[0] - q / 2, u[1]);
        c.lineTo(u[0] + q / 2, u[1]);
        c.lineTo(u[0], u[1] + q);
        c.fill();
        stroke(1);
      });
      c.restore();
      if (open > 0)
        poly(
          [
            [-w, 0.01, END],
            [w, 0.01, END],
            [mix(w, 1.2, open), 0.01, END - 9 * open],
            [-mix(w, 1.2, open), 0.01, END - 9 * open],
          ],
          `rgba(255,236,178,${0.5 * open})`,
        );
    }
    const a = open * 1.75,
      dx = Math.cos(a) * w * 2,
      dz = Math.sin(a) * w * 2;
    panel(
      [
        [-w, 0, END - 0.01],
        [-w + dx, 0, END - 0.01 + dz],
        [-w + dx, h, END - 0.01 + dz],
        [-w, h, END - 0.01],
      ],
      open > 0.02 ? '#8d2616' : '#c9401f',
      2,
    );
    if (open < 0.5) {
      const k = pj(-w + dx * 0.88, 1, END + dz * 0.88 - 0.02);
      if (k) {
        c.fillStyle = '#f2b62c';
        c.beginPath();
        c.arc(k[0], k[1], (0.05 * F) / k[2], 0, 7);
        c.fill();
        stroke(1);
      }
    }
    const p = pj(0, 1, END);
    if (p) {
      c.globalCompositeOperation = 'lighter';
      glow(
        p[0],
        p[1],
        ((1.2 + 5 * open) * F) / p[2],
        [0, `rgba(255,232,170,${0.16 + 0.62 * open})`],
        [1, 'rgba(255,220,140,0)'],
      );
      c.globalCompositeOperation = 'source-over';
    }
    const white = sm((v - (len - 0.55)) / 0.55);
    if (white > 0) {
      c.globalAlpha = white;
      c.fillStyle = '#fff6dc';
      c.fillRect(0, 0, W, H);
      c.globalAlpha = 1;
    }
  },
};

/* ── 03 the speech ────────────────────────────────────────────── */

const pupil = (i: number) =>
  once(`speech/p${i}`, () =>
    print(
      170,
      210,
      (k) => {
        const col = ['#7b5a8c', '#5d6c9c', '#8c5a6e', '#566f86', '#6e5f96', '#87677a'][i],
          skin = ['#c99a78', '#8a5a3e', '#e0b592', '#a87350', '#6f4630', '#d2a37f'][i],
          hair = ['#2a1b20', '#1a1216', '#6a4326', '#3a2420', '#17100f', '#8b5a2c'][i];
        k.fillStyle = col;
        k.beginPath();
        k.moveTo(12, 210);
        k.quadraticCurveTo(14, 138, 60, 126);
        k.lineTo(110, 126);
        k.quadraticCurveTo(156, 138, 158, 210);
        k.fill();
        k.fillStyle = skin;
        k.fillRect(72, 100, 26, 36);
        if (i % 2) {
          k.fillStyle = hair;
          k.beginPath();
          k.ellipse(85, 70, 44, 58, 0, 0, 7);
          k.fill();
        }
        k.fillStyle = skin;
        k.beginPath();
        k.ellipse(85, 72, 34, 40, 0, 0, 7);
        k.fill();
        k.fillStyle = hair;
        k.beginPath();
        k.ellipse(85, 54, 38, 32, 0, Math.PI * 0.95, Math.PI * 2.05);
        k.quadraticCurveTo(100, 48, 78, 50);
        k.quadraticCurveTo(60, 50, 48, 62);
        k.fill();
        k.fillStyle = '#1a1014';
        for (const q of [-1, 1]) {
          k.beginPath();
          k.arc(85 + q * 13, 76, 3.4, 0, 7);
          k.fill();
        }
        k.strokeStyle = '#4a1712';
        k.lineWidth = 3;
        k.lineCap = 'round';
        k.beginPath();
        k.arc(85, 84, 9, 0.35, Math.PI - 0.35);
        k.stroke();
      },
      4,
      0.7,
    ),
  );
const chair = () =>
  once('speech/chair', () =>
    print(
      170,
      200,
      (k) => {
        fillHand(
          k,
          '#8d98b4',
          [
            [24, 20],
            [146, 20],
            [152, 118],
            [18, 118],
          ],
          3,
        );
        fillHand(
          k,
          '#77839f',
          [
            [14, 128],
            [156, 128],
            [164, 158],
            [6, 158],
          ],
          5,
        );
        k.strokeStyle = '#4c5670';
        k.lineWidth = 9;
        for (const x of [26, 144]) {
          k.beginPath();
          k.moveTo(x, 158);
          k.lineTo(x, 198);
          k.stroke();
        }
      },
      4,
      0.6,
    ),
  );

export const speech: Scene = {
  sheets: ['speech/'],
  disc: () => [W / 2, H * 0.3, 0, 1],
  draw(v, len) {
    const s = unit(),
      x = W / 2,
      near = 1 + 0.05 * sm(v / len),
      dim = sm((v - (len - 0.75)) / 0.8);
    c.fillStyle = grad(0, 0, 0, H, [0, '#20182f'], [0.36, '#3a2a48'], [0.4, '#4b3246'], [1, '#2a1c2c']);
    c.fillRect(0, 0, W, H);
    for (const q of [-1, 1]) {
      c.fillStyle = grad(0, 0, 0, H * 0.7, [0, '#ffe6ae44'], [1, '#ffe6ae00']);
      c.beginPath();
      c.moveTo(x + q * W * 0.34, -20);
      c.lineTo(x + q * W * 0.02, H * 0.8);
      c.lineTo(x + q * W * 0.7, H * 0.8);
      c.fill();
    }
    for (let r = 0; r < 6; r++) {
      const k = s * (0.1 + 0.032 * r) * near,
        y = H * (0.42 + 0.052 * r + 0.0075 * r * r),
        n = Math.ceil(W / k / 2.6) + 1;
      for (let i = -n; i <= n; i++) {
        const px = x + (i + (r % 2) * 0.5) * k * 1.24,
          id = r * 53 + i * 7 + 400;
        if (px < -k || px > W + k) continue;
        put(chair(), px, y + k * 0.36, k);
        const gone = sm((v - 1.72 - hash(id) * 0.62) / 0.2);
        put(pupil((((id * 5) % 6) + 6) % 6), px, y + 0.01 * k * Math.sin(T * 1.2 + id), k * 0.98, 1 - gone);
      }
    }
    // the lectern, the microphone and one sheet of paper
    const y = H + s * 0.04;
    c.fillStyle = '#5b321f';
    c.beginPath();
    c.moveTo(x - s * 0.56, H + 20);
    c.lineTo(x - s * 0.44, y - s * 0.46);
    c.lineTo(x + s * 0.44, y - s * 0.46);
    c.lineTo(x + s * 0.56, H + 20);
    c.fill();
    stroke(4);
    c.fillStyle = '#8a5130';
    c.beginPath();
    c.moveTo(x - s * 0.44, y - s * 0.46);
    c.lineTo(x + s * 0.44, y - s * 0.46);
    c.lineTo(x + s * 0.45, y - s * 0.42);
    c.lineTo(x - s * 0.45, y - s * 0.42);
    c.closePath();
    c.fill();
    stroke(3);
    const pw = s * 0.56,
      ph = s * 0.62;
    c.save();
    c.translate(x + s * 0.02, y - s * 0.16);
    c.rotate(-0.035);
    c.fillStyle = '#0004';
    c.fillRect(-pw / 2 + 7, -ph / 2 + 9, pw, ph);
    c.fillStyle = '#fbf4e2';
    c.fillRect(-pw / 2, -ph / 2, pw, ph);
    const g = pic('paper-day.jpg');
    if (g) {
      c.globalAlpha = 0.6;
      c.drawImage(g, 0, 0, 500, 550, -pw / 2, -ph / 2, pw, ph);
      c.globalAlpha = 1;
    }
    c.strokeStyle = INK;
    c.lineWidth = 2.5;
    c.strokeRect(-pw / 2, -ph / 2, pw, ph);
    c.globalAlpha = 1 - sm((v - 2.0) / 0.45);
    c.fillStyle = '#241a22';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = `${s * 0.047}px ${faces.typed}`;
    c.fillText('Graduation speech', 0, -ph * 0.39);
    c.strokeStyle = '#2b3f73';
    c.lineCap = 'round';
    c.lineWidth = Math.max(1.4, s * 0.005);
    for (let i = 0; i < 7; i++) {
      // what he would have said, taken back a line at a time
      c.globalAlpha = 1 - sm((v - 0.95 - (6 - i) * 0.13) / 0.16);
      const yy = -ph * 0.27 + i * ph * 0.095,
        l = pw * (i === 6 ? 0.42 : 0.72 + 0.1 * hash(i));
      c.beginPath();
      for (let j = 0; j <= 60; j++) {
        const xx = -pw * 0.41 + (l * j) / 60,
          d = (hash(i * 71 + j) - 0.5) * s * 0.022 * (j % 9 > 7 ? 0 : 1);
        if (!j) c.moveTo(xx, yy + d);
        else if (j % 9 === 8) c.moveTo(xx + 3, yy);
        else c.lineTo(xx, yy + d);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
    c.textAlign = 'left';
    c.restore();
    c.beginPath();
    c.moveTo(x - s * 0.36, y - s * 0.44);
    c.bezierCurveTo(x - s * 0.38, y - s * 0.7, x - s * 0.3, y - s * 0.78, x - s * 0.17, y - s * 0.72);
    c.lineCap = 'round';
    stroke(s * 0.022);
    stroke(s * 0.01, '#5c5a68');
    c.save();
    c.translate(x - s * 0.13, y - s * 0.7);
    c.rotate(0.35);
    c.fillStyle = '#3a3846';
    c.beginPath();
    c.ellipse(0, 0, s * 0.06, s * 0.036, 0, 0, 7);
    c.fill();
    stroke(3);
    c.restore();
    c.fillStyle = `rgba(14,8,18,${0.86 * dim})`;
    c.fillRect(0, 0, W, H);
  },
};

/* ── 08 the call, and the page ────────────────────────────────── */

const curtain = (side: number) =>
  once(`call/curtain${side}`, () =>
    print(
      320,
      760,
      (k) => {
        if (side) {
          k.translate(320, 0);
          k.scale(-1, 1);
        }
        fillHand(
          k,
          '#3b4d7c',
          [
            [10, 10],
            [300, 10],
            [250, 300],
            [286, 750],
            [10, 750],
          ],
          4,
          3,
        );
        for (let i = 0; i < 6; i++) {
          k.strokeStyle = i % 2 ? '#2a3860' : '#5269a0';
          k.lineWidth = 9;
          k.beginPath();
          k.moveTo(40 + i * 46, 14);
          k.quadraticCurveTo(26 + i * 40, 330, 38 + i * 44, 748);
          k.stroke();
        }
      },
      4,
      0.8,
    ),
  );
const lampOff = () =>
  once('call/lamp', () =>
    print(
      260,
      380,
      (k) => {
        fillHand(
          k,
          '#4c5c88',
          [
            [70, 14],
            [190, 14],
            [246, 190],
            [14, 190],
          ],
          3,
        );
        fillHand(
          k,
          '#c79a3a',
          [
            [120, 190],
            [140, 190],
            [144, 330],
            [116, 330],
          ],
          5,
        );
        k.fillStyle = '#c79a3a';
        k.beginPath();
        k.ellipse(130, 344, 62, 20, 0, 0, 7);
        k.fill();
      },
      4,
      0.7,
    ),
  );

export const call: Scene = {
  sheets: ['call/'],
  disc: (v, len) => {
    const s = unit();
    return [W / 2 + s * 0.09, H * mix(0.47, 0.44, v / len), s * 0.115, 1];
  },
  draw(v, len, moon) {
    const s = unit(),
      x = W / 2,
      ring = 1 - sm((v - 0.78) / 0.14),
      still = sm((v - (len - 0.6)) / 0.7),
      buzz = ring * (Math.sin(T * 2.2) > -0.2 ? 1 : 0.15);
    c.fillStyle = grad(0, 0, 0, H, [0, '#141f3b'], [0.6, '#1b2a4d'], [1, '#0d1428']);
    c.fillRect(0, 0, W, H);
    const ww = s * 0.6,
      wh = Math.min(s * 0.7, H * 0.36),
      wy = H * (slim ? 0.325 : 0.3);
    c.save();
    c.beginPath();
    c.rect(x - ww / 2, wy, ww, wh);
    c.clip();
    sky(1);
    glow(moon[0], moon[1], moon[2] * 3.4, [0, '#ffe9a63d'], [1, '#ffe9a600']);
    disc(moon[0], moon[1], moon[2], moon[3]);
    for (let i = 0; i < 16; i++) {
      const bx = x - ww / 2 + i * ww * 0.07,
        bh = wh * (0.12 + 0.16 * hash(i + 4));
      c.fillStyle = '#0c1428';
      c.fillRect(bx, wy + wh - bh, ww * 0.066, bh);
      if (hash(i) > 0.55) {
        c.fillStyle = '#e9b84a';
        c.fillRect(bx + ww * 0.02, wy + wh - bh * 0.7, 3, 4);
      }
    }
    c.restore();
    c.beginPath();
    c.rect(x - ww / 2, wy, ww, wh);
    stroke(s * 0.026, '#7f93bf');
    c.beginPath();
    c.moveTo(x, wy);
    c.lineTo(x, wy + wh);
    c.moveTo(x - ww / 2, wy + wh * 0.46);
    c.lineTo(x + ww / 2, wy + wh * 0.46);
    stroke(s * 0.013, '#7f93bf');
    put(curtain(0), x - ww * 0.62, wy + wh * 1.16, s * 0.4);
    put(curtain(1), x + ww * 0.62, wy + wh * 1.16, s * 0.4);
    // moonlight on the floor, then the table
    c.fillStyle = '#9fb6e01c';
    c.beginPath();
    c.moveTo(x - ww * 0.3, H * 0.84);
    c.lineTo(x + ww * 0.55, H * 0.84);
    c.lineTo(x + ww * 0.9, H);
    c.lineTo(x - ww * 0.4, H);
    c.fill();
    const ty = H * 0.845,
      tw = s * 0.92;
    c.fillStyle = '#573247';
    c.fillRect(x - tw / 2, ty, tw, H - ty + 10);
    c.beginPath();
    c.rect(x - tw / 2, ty, tw, H - ty + 10);
    stroke(3);
    c.fillStyle = '#7a4a5e';
    c.fillRect(x - tw * 0.53, ty - s * 0.03, tw * 1.06, s * 0.045);
    c.beginPath();
    c.rect(x - tw * 0.53, ty - s * 0.03, tw * 1.06, s * 0.045);
    stroke(3);
    put(lampOff(), x - s * 0.27, ty - s * 0.02, s * 0.3);
    // a phone nobody can read
    const px = x + s * 0.16 + buzz * Math.sin(T * 46) * 1.6,
      py = ty - s * 0.03,
      pw = s * 0.17,
      ph = s * 0.33;
    if (ring > 0) {
      c.globalCompositeOperation = 'lighter';
      glow(
        px,
        py - ph * 0.55,
        s * (0.55 + 0.08 * buzz),
        [0, `rgba(190,214,255,${0.5 * ring * (0.6 + 0.4 * buzz)})`],
        [1, 'rgba(120,160,255,0)'],
      );
      c.globalCompositeOperation = 'source-over';
    }
    c.save();
    c.translate(px, py);
    c.rotate(0.1);
    c.beginPath();
    c.roundRect(-pw / 2, -ph, pw, ph, pw * 0.16);
    c.fillStyle = '#0a0d18';
    c.fill();
    stroke(3.5);
    c.beginPath();
    c.roundRect(-pw * 0.43, -ph * 0.965, pw * 0.86, ph * 0.93, pw * 0.1);
    c.save();
    c.clip();
    c.fillStyle = '#10182c';
    c.fillRect(-pw, -ph, pw * 2, ph);
    c.globalAlpha = ring * (0.72 + 0.28 * buzz);
    c.fillStyle = grad(0, -ph, 0, 0, [0, '#e6efff'], [1, '#9db9ee']);
    c.fillRect(-pw, -ph, pw * 2, ph);
    for (const [bx, by, bw] of [
      [0, -0.74, 0.5],
      [0, -0.62, 0.3],
    ])
      glow(bx * pw, by * ph, bw * pw, [0, '#7f97cfaa'], [1, '#7f97cf00']);
    glow(-pw * 0.2, -ph * 0.2, pw * 0.22, [0, '#e0707099'], [1, '#e0707000']);
    glow(pw * 0.2, -ph * 0.2, pw * 0.22, [0, '#62b58799'], [1, '#62b58700']);
    c.restore();
    c.globalAlpha = 1;
    c.restore();
    for (let i = 1; i <= 2; i++)
      for (const q of [-1, 1]) {
        c.globalAlpha = ring * buzz * (0.75 - i * 0.22);
        c.beginPath();
        c.arc(
          px,
          py - ph * 0.5,
          pw * (0.78 + i * 0.26),
          q < 0 ? Math.PI * 0.84 : -Math.PI * 0.16,
          q < 0 ? Math.PI * 1.16 : Math.PI * 0.16,
        );
        stroke(2.5, '#cfe0ff');
      }
    c.globalAlpha = 1;
    c.fillStyle = `rgba(7,10,22,${0.34 * (1 - ring) + 0.6 * still})`;
    c.fillRect(0, 0, W, H);
  },
};

const QUESTION = 'Who am I praying to?';
const penShape = () =>
  once('page/pen', () =>
    print(
      70,
      420,
      (k) => {
        fillHand(
          k,
          '#23407c',
          [
            [18, 90],
            [52, 90],
            [50, 410],
            [20, 410],
          ],
          2,
          0.6,
        );
        fillHand(
          k,
          '#d9a72c',
          [
            [20, 78],
            [50, 78],
            [50, 96],
            [20, 96],
          ],
          3,
          0.4,
        );
        fillHand(
          k,
          '#c9d3da',
          [
            [24, 78],
            [46, 78],
            [35, 6],
          ],
          4,
          0.4,
        );
      },
      4,
      0.5,
    ),
  );
export const page: Scene = {
  sheets: ['page/'],
  disc: () => [W * 0.82, H * 0.12, 0, 1],
  draw(v, len) {
    const s = unit();
    sky(0);
    c.fillStyle = '#fff8e666';
    c.fillRect(0, 0, W, H);
    const gap = s * 0.125,
      top = (H * 0.5) % gap;
    c.lineWidth = 1.2;
    c.strokeStyle = '#6d8bb888';
    c.beginPath();
    for (let y = top; y < H; y += gap) {
      c.moveTo(0, y);
      c.lineTo(W, y + 1);
    }
    c.stroke();
    c.strokeStyle = '#cf5a4a88';
    c.beginPath();
    c.moveTo(W / 2 - s * 0.47, 0);
    c.lineTo(W / 2 - s * 0.47, H);
    c.stroke();
    // written once, and left there
    const lines = slim ? ['Who am I', 'praying to?'] : [QUESTION],
      px = gap * (slim ? 1.62 : 1.9),
      done = lim((v - 0.12) / (len * 0.55), 0, 1) * lines.length;
    c.font = `${px}px ${faces.pen}`;
    c.textBaseline = 'alphabetic';
    c.textAlign = 'left';
    c.fillStyle = '#20325e';
    let tip: [number, number] | null = null;
    lines.forEach((l, i) => {
      const w = c.measureText(l).width,
        x = W / 2 - w / 2,
        q = lim(done - i, 0, 1);
      if (q <= 0) return;
      const y = top + Math.round((H * 0.46 - top) / gap) * gap + i * gap * 2 - gap * 0.08;
      c.save();
      c.beginPath();
      c.rect(x - 10, y - px, w * q + 10, px * 1.5);
      c.clip();
      c.fillText(l, x, y);
      c.restore();
      if (q > 0 && q < 1) tip = [x + w * q, y - px * (0.16 + 0.14 * Math.sin(v * 90))];
    });
    if (tip) {
      c.save();
      c.translate(tip[0], tip[1]);
      c.rotate(2.5);
      c.drawImage(penShape(), -s * 0.035, -s * 0.004, s * 0.07, s * 0.42);
      c.restore();
    }
    const e = grad(0, 0, W, 0, [0, '#3a240e40'], [0.12, '#3a240e00'], [0.88, '#3a240e00'], [1, '#3a240e40']);
    c.fillStyle = e;
    c.fillRect(0, 0, W, H);
  },
};

/* ── 09 the Campus Center ─────────────────────────────────────── */

/** A student: hoodie, jeans, and something to do with their hands. */
function student(k: Ctx, i: number, x: number, y: number, h: number, pose: number, back = false) {
  const u = h / 100,
    col = ['#ac2b37', '#3f5f8f', '#d9a72c', '#5c7f5a', '#8c5a8c', '#e07a3c'][i % 6],
    skin = ['#8a5a3e', '#e0b592', '#a87350', '#c99a78', '#6f4630', '#d2a37f'][i % 6],
    hair = ['#1a1216', '#6a4326', '#17100f', '#2a1b20', '#1a1216', '#8b5a2c'][i % 6];
  k.save();
  k.translate(x, y);
  k.scale(u, u);
  k.lineCap = k.lineJoin = 'round';
  k.strokeStyle = i % 2 ? '#2f3f66' : '#3d3a44';
  k.lineWidth = 11;
  for (const q of [-1, 1]) {
    k.beginPath();
    k.moveTo(q * 5, -46);
    k.lineTo(q * 7, -4);
    k.stroke();
  }
  k.fillStyle = '#f3ead6';
  for (const q of [-1, 1]) {
    k.beginPath();
    k.ellipse(q * 8, -2, 7.5, 3.6, 0, 0, 7);
    k.fill();
  }
  k.fillStyle = col;
  k.beginPath();
  k.moveTo(-15, -78);
  k.quadraticCurveTo(0, -86, 15, -78);
  k.lineTo(14, -42);
  k.lineTo(-14, -42);
  k.closePath();
  k.fill();
  k.strokeStyle = col;
  k.lineWidth = 8;
  const arm = (q: number, ex: number, ey: number, hx: number, hy: number) => {
    k.strokeStyle = col;
    k.beginPath();
    k.moveTo(q * 13, -75);
    k.quadraticCurveTo(ex, ey, hx, hy);
    k.stroke();
    k.fillStyle = skin;
    k.beginPath();
    k.arc(hx, hy, 4.4, 0, 7);
    k.fill();
  };
  if (pose === 1) {
    arm(-1, -22, -60, -4, -54);
    arm(1, 24, -62, 12, -56);
  } else if (pose === 2) {
    arm(-1, -22, -60, -17, -44);
    arm(1, 26, -84, 30, -96);
  } else {
    arm(-1, -20, -60, -17, -44);
    arm(1, 20, -60, 17, -44);
  }
  if (back) {
    k.fillStyle = '#37415c';
    k.beginPath();
    k.roundRect(-11, -78, 22, 32, 6);
    k.fill();
    k.fillStyle = '#4a577a';
    k.fillRect(-8, -60, 16, 10);
  }
  k.fillStyle = skin;
  k.fillRect(-4, -88, 8, 9);
  k.beginPath();
  k.ellipse(0, -96, 10, 11.5, 0, 0, 7);
  k.fill();
  k.fillStyle = hair;
  k.beginPath();
  if (back) k.ellipse(0, -97, 11, 12, 0, 0, 7);
  else k.ellipse(0, -101, 11.4, 9, 0, Math.PI * 0.95, Math.PI * 2.05);
  k.fill();
  if (i % 2 && !back) {
    for (const q of [-1, 1]) {
      k.beginPath();
      k.ellipse(q * 10, -94, 3.6, 10, 0, 0, 7);
      k.fill();
    }
  }
  if (!back) {
    k.fillStyle = '#1a1014';
    for (const q of [-1, 1]) {
      k.beginPath();
      k.arc(q * 3.8, -95, 1.3, 0, 7);
      k.fill();
    }
    k.strokeStyle = '#4a1712';
    k.lineWidth = 1.4;
    k.beginPath();
    k.arc(0, -92.5, 3, 0.2, Math.PI - 0.2);
    k.stroke();
  }
  k.restore();
}
const inside = () =>
  once('campus/inside', () =>
    print(
      1000,
      520,
      (k) => {
        k.fillStyle = '#ffd88a';
        k.fillRect(0, 0, 1000, 520);
        k.fillStyle = '#ffe7b4';
        k.fillRect(0, 0, 1000, 210);
        k.fillStyle = '#d98f4a';
        k.fillRect(0, 430, 1000, 90);
        for (let i = 0; i < 7; i++) {
          k.strokeStyle = '#a8702e';
          k.lineWidth = 3;
          k.beginPath();
          k.moveTo(80 + i * 140, 0);
          k.lineTo(80 + i * 140, 66);
          k.stroke();
          k.fillStyle = '#c9401f';
          k.beginPath();
          k.moveTo(48 + i * 140, 96);
          k.quadraticCurveTo(80 + i * 140, 40, 112 + i * 140, 96);
          k.fill();
          k.fillStyle = '#fff6d0';
          k.beginPath();
          k.arc(80 + i * 140, 98, 9, 0, 7);
          k.fill();
        }
        fillHand(k, '#c97f45', rect(20, 236, 150, 14), 1);
        fillHand(k, '#c97f45', rect(840, 236, 140, 14), 2);
        for (let i = 0; i < 6; i++)
          fillHand(
            k,
            ['#3f5f8f', '#ac2b37', '#f2e6c8', '#5c7f5a'][i % 4],
            rect(30 + i * 22, 196 - (i % 3) * 6, 16, 40 + (i % 3) * 6),
            i,
            0.6,
          );
        student(k, 1, 424, 470, 250, 2);
        student(k, 0, 578, 470, 256, 1);
        student(k, 3, 120, 480, 240, 0);
        student(k, 4, 880, 478, 246, 2);
        // the thing they are building
        k.strokeStyle = '#2f3f66';
        k.lineWidth = 7;
        k.lineJoin = 'round';
        k.beginPath();
        k.moveTo(412, 340);
        for (let i = 0; i < 5; i++) k.lineTo(434 + i * 34, i % 2 ? 340 : 288);
        k.lineTo(592, 340);
        k.lineTo(412, 340);
        k.moveTo(434, 288);
        k.lineTo(570, 288);
        k.stroke();
        k.fillStyle = '#f2b62c';
        for (let i = 0; i < 5; i++) {
          k.beginPath();
          k.arc(434 + i * 34, i % 2 ? 340 : 288, 7, 0, 7);
          k.fill();
        }
        fillHand(k, '#8a5130', rect(300, 346, 400, 22), 7);
        fillHand(k, '#6b3b22', rect(328, 368, 16, 118), 8);
        fillHand(k, '#6b3b22', rect(656, 368, 16, 118), 9);
        student(k, 2, 322, 506, 236, 1, true);
        student(k, 5, 684, 508, 230, 0, true);
      },
      0,
      0.6,
    ),
  );
const hall = () =>
  once('campus/hall', () =>
    print(
      1700,
      640,
      (k) => {
        // a hole for the glass in the middle, brick either side
        for (const q of [0, 1]) {
          const x = q ? 1210 : 20;
          fillHand(k, '#b5523a', rect(x, 84, 470, 540), 3 + q, 2);
          k.strokeStyle = '#9a4230';
          k.lineWidth = 2;
          for (let j = 0; j < 26; j++) {
            k.beginPath();
            k.moveTo(x + 6, 104 + j * 20);
            k.lineTo(x + 464, 104 + j * 20);
            k.stroke();
          }
          for (let r = 0; r < 2; r++)
            for (let i = 0; i < 3; i++) {
              const wx = x + 44 + i * 142,
                wy = 146 + r * 232;
              fillHand(k, '#f3e8cf', rect(wx - 8, wy - 8, 112, 178), i);
              fillHand(k, (i + r + q) % 3 ? '#7fb0c4' : '#ffd98a', rect(wx, wy, 96, 162), i + 3);
              k.fillStyle = '#f3e8cf';
              k.fillRect(wx + 44, wy, 8, 162);
              k.fillRect(wx, wy + 72, 96, 8);
            }
        }
        fillHand(k, '#33405e', rect(4, 48, 1692, 44), 9, 2);
        fillHand(k, '#46557a', rect(470, 96, 760, 56), 10);
        k.fillStyle = '#f7eed6';
        k.font = `700 34px ${faces.body}`;
        k.textAlign = 'center';
        k.textBaseline = 'middle';
        k.save();
        k.translate(850, 125);
        k.scale(1.35, 1);
        k.fillText('CAMPUS CENTER', 0, 0);
        k.restore();
        k.fillStyle = '#e7d9b8';
        for (const x of [490, 588, 686, 1002, 1100, 1198]) k.fillRect(x, 152, 12, 472);
        k.fillRect(490, 300, 720, 10);
        for (const x of [510, 1140]) {
          fillHand(
            k,
            '#ac2b37',
            [
              [x, 164],
              [x + 52, 164],
              [x + 52, 288],
              [x + 26, 270],
              [x, 288],
            ],
            x,
            1,
          );
          k.save();
          k.translate(x + 26, 216);
          k.rotate(-Math.PI / 2);
          k.fillStyle = '#fff4dc';
          k.font = `700 26px ${faces.body}`;
          k.fillText('WPI', 0, 2);
          k.restore();
        }
      },
      5,
      0.8,
    ),
  );

export const campus: Scene = {
  sheets: ['campus/'],
  disc: (v) => [W / 2 - Math.min(W, H) * 0.18, H * mix(0.44, 0.31, sm((v + 0.4) / 1.6)), Math.min(W, H) * 0.17, 0],
  draw(v, _len, sun) {
    const s = unit(),
      x = W / 2,
      walkUp = sm((v - 0.35) / 1.5),
      zoom = mix(1, 1.34, walkUp),
      base = H * mix(0.8, 0.88, walkUp),
      w = H * 1.2 * zoom,
      k = w / 1700,
      top = base - 640 * k,
      open = sm((v - 0.5) / 0.8);
    sky(0);
    c.fillStyle = grad(0, 0, 0, base, [0, '#8fc4cf66'], [0.55, '#ffd9a055'], [1, '#ffb27a77']);
    c.fillRect(0, 0, W, H);
    disc(sun[0], sun[1], sun[2], sun[3]);
    const mist = pic('mist-day.webp');
    if (mist) {
      put(mist, x + s * 0.42 + T * 1.2, H * 0.36, s * 0.7);
      put(mist, x - s * 0.5 - T, H * 0.29, s * 0.5);
    }
    c.fillStyle = grad(0, base, 0, H, [0, '#cdbd9c'], [1, '#a9977a']);
    c.fillRect(0, base - 2, W, H - base + 2);
    c.strokeStyle = '#1d0f1222';
    c.lineWidth = 1.5;
    c.beginPath();
    for (let i = -9; i <= 9; i++) {
      c.moveTo(x + i * s * 0.16, base);
      c.lineTo(x + i * s * 0.5, H);
    }
    for (const q of [0.12, 0.34, 0.7]) {
      c.moveTo(0, base + (H - base) * q);
      c.lineTo(W, base + (H - base) * q);
    }
    c.stroke();
    const gx = x + (490 - 850) * k,
      gw = 720 * k,
      gy = top + 152 * k,
      gh = 472 * k;
    c.drawImage(inside(), gx, gy, gw, gh);
    // the doors slide apart as you reach them
    for (const q of [-1, 1]) {
      const dw = 152 * k,
        dx = x + (q < 0 ? -dw : 0) + q * open * dw * 0.94;
      c.fillStyle = '#bfe0e688';
      c.fillRect(dx, gy + 158 * k, dw, gh - 158 * k);
      c.beginPath();
      c.rect(dx + 3 * k, gy + 160 * k, dw - 6 * k, gh - 162 * k);
      stroke(8 * k, '#46557a');
      c.beginPath();
      c.moveTo(dx + dw * (q < 0 ? 0.86 : 0.14), gy + 300 * k);
      c.lineTo(dx + dw * (q < 0 ? 0.86 : 0.14), gy + 380 * k);
      stroke(7 * k, '#e7d9b8');
    }
    c.drawImage(hall(), x - w / 2, top, w, 640 * k);
    if (w < W) {
      c.fillStyle = '#8fae7a';
      for (const q of [-1, 1])
        for (let i = 0; i < 5; i++) {
          c.beginPath();
          c.ellipse(
            x + q * (w / 2 + i * s * 0.2 + s * 0.08),
            base - s * 0.1,
            s * 0.16,
            s * (0.17 + 0.05 * hash(i)),
            0,
            0,
            7,
          );
          c.fill();
          stroke(2);
        }
    }
    c.save();
    c.globalCompositeOperation = 'lighter';
    glow(x, gy + gh * 0.6, gw * 0.7, [0, `rgba(255,214,130,${0.16 + 0.2 * open})`], [1, 'rgba(255,214,130,0)']);
    c.restore();
    for (const [i, off, sc] of [
      [2, -0.62, 1],
      [1, 0.66, 1.06],
      [4, 0.86, 0.98],
    ] as const) {
      const h = H * 0.26 * zoom * sc,
        sx = x + off * H * 0.62 * zoom + Math.sin(T * 0.8 + i) * 2;
      c.fillStyle = '#5a432c33';
      c.beginPath();
      c.ellipse(sx, base + h * 0.12, h * 0.2, h * 0.035, 0, 0, 7);
      c.fill();
      put(walker(i), sx, base + h * 0.14, h * 0.62);
    }
  },
};
const walker = (i: number) =>
  once(`campus/w${i}`, () => print(200, 330, (k) => student(k, i, 100, 318, 290, i === 1 ? 2 : 0, i !== 1), 4, 0.6));

/* ── 09 the seat next to me ───────────────────────────────────── */

const seatBack = (mine: boolean) =>
  once(`seat/${mine ? 'mine' : 'open'}`, () =>
    print(
      460,
      560,
      (k) => {
        fillHand(
          k,
          '#b5673a',
          [
            [62, 60],
            [398, 60],
            [420, 380],
            [40, 380],
          ],
          3,
          2,
        );
        fillHand(
          k,
          '#d58a4e',
          [
            [84, 82],
            [376, 82],
            [392, 236],
            [68, 236],
          ],
          5,
          2,
        );
        fillHand(k, '#3f4a66', rect(84, 380, 26, 176), 7);
        fillHand(k, '#3f4a66', rect(350, 380, 26, 176), 8);
        if (!mine) return;
        fillHand(
          k,
          '#ac2b37',
          [
            [96, 44],
            [230, 26],
            [366, 44],
            [388, 330],
            [300, 356],
            [230, 336],
            [150, 356],
            [74, 330],
          ],
          9,
          3,
        );
        k.strokeStyle = '#7f1c26';
        k.lineWidth = 7;
        k.beginPath();
        k.moveTo(230, 40);
        k.lineTo(230, 330);
        k.moveTo(140, 60);
        k.quadraticCurveTo(230, 130, 320, 60);
        k.stroke();
      },
      5,
      0.8,
    ),
  );
const board = () =>
  once('seat/board', () =>
    print(
      1500,
      620,
      (k) => {
        k.strokeStyle = '#eaf3e8';
        k.fillStyle = '#eaf3e8';
        k.lineWidth = 5;
        k.lineCap = k.lineJoin = 'round';
        k.globalAlpha = 0.86;
        hand(
          k,
          [
            [470, 540],
            [820, 540],
            [820, 372],
          ],
          3,
          1.4,
        );
        k.stroke();
        k.save();
        k.translate(660, 446);
        k.rotate(-0.447);
        k.strokeRect(-46, -66, 92, 62);
        k.restore();
        const arrow = (x: number, y: number, dx: number, dy: number) => {
          k.beginPath();
          k.moveTo(x, y);
          k.lineTo(x + dx, y + dy);
          const a = Math.atan2(dy, dx);
          k.moveTo(x + dx - 16 * Math.cos(a - 0.5), y + dy - 16 * Math.sin(a - 0.5));
          k.lineTo(x + dx, y + dy);
          k.lineTo(x + dx - 16 * Math.cos(a + 0.5), y + dy - 16 * Math.sin(a + 0.5));
          k.stroke();
        };
        arrow(646, 416, 0, 96);
        arrow(646, 416, -40, -84);
        arrow(646, 416, 78, -37);
        k.font = `46px ${faces.pen}`;
        k.fillText('mg', 660, 520);
        k.fillText('N', 566, 336);
        k.fillText('f', 736, 372);
        k.font = `78px ${faces.pen}`;
        k.fillText('F = ma', 900, 420);
        k.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = 900 + i * 4.6,
            y = 505 - Math.sin(i * 0.31) * 34;
          if (i) k.lineTo(x, y);
          else k.moveTo(x, y);
        }
        k.stroke();
        k.globalAlpha = 0.14;
        for (let i = 0; i < 9; i++) {
          k.lineWidth = 30;
          k.beginPath();
          k.moveTo(80 + i * 160, 80 + hash(i) * 60);
          k.lineTo(230 + i * 150, 120 + hash(i + 3) * 380);
          k.stroke();
        }
        k.globalAlpha = 1;
      },
      0,
      0,
    ),
  );

export const seatNext: Scene = {
  sheets: ['seat/'],
  disc: () => [W * 0.86, H * 0.2, 0, 0],
  draw(v, len) {
    const s = unit(),
      x = W / 2,
      z = 1 + 0.07 * sm(v / len),
      bw = Math.max(W * 1.04, s * 2.1),
      by = H * 0.6;
    c.fillStyle = grad(0, 0, 0, H, [0, '#ead9b6'], [0.6, '#dcc598'], [1, '#b08a5c']);
    c.fillRect(0, 0, W, H);
    // the board takes the wall, so what is said is written on it
    c.fillStyle = grad(0, 0, 0, by, [0, '#1f463f'], [1, '#2d5b51']);
    c.fillRect(0, 0, W, by);
    c.drawImage(board(), x - bw / 2, by - (bw * 620) / 1500, bw, (bw * 620) / 1500);
    c.fillStyle = '#7a4a2c';
    c.fillRect(-5, by - s * 0.02, W + 10, s * 0.045);
    c.beginPath();
    c.rect(-5, by - s * 0.02, W + 10, s * 0.045);
    stroke(3);
    for (const [q, col] of [
      [0.3, '#f7f0e0'],
      [0.36, '#ffd98a'],
      [0.41, '#f7f0e0'],
    ] as const) {
      c.fillStyle = col;
      c.fillRect(x + q * s, by - s * 0.03, s * 0.036, s * 0.011);
    }
    c.fillStyle = '#8a5130';
    c.fillRect(0, H * 0.655, W, s * 0.05);
    c.beginPath();
    c.rect(-5, H * 0.655, W + 10, s * 0.05);
    stroke(3);
    c.fillStyle = '#6b3b22';
    c.fillRect(0, H * 0.655 + s * 0.05, W, H);
    // sunlight finds the open seat
    c.fillStyle = grad(W, 0, x, H, [0, '#fff1c200'], [0.3, '#fff1c255'], [1, '#fff1c299']);
    c.beginPath();
    c.moveTo(W + 10, H * 0.18);
    c.lineTo(W + 10, H * 0.5);
    c.lineTo(x + s * 0.56, H);
    c.lineTo(x + s * 0.02, H);
    c.closePath();
    c.fill();
    const n = Math.ceil(W / (s * 0.52)) + 1;
    for (let i = -n; i <= n; i++) {
      const px = x + (i + 0.5) * s * 0.52 * z;
      if (px < -s * 0.4 || px > W + s * 0.4 || i === -1 || i === 0) continue;
      put(seatBack(false), px, H + s * 0.14, s * 0.46 * z, 1);
      c.fillStyle = '#3a2418';
      c.globalAlpha = 0.4;
      c.fillRect(px - s * 0.2 * z, H - s * 0.42 * z, s * 0.4 * z, s * 0.6);
      c.globalAlpha = 1;
    }
    put(seatBack(true), x - s * 0.26 * z, H + s * 0.14, s * 0.46 * z);
    put(seatBack(false), x + s * 0.26 * z, H + s * 0.14, s * 0.46 * z);
    const g = 0.5 + 0.5 * Math.sin(T * 0.7);
    c.save();
    c.globalCompositeOperation = 'lighter';
    glow(x + s * 0.26, H - s * 0.24, s * 0.34, [0, `rgba(255,226,150,${0.26 + 0.1 * g})`], [1, 'rgba(255,226,150,0)']);
    c.restore();
  },
};

/* ── 10 a familiar gesture ────────────────────────────────────── */

const cross = (k: Ctx, x: number, y: number, r: number, col: string) => {
  // equal arms, each ending in three points
  k.fillStyle = col;
  k.fillRect(x - r * 0.13, y - r, r * 0.26, r * 2);
  k.fillRect(x - r, y - r * 0.13, r * 2, r * 0.26);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2,
      ex = x + Math.cos(a) * r,
      ey = y + Math.sin(a) * r;
    for (const q of [-1, 0, 1]) {
      k.beginPath();
      k.arc(ex + Math.cos(a + q * 1.57) * r * 0.17, ey + Math.sin(a + q * 1.57) * r * 0.17, r * 0.14, 0, 7);
      k.fill();
    }
  }
};
/** Both walls are drawn long, with the doorway in the middle, so a wide screen has something to look at. */
const LONG = 3200,
  MID = LONG / 2;
const church = () =>
  once('shoes/church', () =>
    print(
      LONG,
      1000,
      (k) => {
        fillHand(k, '#5d3520', rect(-20, 4, LONG + 40, 990), 1, 2);
        for (let r = 0; r < 5; r++)
          for (let i = -10; i <= 10; i++) {
            const x = MID + i * 149,
              y = 90 + r * 184;
            if (Math.abs(i) < 2) continue;
            fillHand(k, '#7a4a2c', rect(x - 60, y - 76, 120, 152), i + r + 40);
            fillHand(k, '#8f5c36', rect(x - 44, y - 60, 88, 120), i + r + 42);
            cross(k, x, y, 34, '#e3bd72');
          }
        k.fillStyle = '#d9a72c';
        k.beginPath();
        k.moveTo(MID - 236, 1000);
        k.lineTo(MID - 236, 330);
        k.arc(MID, 330, 236, Math.PI, 0);
        k.lineTo(MID + 236, 1000);
        k.fill();
        k.fillStyle = '#8e1a1f';
        k.beginPath();
        k.moveTo(MID - 212, 1000);
        k.lineTo(MID - 212, 334);
        k.arc(MID, 334, 212, Math.PI, 0);
        k.lineTo(MID + 212, 1000);
        k.fill();
        k.save();
        k.clip();
        for (let i = 0; i < 9; i++) {
          k.strokeStyle = i % 2 ? '#6b1016' : '#b02a2c';
          k.lineWidth = 13;
          k.beginPath();
          k.moveTo(MID - 200 + i * 51, 100);
          k.quadraticCurveTo(MID - 214 + i * 52, 600, MID - 196 + i * 50, 1000);
          k.stroke();
        }
        k.restore();
        cross(k, MID, 480, 100, '#f0c65a');
      },
      5,
      0.8,
    ),
  );
const temple = () =>
  once('shoes/temple', () =>
    print(
      LONG,
      1000,
      (k) => {
        fillHand(k, '#efe2c8', rect(-20, 4, LONG + 40, 990), 1, 2);
        k.strokeStyle = '#d3bd94';
        k.lineWidth = 4;
        for (let r = 1; r < 9; r++) {
          k.beginPath();
          k.moveTo(8, 112 * r + 6);
          k.lineTo(LONG - 8, 112 * r + 6);
          k.stroke();
        }
        for (const q of [-3, -2, -1, 1, 2, 3]) {
          const x = MID + q * 432;
          fillHand(k, '#fbf3e0', rect(x - 62, 40, 124, 960), 2);
          for (let j = 0; j < 7; j++) {
            fillHand(k, j % 2 ? '#e2cda3' : '#d8573a', rect(x - 76, 72 + j * 136, 152, 26), j);
            k.fillStyle = '#e2a63c';
            for (let i = 0; i < 5; i++) {
              k.beginPath();
              k.arc(x - 48 + i * 24, 152 + j * 136, 9, 0, 7);
              k.fill();
            }
          }
        }
        // a scalloped arch
        const arch = (r: number, col: string) => {
          k.fillStyle = col;
          k.beginPath();
          k.moveTo(MID - r, 1000);
          k.lineTo(MID - r, 370);
          for (let i = 0; i < 7; i++) {
            const a = Math.PI + (i * Math.PI) / 7,
              b = Math.PI + ((i + 1) * Math.PI) / 7,
              m = (a + b) / 2;
            k.quadraticCurveTo(
              MID + Math.cos(m) * r * 1.2,
              370 + Math.sin(m) * r * 1.2,
              MID + Math.cos(b) * r,
              370 + Math.sin(b) * r,
            );
          }
          k.lineTo(MID + r, 1000);
          k.fill();
        };
        arch(286, '#d9a72c');
        arch(262, '#c9502c');
        arch(236, '#4a1d1c');
        k.fillStyle = '#8c3a1e';
        k.beginPath();
        k.ellipse(MID, 800, 190, 260, 0, 0, 7);
        k.fill();
        k.fillStyle = '#c9702c';
        k.beginPath();
        k.ellipse(MID, 850, 120, 190, 0, 0, 7);
        k.fill();
        for (let i = 0; i < 27; i++) {
          const t = i / 26;
          k.fillStyle = i % 2 ? '#f7a51e' : '#e8641c';
          k.beginPath();
          k.arc(MID - 270 + t * 540, 190 + 330 * t * (1 - t), 17, 0, 7);
          k.fill();
        }
      },
      5,
      0.8,
    ),
  );
const pair = () =>
  once('shoes/pair', () =>
    print(
      520,
      460,
      (k) => {
        for (const q of [-1, 1]) {
          // left behind, toes to the door
          k.save();
          k.translate(260 + q * 112, 236);
          k.rotate(q * 0.09);
          k.scale(q, 1);
          k.fillStyle = '#f7f0e0';
          k.beginPath();
          k.moveTo(-62, 176);
          k.bezierCurveTo(-86, 90, -66, 20, -76, -70);
          k.bezierCurveTo(-80, -160, -30, -204, 14, -200);
          k.bezierCurveTo(70, -196, 88, -130, 78, -50);
          k.bezierCurveTo(72, 30, 84, 96, 60, 176);
          k.bezierCurveTo(40, 206, -40, 206, -62, 176);
          k.fill();
          k.fillStyle = '#d2301c';
          k.beginPath();
          k.moveTo(-52, 160);
          k.bezierCurveTo(-70, 92, -54, 30, -60, -40);
          k.bezierCurveTo(-20, -74, 30, -74, 62, -40);
          k.bezierCurveTo(56, 40, 68, 96, 50, 160);
          k.bezierCurveTo(30, 184, -32, 184, -52, 160);
          k.fill();
          k.fillStyle = '#2a1a1e';
          k.beginPath();
          k.ellipse(0, 96, 40, 66, 0, 0, 7);
          k.fill();
          k.fillStyle = '#b9271a';
          k.beginPath();
          k.ellipse(0, 70, 26, 34, 0, 0, 7);
          k.fill();
          k.strokeStyle = '#fff8ea';
          k.lineWidth = 9;
          k.lineCap = 'round';
          for (let i = 0; i < 4; i++) {
            k.beginPath();
            k.moveTo(-32, -44 + i * 24);
            k.lineTo(32, -36 + i * 24);
            k.stroke();
          }
          k.strokeStyle = '#1d0f12';
          k.lineWidth = 4;
          k.beginPath();
          k.moveTo(-60, -84);
          k.quadraticCurveTo(4, -124, 66, -84);
          k.stroke();
          k.restore();
        }
      },
      5,
      0.6,
    ),
  );

export const shoes: Scene = {
  sheets: ['shoes/'],
  disc: () => [W / 2, H * 0.3, 0, 0],
  draw(v, len) {
    const s = unit(),
      x = W / 2,
      two = sm((v - 0.98) / 0.24),
      z = 1 + 0.06 * sm(v / len),
      fl = H * 0.7;
    const h = H * 0.52 * z,
      w = (h * LONG) / 1000,
      near = h * 0.26;
    // two separate places, one after the other: the wall, the threshold and the floor all change
    const room = (im: HTMLCanvasElement, wall: string, floor: string, line: string, step: string) => {
      c.fillStyle = wall;
      c.fillRect(0, 0, W, fl);
      c.drawImage(im, x - w / 2, fl - h, w, h);
      c.fillStyle = floor;
      c.fillRect(0, fl, W, H - fl);
      c.strokeStyle = line;
      c.lineWidth = 2;
      c.beginPath();
      for (let i = -8; i <= 8; i++) {
        c.moveTo(x + i * s * 0.17, fl);
        c.lineTo(x + i * s * 0.42, H);
      }
      for (const q of [0.24, 0.6]) {
        c.moveTo(0, fl + (H - fl) * q);
        c.lineTo(W, fl + (H - fl) * q);
      }
      c.stroke();
      c.fillStyle = step;
      c.beginPath();
      c.moveTo(x - s * 0.44, fl - s * 0.05);
      c.lineTo(x + s * 0.44, fl - s * 0.05);
      c.lineTo(x + s * 0.5, fl + s * 0.05);
      c.lineTo(x - s * 0.5, fl + s * 0.05);
      c.closePath();
      c.fill();
      stroke(3);
    };
    if (two < 1) {
      room(church(), '#5d3520', '#7c1c22', '#5d1219', '#8f5c36');
      for (const q of [-1, 1]) {
        const lx = x + q * near * 1.24,
          ly = fl - h * 0.56 + Math.sin(T * 0.8 + q) * 2;
        c.beginPath();
        c.moveTo(lx, fl - h);
        c.lineTo(lx, ly - s * 0.05);
        stroke(2.5, '#d9a72c');
        c.globalCompositeOperation = 'lighter';
        glow(lx, ly, s * (0.26 + 0.02 * Math.sin(T * 7 + q)), [0, '#ffcf6a88'], [1, '#ffcf6a00']);
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#c9302a';
        c.beginPath();
        c.ellipse(lx, ly, s * 0.036, s * 0.05, 0, 0, 7);
        c.fill();
        stroke(2.5);
        c.fillStyle = '#ffe9a6';
        c.beginPath();
        c.ellipse(lx, ly - s * 0.006, s * 0.012, s * 0.022, 0, 0, 7);
        c.fill();
      }
    }
    if (two > 0)
      ghost(two, () => {
        room(temple(), '#efe2c8', '#e8d8b8', '#cbb48a', '#fbf3e0');
        const by = fl - h * 0.66,
          sw = Math.sin(T * 1.1) * 0.05;
        c.save();
        c.translate(x, fl - h * 0.78);
        c.rotate(sw);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, by - fl + h * 0.78);
        stroke(3, '#8a6420');
        c.translate(0, by - fl + h * 0.78);
        c.fillStyle = '#e0ab35';
        c.beginPath();
        c.moveTo(-s * 0.03, 0);
        c.bezierCurveTo(-s * 0.05, s * 0.06, -s * 0.05, s * 0.08, -s * 0.08, s * 0.12);
        c.lineTo(s * 0.08, s * 0.12);
        c.bezierCurveTo(s * 0.05, s * 0.08, s * 0.05, s * 0.06, s * 0.03, 0);
        c.closePath();
        c.fill();
        stroke(3);
        c.fillStyle = '#8a6420';
        c.beginPath();
        c.arc(0, s * 0.135, s * 0.018, 0, 7);
        c.fill();
        stroke(2);
        c.restore();
        const fy = fl - h * 0.1;
        c.globalCompositeOperation = 'lighter';
        glow(x, fy, s * (0.4 + 0.02 * Math.sin(T * 6)), [0, '#ffcf6aaa'], [1, '#ffcf6a00']);
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#c98a2c';
        c.beginPath();
        c.ellipse(x, fy + s * 0.03, s * 0.06, s * 0.022, 0, 0, Math.PI);
        c.fill();
        stroke(2);
        c.fillStyle = '#fff1b8';
        c.beginPath();
        c.ellipse(x, fy, s * 0.012, s * 0.034, Math.sin(T * 5) * 0.08, 0, 7);
        c.fill();
      });
    const sy = H * (slim ? 0.93 : 0.965),
      sw = s * 0.42 * z;
    c.fillStyle = '#1d0f1255';
    c.beginPath();
    c.ellipse(x + s * 0.02, sy - s * 0.1, sw * 0.52, sw * 0.32, 0, 0, 7);
    c.fill();
    c.save();
    c.translate(x, sy);
    c.scale(1, 0.72);
    put(pair(), 0, 0, sw);
    c.restore();
  },
};
