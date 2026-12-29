/**
 * The life walk.
 *
 * You turn round at the sentence and walk back through the gates while the
 * years count down. At the far end is a door, and behind it the first thing
 * Aaryan remembers. From there you walk forward. The gates never really stop:
 * each memory fades up at the end of a run of them, and fades out again as the
 * next run closes over it. One sun, or moon, is there the whole way.
 *
 * Positions are in screens of scrolling, counted from the end of the countdown.
 */
import { STORY, Memory, Run, Say } from '../words';
import { disc, forget, sky, washi } from './art';
import { board, GAP, slip, tunnel, Writing } from './gates';
import type { Melt } from './melt';
import { car, fukui, school } from './pictures';
import { call, campus, door, DOORSTEP, page, seatNext, shoes, speech } from './rooms';
import type { Disc, Scene } from './scene';
import { aim, blend, c, cam, ghost, grad, H, lim, mix, rgb, sm, slim, vanish, W, window4 } from './stage';
import { birthday, haircut } from './sughad';

const SCENES: Record<string, Scene> = {
  door,
  slide: birthday,
  hair: haircut,
  speech,
  car,
  school,
  call,
  page,
  campus,
  seat: seatNext,
  shoes,
  fukui,
};
/** Metres walked per screen of scrolling. */
const STRIDE = 8;

type Gates = { r: Run; a: number; b: number; n: number };
type Place = { m: Memory; s: Scene; a: number; b: number; run?: Gates };
const places: Place[] = [];
let end = 0;
for (const m of STORY) {
  const p: Place = { m, s: SCENES[m.id], a: end, b: end + m.len };
  end = p.b;
  if (m.then) {
    end += m.then.len;
    p.run = { r: m.then, a: p.b, b: end, n: Math.max(5, Math.round(((m.then.len + 0.42) * STRIDE - 3.7) / GAP)) };
  }
  places.push(p);
}
/** How long the whole walk is. */
export const LENGTH = end;
export { DOORSTEP };

/** How visible memory k is. Beside gates it fades with them; otherwise it dissolves straight into the next. */
function seen(k: number, L: number) {
  const p = places[k],
    before = places[k - 1];
  const inn = !before || before.run ? sm((L - p.a + 0.5) / 0.52) : sm((L - p.a + 0.2) / 0.36);
  const out = p.run ? 1 - sm((L - p.b + 0.1) / 0.46) : L > p.b + 0.17 ? 0 : 1;
  return Math.min(inn, out);
}
/** 0 by day, 1 at night. */
function night(L: number) {
  if (L <= 0) return STORY[0].night;
  for (let k = 0; k < places.length; k++) {
    const p = places[k],
      next = places[k + 1];
    if (L <= p.b) return p.m.night;
    if (p.run && L <= p.run.b) {
      const t = (L - p.run.a) / (p.run.b - p.run.a),
        to = next ? next.m.night : 0;
      return t < 0.5 ? mix(p.m.night, p.run.r.night, sm(t * 2)) : mix(p.run.r.night, to, sm(t * 2 - 1));
    }
  }
  return 0;
}

const horizon = () => H * (slim ? 0.4 : 0.47);
/** Paper sky, path, and the sun at the end of it. */
export function open(n: number, sun: Disc, a = 1) {
  const h = cam.hor;
  sky(n, a);
  c.globalAlpha = a;
  c.fillStyle = grad(
    0,
    h,
    0,
    H,
    [0, rgb(blend([233, 214, 176], [40, 58, 92], n))],
    [1, rgb(blend([176, 146, 108], [16, 25, 46], n))],
  );
  c.fillRect(0, h, W, H - h);
  c.globalAlpha = 1;
  disc(sun[0], sun[1], sun[2], sun[3], a);
}
export const tunnelSun = (n: number): Disc => {
  const r = Math.min(W, H) * 0.2;
  return [vanish(), cam.hor - r * 0.42, r, n];
};
/** What far-off gates fade into. */
export const haze = (n: number) => blend([240, 226, 196], [44, 64, 98], n);

