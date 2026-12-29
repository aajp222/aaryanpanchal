/**
 * What moves behind every page except the homepage.
 *
 * It is the same walk. The page opens on a picture, the picture melts open as
 * you scroll, and behind it are the gates. Sheets of paper with the actual page
 * on them go by in front. At the end you come out of the gates and the sun is
 * there.
 *
 * Nothing on the page depends on this. If it can't start, the picture stays a
 * picture and the sheets are ordinary sheets.
 */
import { WorldKey, WORLDS } from '../walk/words';
import { pic } from '../walk/engine/art';
import { GAP, SkinName, tunnel, Writing } from '../walk/engine/gates';
import { createMelt } from '../walk/engine/melt';
import { aim, attach, cam, faces, lim, size, slim, sm, vanish } from '../walk/engine/stage';

/** Metres walked per screen of scrolling. */
const STRIDE = 6.4;
/** How far in front of the first gate you start. */
const START = 3.4;

export function start(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLCanvasElement>('.stage')!,
    glass = root.querySelector<HTMLCanvasElement>('.melt')!,
    end = root.querySelector<HTMLElement>('.end')!,
    words = root.querySelector<HTMLElement>('.open .words'),
    menu = root.querySelector<HTMLElement>('.menu')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    look = root.dataset.w as WorldKey,
    world = WORLDS[look],
    { wide, tall } = root.dataset,
    inset = 'inset' in root.dataset,
    dark = Number(root.dataset.night || 0),
    skin: SkinName = world.skin,
    watery = skin === 'sea';
  const ctl = new AbortController(),
    { signal } = ctl;
  attach(stage, root);
  const melt = createMelt(glass);

  let V = 1,
    X = 1,
    /** How much of the screen is really showing. A phone's own bars cover the rest until you scroll. */
    seen = 1,
    last = 0,
    gates = 8,
    marks: { from: number; to: number; posts: string[] }[] = [],
    dirty = true;
  const picture = () => (X <= V && tall ? tall : wide!);
  /** Where the camera is for a scroll position. You walk away from the start, reading the backs of the gates. */
  const zAt = (y: number) => START - (y / V) * STRIDE;

  function lay() {
    if (root.clientWidth !== X) seen = innerHeight;
    X = root.clientWidth;
    V = stage.clientHeight;
    size(X, V);
    melt?.size(X, V);
    const top = (e: HTMLElement) => e.getBoundingClientRect().top + scrollY;
    // the last gate goes by a little before the end fills the screen
    const out = Math.max(V * 1.1, top(end) - V * 0.55);
    gates = Math.max(6, Math.round(-zAt(out) / GAP));
    last = zAt(document.documentElement.scrollHeight - innerHeight);
    marks = [...root.querySelectorAll<HTMLElement>('[data-posts]')].map((e) => {
      const y = top(e);
      return { from: zAt(y - V * 0.7), to: zAt(y + e.offsetHeight - V * 0.5), posts: e.dataset.posts!.split('|') };
    });
    dirty = true;
  }

  /** What is painted on gate i: whatever the sheet beside it is about. */
  const say = (i: number): Writing => {
    if (i % 2) return null;
    const z = i * GAP + 4,
      m = marks.find((q) => z <= q.from && z > q.to);
    if (!m) return null;
    const line = m.posts[(-i / 2) % m.posts.length];
    return { line, title: m.posts[(-i / 2 + 1) % m.posts.length] };
  };

  let raf = 0,
    was = -1,
    drawn = 0,
    z = START,
    shown = true;
  function frame(ms: number) {
    raf = requestAnimationFrame(frame);
    const y = Math.max(0, scrollY),
      q = y / V,
      moving = Math.abs(y - was) > 0.3 || Math.abs(zAt(y) - z) > 0.004;
    // the opening picture floats and the sea moves. Anything else is only drawn when you move.
    const wait = q < 1 && melt ? 0 : watery && !still ? 50 : 1e9;
    if (!dirty && !moving && ms - drawn < wait) return;
    const dt = lim((ms - drawn) / 1000, 0.001, 0.1);
    drawn = ms;
    was = y;
    dirty = false;
    z += (zAt(y) - z) * (still ? 1 : 1 - Math.exp(-dt * 14));
    const t = still ? 3 : ms / 1000,
      free = sm((-z - (gates - 1) * GAP + 1.5) / Math.max(1, -last - (gates - 1) * GAP + 1.5)); // 0 in the gates, 1 out in the open
    cam.off = slim ? 0 : X * 0.25;
    cam.x = 0;
    cam.y = 1.5 + (still ? 0 : 0.02 * Math.sin(z * 5));
    cam.z = z;
    cam.yaw = Math.PI;
    cam.hor = V * (slim ? 0.4 : 0.47);
    aim(t);
    const hole = lim((q - 0.02) / 0.8, 0, 1);
    if (!(melt && hole <= 0 && melt.tex(picture()).ready))
      tunnel(skin, -(gates - 1), 0, { night: dark, say, sun: 1 + 0.5 * free, open: 30 });
    if (melt && hole < 1) {
      const o = melt.tex(picture());
      melt.clear(t);
      if (o.ready) {
        if (shown) {
          shown = false;
          root.classList.add('poured');
        }
        const f = inset ? Math.min(X * 0.44, seen * 0.37 * 1.4) : (X / 2) * 1.05;
        melt.pour({
          a: {
            o,
            x: X / 2,
            y: seen * (inset ? 0.46 : slim ? 0.44 : 0.5),
            w: f,
            h: inset ? f / (slim ? 0.92 : 1.42) : (seen / 2) * 1.05,
            p: 2.2,
          },
          idle: still ? 0 : world.idle,
          hole: hole > 0 ? [vanish(), cam.hor, sm(hole) * 3.1] : null,
        });
      }
      glass.hidden = false;
    } else glass.hidden = true;
    if (words) {
      const o = 1 - lim((q - 0.12) / 0.5, 0, 1);
      words.style.opacity = String(o);
      words.style.transform = o < 1 && !still ? `scale(${1 + Math.max(0, q - 0.12) * 0.22})` : '';
    }
  }

  /* ── the sheets fade in as you reach them ── */
  const sheets = [...root.querySelectorAll<HTMLElement>('.fade')];
  const watch = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        watch.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -9% 0px' },
  );
  sheets.forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight) s.classList.add('in');
    else watch.observe(s);
  });

  /* ── on a phone the menu steps aside while you read ── */
  let from = scrollY;
  const step = () => {
    const y = scrollY,
      d = y - from;
    if (Math.abs(d) < 24) return;
    from = y;
    const low = y + innerHeight > document.documentElement.scrollHeight - 160;
    menu.classList.toggle('away', d > 0 && y > innerHeight * 0.4 && !low);
  };
  addEventListener('scroll', step, { passive: true, signal });

  lay();
  z = zAt(scrollY);
  let rw = innerWidth,
    rt = 0;
  // the page grows when pictures and fonts arrive, or something on it opens
  const grow = new ResizeObserver(() => {
    clearTimeout(rt);
    rt = window.setTimeout(() => {
      if (innerWidth !== rw || Math.abs(stage.clientHeight - V) > 1) rw = innerWidth;
      lay();
    }, 80);
  });
  grow.observe(root);
  addEventListener('resize', () => grow.observe(root), { signal });

  for (const p of ['paper-day.jpg', 'paper-night.jpg', 'sun.webp', 'moon.webp', 'hills-day.webp', 'mist-day.webp']) {
    const i = pic(p);
    if (!i) setTimeout(() => (dirty = true), 700);
  }
  Promise.all(Object.values(faces).map((f) => document.fonts.load(`20px ${f}`)))
    .then(() => (dirty = true))
    .catch(() => 0);
  root.classList.add('ready');
  raf = requestAnimationFrame(frame);

  return () => {
    ctl.abort();
    cancelAnimationFrame(raf);
    watch.disconnect();
    grow.disconnect();
    clearTimeout(rt);
    melt?.free();
    root.classList.remove('ready', 'poured');
  };
}