let shown = -1;
/**
 * Paints everything for position L. Below zero the countdown is still on, and
 * its gates are drawn by whoever is counting.
 */
export function draw(L: number, melt: Melt | null, dt: number, countdown?: (bare: boolean) => void) {
  let k = 0;
  while (k < places.length - 1 && L > (places[k].run?.b ?? places[k].b) - (places[k].run ? 0.5 : 0.2)) k++;
  if (k !== shown) {
    shown = k;
    tidy(k, melt);
  }
  const n = night(L),
    eye = { ...cam },
    run = places.find((p) => p.run && L > p.run.a - 0.3 && L < p.run.b + 0.15)?.run;
  if (run) {
    cam.x = slim ? 0 : -0.12;
    cam.y = 1.5 + 0.02 * Math.sin(L * 40);
    cam.yaw = Math.PI;
    cam.hor = horizon();
    cam.z = mix(3.2, -(run.n - 1) * GAP - 0.5, (L - run.a + 0.3) / (run.b - run.a + 0.42));
  }
  aim();
  const stand = { ...cam },
    list = [k - 1, k, k + 1]
      .filter((i) => i >= 0 && i < places.length)
      .map((i) => ({ i, a: seen(i, L) }))
      .filter((q) => q.a > 0.003);
  const tun = tunnelSun(n),
    sunFor = (i: number, a: number): Disc => {
      const p = places[i],
        d = p.s.disc?.(L - p.a, p.m.len) ?? tun;
      return d.map((v, j) => mix(tun[j], v, a)) as unknown as Disc;
    };
  const paint = (i: number, a: number) => {
    const p = places[i];
    p.s.draw!(L - p.a, p.m.len, sunFor(i, a), dt, n);
    Object.assign(cam, stand);
    aim();
  };
  const drawn = list.filter((q) => places[q.i].s.draw);
  if (!drawn.length) open(n, list.length ? sunFor(list[0].i, list[0].a) : tun);
  else {
    const first = drawn[0];
    paint(first.i, first.a);
    if (drawn[1]) ghost(drawn[1].a, () => paint(drawn[1].i, 1));
    else if (first.a < 1 && !(list.length > 1)) open(n, sunFor(first.i, first.a), 1 - first.a);
  }
  if (countdown) {
    Object.assign(cam, eye);
    aim();
    countdown(true);
  } else if (run) ghost(sm((L - run.a + 0.3) / 0.42), () => gates(run, n));
  washi(0.42);
  for (const q of list) places[q.i].s.pour?.(melt, L - places[q.i].a, places[q.i].m.len, q.a);
}

function gates(run: Gates, n: number) {
  const { posts = [], label = '', hang = [] } = run.r;
  tunnel('gate', -(run.n - 1), 0, {
    night: n,
    bare: true,
    haze: haze(n),
    say: (i): Writing => {
      const j = -i - 1;
      return j >= 0 && j % 2 === 0 && posts[j / 2] ? { line: posts[j / 2], title: label } : null;
    },
    hang: (g) => {
      for (const h of hang) {
        if (Math.round(h.at * (run.n - 1)) !== -g.i || g.front) continue;
        const a = lim((g.dist - (h.title ? 2.1 : 1.3)) / 1.1, 0, 1) * lim((19 - g.dist) / 4, 0, 1);
        if (h.title) board(h.title, g.zf, a, slim ? 0.98 : 1.18, slim ? 0.72 : 0.7, true);
        else if (h.slip) slip(h.slip, g.zf, a, g.i);
      }
    },
  });
}

/** Keeps the pictures either side of where you are, and lets the rest go. */
function tidy(k: number, melt: Melt | null) {
  const close = places.slice(Math.max(0, k - 1), k + 2),
    sheets = close.flatMap((p) => p.s.sheets ?? []);
  forget((key) => sheets.some((s) => key.startsWith(s)));
  if (melt) {
    const photos = close.flatMap((p) => p.s.photos ?? []);
    melt.keep(new Set([...photos, 'day', 'day-tall']));
    photos.forEach((p) => melt.tex(p));
  }
}
export const leave = (melt: Melt | null) => {
  if (shown < 0) return;
  shown = -1;
  forget(() => false);
  void melt;
};

/* ── the words ────────────────────────────────────────────────── */

type Line = {
  from: number;
  to: number;
  el: HTMLElement;
  o: number;
  /** needs the foot of the screen darkened */ dim: boolean;
};
let lines: Line[] = [];

/** Everything after the first door is kept back until it is open, from people listening as well as looking. */
export function keepBack(root: HTMLElement, shut: boolean) {
  root.querySelectorAll<HTMLElement>('[data-behind]').forEach((e) => (e.hidden = shut));
}
/** Writes the whole story into the page, in order, so it can also simply be read aloud. */
export function tell(root: HTMLElement) {
  root.innerHTML = '';
  lines = [];
  const place = (e: HTMLElement, from: number) => {
    if (from > DOORSTEP) e.dataset.behind = '';
    root.append(e);
  };
  const add = (a: number, s: Say) => {
    const p = document.createElement('p');
    p.className = ['line', s.ink === 'dark' && 'dark', s.low && 'low', s.big && 'big', s.pen && 'sr']
      .filter(Boolean)
      .join(' ');
    // keep "B-term" in one piece
    s.text.split(/(\S+-\S+)/).forEach((bit, i) => {
      if (!(i % 2)) {
        p.append(bit);
        return;
      }
      const b = document.createElement('span');
      b.className = 'nb';
      b.textContent = bit;
      p.append(b);
    });
    if (s.note) {
      const i = document.createElement('small');
      i.textContent = s.note;
      p.append(i);
    }
    place(p, a + s.from);
    if (!s.pen) lines.push({ from: a + s.from, to: a + s.to, el: p, o: 0, dim: !!s.low && s.ink !== 'dark' });
  };
  for (const p of places) {
    p.m.say.forEach((s) => add(p.a, s));
    if (!p.run) continue;
    p.run.r.say?.forEach((s) => add(p.run!.a, s));
    const hung = [...(p.run.r.posts ?? []), ...(p.run.r.hang ?? []).map((h) => h.title ?? h.slip!)];
    if (hung.length) {
      const q = document.createElement('p');
      q.className = 'sr';
      q.textContent = hung.map((h) => (/[.?!]$/.test(h) ? h : `${h}.`)).join(' ');
      place(q, p.run.a);
    }
  }
}
/** Fades the right line in. Returns how strongly the foot of the screen needs darkening. */
export function light(L: number) {
  let low = 0;
  for (const l of lines) {
    const o = Math.round(window4(L, l.from, l.from + 0.17, l.to - 0.15, l.to) * 100) / 100;
    if (o !== l.o) {
      l.o = o;
      l.el.style.opacity = String(o);
    }
    if (l.dim) low = Math.max(low, o);
  }
  return low;
}
/**
 * If the scrolling stopped while a line was fading, or in the short gap between
 * two lines, where to finish. `d` is the way it was going.
 */
export function rest(L: number, d: number): number | null {
  const l = lines.find((q) => L > q.from && L < q.to);
  if (l && L > l.from + 0.18 && L < l.to - 0.16) return null;
  if (d > 0) {
    const on = l && L <= l.from + 0.18 ? l : lines.find((q) => q.from >= L && q.from - L < 0.36);
    return on ? on.from + 0.2 : l ? l.to + 0.02 : null;
  }
  const on = l && L >= l.to - 0.16 ? l : lines.findLast((q) => q.to <= L && L - q.to < 0.36);
  return on ? on.to - 0.18 : l ? l.from - 0.02 : null;
}
/** The next place worth stopping, for the button that walks for you. */
export function next(L: number) {
  const l = lines
    .map((q) => (q.from + q.to) / 2)
    .sort((a, b) => a - b)
    .find((m) => m > L + 0.12);
  return l ?? LENGTH;
}
/** Where a memory begins and ends. */
export const at = (id: string): [number, number] => {
  const p = places.find((q) => q.m.id === id)!;
  return [p.a, p.b];
};
export const marks = () => places.map((p) => [p.m.id, p.a, p.b, p.run?.b ?? null]);
