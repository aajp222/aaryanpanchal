/**
 * The homepage's engine. Scroll position goes in, pictures come out.
 *
 * The page opens in the middle, on one sentence. Down the page is the work:
 * a tunnel of gates with photos hanging in it. Up the page is the life walk.
 * Scroll back the other way in the tunnel and you turn round, and the poems are
 * on the backs of the gates.
 *
 * `start` wires everything up and returns a function that takes it all down
 * again, because Next.js moves between pages without reloading.
 */
import { MENU, POEMS, Stop, World, WorldKey, WORLDS } from '../words';
import { off, pic } from './art';
import { GAP, tunnel, board, Writing } from './gates';
import * as life from './life';
import { createLock, opened } from './lock';
import { createMelt, Side, Tex } from './melt';
import { hop } from './sughad';
import { aim, attach, c, cam, F, faces, lim, mix, pj, size, slim, sm } from './stage';

/** Screens of scrolling it takes to walk back from the sentence to the first door. */
const BACK = 3.6;
/** Distance between you and a photo you have stopped at. */
const ARM = 3.2;
/** The countdown: where the board for age 20 hangs, and metres per year. */
const AGE0 = -5.2,
  YEAR = 1.9,
  BIRTH = AGE0 - 20.4 * YEAR;

type Placed = Stop & { z: number; y0: number; y1: number };
type StopEl = { el: HTMLElement; view: HTMLElement; strip: HTMLElement; num: HTMLElement; o: number };

export function start(root: HTMLElement): () => void {
  const $ = <T extends HTMLElement>(s: string, e: ParentNode = root) => e.querySelector<T>(s)!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctl = new AbortController(),
    { signal } = ctl;
  const on = <K extends keyof WindowEventMap>(
    k: K,
    f: (e: WindowEventMap[K]) => void,
    o: AddEventListenerOptions = {},
  ) => window.addEventListener(k, f, { ...o, signal });
  attach($<HTMLCanvasElement>('#stage'), root);
  cam.off = 0;
  const melt = createMelt($<HTMLCanvasElement>('#melt'));

  /* ── time: the sentence knows what time it is, and you can drag it ── */
  let shift = 0;
  const mins = () => {
    const d = new Date();
    return (((d.getHours() * 60 + d.getMinutes() + shift) % 1440) + 1440) % 1440;
  };
  const clock = () => {
    const m = Math.floor(mins()),
      h = (m / 60) | 0;
    return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };
  const byHour = (): WorldKey => {
    const h = mins() / 60;
    return h < 5 ? 'music' : h < 11 ? 'crab' : h < 16 ? 'build' : h < 19 ? 'photo' : h < 22 ? 'poem' : 'music';
  };
  const nightNow = () => {
    const h = mins() / 60;
    return h < 12 ? 1 - sm((h - 5) / 2) : sm((h - 16.5) / 2.2);
  };

  /* ── the sentence ── */
  const phrase = ([k, label]: [WorldKey, string], end = '') =>
    `<span class="nb"><button type="button" data-go="${k}">${label}</button>${end}</span>`;
  const sentence = () =>
    `<span class="a"><span class="b">It’s <span class="nb"><button type="button" class="t" aria-label="Time. Drag to change it.">${clock()}</button>.</span> I’m <span class="nb"><button type="button" data-life aria-label="Aaryan. Walk back through his life.">Aaryan</button>.</span> I ${phrase(MENU[0], ',')} ${phrase(MENU[1], ',')} ${phrase(MENU[2], ',')} ${phrase(MENU[3])} and once spent a term ${phrase(MENU[4], '.')}</span></span>`;
  const sayA = $('#sayA'),
    sayB = $('#sayB'),
    bar = $('#line'),
    road = $('#road'),
    veil = $('#veil');
  const dress = (el: HTMLElement, w: WorldKey) => {
    el.dataset.w = w;
    el.innerHTML = sentence();
  };
  bar.innerHTML = `<span class="w">I’m <button type="button" data-life><span>Aaryan</span></button>. </span>I ${MENU.map(([k, l], i) => `${i === 4 ? '<span class="w"> and once spent a term </span><span class="n">, </span>' : ''}<button type="button" data-go="${k}"><span>${l}</span></button>${i === 4 ? '.' : i === 3 ? '' : ', '}`).join('')}`;

  /* ── the first door. While it is shut the page simply ends there, so there is nothing to push against ── */
  let shut = !opened(),
    seeking = false;
  const reach = () => (shut ? life.DOORSTEP : life.LENGTH);
  const lock = createLock($<HTMLFormElement>('#lock'), signal, {
    open() {
      const L = (HOME - scrollY) / V - BACK;
      shut = false;
      life.keepBack(tale, false);
      lay();
      jump(HOME - (BACK + L) * V);
      lock.show(false);
      toLife(life.DOORSTEP + 1.02, 4400);
    },
    /** Walks you to the gate with the word on it, and turns you round to read it. */
    seek() {
      const want = lock.line();
      const back = slim ? 3.65 : 3.3, // close enough to read, far enough to fit
        far = keys[keys.length - 1][1];
      let i = 3;
      while (poem(i)?.line !== want && (i + 1) * GAP + back < far) i++;
      const to = i * GAP + back;
      fade(() => {
        jump(yAt(to));
        z = to;
        out = true;
        yaw = Math.PI;
        seeking = true;
      });
    },
  });

  /* ── the road: the past above, the sentence in the middle, work below ── */
  const asked = location.hash.slice(1);
  let key: WorldKey = asked in WORLDS ? (asked as WorldKey) : byHour(),
    world: World = WORLDS[key],
    stops: Placed[] = [];
  let V = innerHeight,
    X = innerWidth,
    HOME = 0,
    foot = 0,
    keys: [number, number][] = [],
    seq: Writing[] = [],
    gatesN = 40;
  let z = -1,
    yaw = 0,
    out = false,
    acc = 0,
    lastY = 0,
    night = nightNow(),
    pause = 0,
    active = -1,
    hold = 0,
    rest = 0,
    beat = 0;
  let S: number[] = [],
    stopEls: StopEl[] = [];
  let drop: { k: WorldKey; x: number; y: number; t: number; enter?: boolean } | null = null,
    ride: { from: number; to: number; ms: number; t: number } | null = null;

  function build() {
    stops = world.stops.map((s) => ({ ...s, z: 0, y0: 0, y1: 0 }));
    const chev = (d: string) =>
      `<svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="${d}"/></svg>`;
    road.innerHTML = stops
      .map(
        (s, k) =>
          `<section class="stop${s.shots.length > 1 ? ' many' : ''}" data-k="${k}"><div class="view"><div class="strip" ${s.shots.length > 1 ? 'tabindex="0" role="group" aria-label="Photos. Left and right arrow keys."' : ''}>${s.shots
            .map((p) => {
              const act = p.href
                ? `<a class="go" href="${p.href}">${p.act}</a>`
                : p.act
                  ? `<button type="button" class="go" data-song>${p.act}</button>`
                  : s.last
                    ? '<button type="button" class="go" data-home>Walk back</button>'
                    : '';
              return `<div class="pane">${melt ? '' : `<img alt="" src="/walk/${p.pic}.jpg">`}<div class="txt" data-w="${key}"><h2><span class="a"><span class="b">${p.title}</span></span></h2>${p.text ? `<p>${s.last ? `<a href="mailto:${p.text}">${p.text}</a>` : p.text}</p>` : ''}${act}</div></div>`;
            })
            .join(
              '',
            )}</div><div class="step"><span>1 of ${s.shots.length}</span><button type="button" data-by="-1" aria-label="Previous photo">${chev('M13.5 4 6.5 11l7 7')}</button><button type="button" data-by="1" aria-label="Next photo">${chev('m8.5 4 7 7-7 7')}</button></div></div></section>`,
      )
      .join('');
    stopEls = [...road.children].map((e) => {
      const el = e as HTMLElement;
      return { el, view: $('.view', el), strip: $('.strip', el), num: $('.step span', el), o: -1 };
    });
    S = stops.map(() => 0);
    active = -1;
    stopEls.forEach((e, k) => {
      e.strip.addEventListener(
        'scroll',
        () => {
          S[k] = e.strip.scrollLeft / e.strip.clientWidth;
          e.num.textContent = `${Math.round(S[k]) + 1} of ${stops[k].shots.length}`;
        },
        { passive: true },
      );
      drag(e.strip);
    });
    seq = [];
    for (const n of world.poems) {
      POEMS[n].forEach((line) => seq.push({ line, title: n }));
      seq.push(null);
    }
    bar
      .querySelectorAll<HTMLElement>('[data-go]')
      .forEach((b) => b.setAttribute('aria-current', String(b.dataset.go === key)));
  }
  function lay() {
    V = innerHeight;
    X = innerWidth;
    size(X, V);
    melt?.size(X, V);
    HOME = Math.round((BACK + reach()) * V);
    let y = HOME + V;
    keys = [
      [HOME, -1],
      [y, 1.3],
    ];
    stops.forEach((s, k) => {
      s.z = (15 + k * 17) * GAP - 0.47;
      y += 1.35 * V;
      s.y0 = y;
      keys.push([y, s.z - ARM]);
      y += (s.last ? 0.3 : 0.85) * V;
      s.y1 = y;
      keys.push([y, s.z - ARM * 0.9]);
      if (k < stops.length - 1) {
        y += 0.6 * V;
        keys.push([y, s.z + 0.9]);
      }
      const e = stopEls[k].el.style;
      e.top = `${s.y0}px`;
      e.height = `${s.y1 - s.y0 + V}px`;
    });
    foot = y;
    gatesN = Math.ceil((stops[stops.length - 1].z + 26) / GAP);
    road.style.height = `${foot + V}px`;
    const at = tags[backdrop(world)];
    if (at) {
      // the picture covers the screen with a little to spare, so its edges can float
      const box = X / V,
        [w, h] = at[3] > box ? [V * 1.05 * at[3], V * 1.05] : [X * 1.05, (X * 1.05) / at[3]],
        r = Math.max(46, at[2] * w);
      spot.style.cssText = `left:${X / 2 + (at[0] - 0.5) * w - r / 2}px;top:${V / 2 + (at[1] - 0.5) * h - r / 2}px;width:${r}px;height:${r}px`;
    }
  }
  /** Where you stand in the tunnel for a scroll position. */
  const zAt = (y: number) => {
    if (y < HOME) {
      const u = (HOME - y) / V;
      return u < 1 ? mix(-1, -3.2, u) : mix(-3.2, BIRTH, lim((u - 1) / (BACK - 1), 0, 1));
    }
    for (let i = 1; i < keys.length; i++)
      if (y <= keys[i][0]) {
        const [a, p] = keys[i - 1],
          [b, q] = keys[i];
        return mix(p, q, (y - a) / (b - a));
      }
    return keys[keys.length - 1][1];
  };

  /** The scroll position that puts you at z in the tunnel. */
  const yAt = (at: number) => {
    for (let i = 1; i < keys.length; i++) {
      const [a, p] = keys[i - 1],
        [b, q] = keys[i];
      if (at >= p && at <= q && q > p) return mix(a, b, (at - p) / (q - p));
    }
    return foot;
  };

  /* ── moving ── */
  const jump = (y: number) => {
    scrollTo({ top: y, behavior: 'instant' });
    lastY = scrollY;
  };
  const glide = (to: number, ms?: number) => {
    if (still) {
      jump(to);
      return;
    }
    const from = scrollY;
    ride = { from, to, ms: ms || lim((Math.abs(to - from) / V) * 900, 1500, 15000), t: 0 };
  };
  /** Out, somewhere else, and in again. */
  const fade = (then: () => void) => {
    ride = null;
    veil.classList.add('on');
    setTimeout(() => {
      if (signal.aborted) return;
      then();
      setTimeout(() => veil.classList.remove('on'), 90);
    }, 380);
  };
  /** A short trip is walked. A long one fades out and in again, instead of racing through everything between. */
  const travel = (to: number, ms?: number) => {
    if (still || Math.abs(to - scrollY) < 5.5 * V) {
      glide(to, ms);
      return;
    }
    fade(() => {
      jump(to);
      out = to < HOME;
    });
  };
  const toLife = (L: number, ms?: number) => travel(HOME - (BACK + L) * V, ms);
  for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const)
    on(
      e,
      (ev) => {
        if (ride && !(ev.type === 'keydown' && (ev as KeyboardEvent).key === 'Tab')) ride = null;
      },
      { passive: true, capture: true },
    );
  // coming back to the sentence is a full stop: it takes a second push to carry on past it
  on(
    'wheel',
    (e) => {
      if (pause) {
        e.preventDefault();
        pause = performance.now() + 140;
      }
    },
    { passive: false },
  );
  const page = document.documentElement;
  let halted = 0;
  const halt = (ms = 260) => {
    pause = performance.now() + ms;
    page.style.overflow = 'hidden';
    jump(HOME);
    clearTimeout(halted);
    halted = window.setTimeout(() => {
      page.style.overflow = '';
      jump(HOME);
    }, ms - 20);
  };
  let moved = 0,
    finger = 0,
    went = 0;
  on(
    'scroll',
    () => {
      const y = scrollY,
        d = y - lastY;
      if (!d) return;
      if (!ride) {
        moved = performance.now();
        went = Math.sign(d);
      }
      if (!ride && !pause && !drop && ((lastY > HOME + 8 && y < HOME - 1) || (lastY < HOME - 8 && y > HOME + 1))) {
        halt();
        return;
      }
      acc = Math.sign(acc) === Math.sign(d) ? acc + d : d;
      lastY = y;
      const th = active >= 0 ? V * 0.26 : Math.min(90, V * 0.12);
      if (y > HOME + 6) {
        if (acc < -th) out = true;
        else if (acc > 36) out = false;
      } else if (y < HOME - 6) {
        if (acc > th) out = false;
        else if (acc < -20) out = true;
      }
    },
    { passive: true },
  );
  on(
    'touchstart',
    () => {
      finger = 1;
    },
    { passive: true },
  );
  for (const n of ['touchend', 'touchcancel'] as const)
    on(
      n,
      (e) => {
        finger = e.touches.length;
        moved = performance.now();
      },
      { passive: true },
    );
  /** When the scrolling stops close to something, finish the last few steps. */
  function settle(ms: number) {
    if (ride || drop || pause || finger || !went || ms - moved < 190 || lock.busy()) return;
    const y = scrollY,
      d = went;
    went = 0;
    if (Math.abs(y - HOME) < V * 0.3) {
      if (Math.abs(y - HOME) > 1 && Math.sign(y - HOME) !== d) glide(HOME, 480);
      return;
    }
    if (y < HOME) {
      const L = (HOME - y) / V - BACK;
      if (shut && L > life.DOORSTEP - 0.34) {
        // close to the shut door, the last few steps are the ones up to it
        if (d < 0 && L < life.DOORSTEP - 0.01) glide(HOME - (BACK + life.DOORSTEP) * V, 480);
        return;
      }
      const at = life.rest(L, -d);
      if (at !== null) glide(HOME - (BACK + at) * V, 620);
      return;
    }
    if (d > 0) for (const s of stops) if (y > s.y0 - V * 0.5 && y < s.y0) glide(s.y0 + 6, 620);
  }

  const backdrop = (w: World) => (w.tall && X <= V ? `${w.bg}-tall` : (w.wide ?? w.bg));
  /** Where the crab holds its tag in each picture: centre across, centre down, size, and the picture's shape. */
  const tags: Record<string, [number, number, number, number]> = {
    day: [0.6635, 0.448, 0.075, 1.6],
    'day-tall': [0.325, 0.778, 0.12, 1 / 1.75],
    blue: [0.849, 0.424, 0.075, 1.6],
    'blue-tall': [0.698, 0.722, 0.13, 1 / 1.75],
    'red-wide': [0.6405, 0.39, 0.07, 1.6],
    'red-tall': [0.41, 0.642, 0.11, 1 / 1.75],
  };
  /** Tapping a phrase: its look grows out of the word. Tapping the one you are in walks you in. */
  async function go(k: WorldKey, x: number, y: number, enter?: boolean) {
    if (drop) return;
    if (k === key) {
      glide(stops[0].y0 + V * 0.06, scrollY > HOME - 4 && scrollY < HOME + V * 0.4 ? 3600 : undefined);
      return;
    }
    drop = { k, x, y, t: -1, enter };
    dress(sayB, k);
    sayB.style.clipPath = 'circle(0px)';
    sayB.hidden = false;
    hint.style.opacity = '0';
    if (melt) await Promise.race([melt.tex(backdrop(WORLDS[k])).wait, new Promise((r) => setTimeout(r, 1500))]);
    if (drop) drop.t = still ? 0.999 : 0;
  }
  function enterWorld(k: WorldKey, walkIn = false) {
    key = k;
    world = WORLDS[key];
    dress(sayA, key);
    lock.dress(key);
    sayA.style.mask = sayA.style.webkitMask = '';
    sayB.hidden = true;
    sayB.style.opacity = '';
    z = -1;
    yaw = 0;
    out = false;
    hold = 0;
    build();
    lay();
    jump(HOME);
    drop = null;
    melt?.keep(new Set([backdrop(world), 'notebook', ...stops[0].shots.slice(0, 2).map((p) => p.pic)]));
    if (walkIn) glide(stops[0].y0 + V * 0.06, 3600);
  }
  root.addEventListener(
    'click',
    (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (tagged && e.target === deepEl) tagged = false;
      if (!b) return;
      if (b.dataset.go) {
        const r = b.getBoundingClientRect();
        go(b.dataset.go as WorldKey, r.left + r.width / 2, r.top + r.height / 2, bar.contains(b));
      } else if ('life' in b.dataset) toLife(0.2, 6400);
      else if (b.dataset.by) {
        const s = $('.strip', b.closest('.view')!);
        s.scrollBy({ left: +b.dataset.by * s.clientWidth, behavior: still ? 'instant' : 'smooth' });
      } else if ('song' in b.dataset || b.id === 'song') song();
      else if ('home' in b.dataset || b.id === 'now') travel(HOME);
      else if (b.id === 'onward') {
        if (seeking) {
          seeking = false;
          toLife(life.DOORSTEP);
          return;
        }
        const L = (HOME - scrollY) / V - BACK,
          to = Math.min(life.next(L), reach());
        toLife(to, lim((to - L) * 1500, 1200, 4200));
      } else if (b.id === 'spot') {
        tagged = true;
      } else if (b.id === 'mail') travel(stops[stops.length - 1].y0 + V * 0.1);
    },
    { signal },
  );
  on('pointerdown', (e) => {
    const L = (HOME - scrollY) / V - BACK,
      up = life.at('slide');
    if (L > up[0] + 0.6 && L < up[1] - 0.5 && !(e.target as HTMLElement).closest('button,a')) hop();
  });
  on('keydown', (e) => {
    if (e.key === 'Escape') tagged = false;
    const by = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!by || !(e.target instanceof HTMLElement)) return;
    if (e.target.classList.contains('t')) {
      shift += by * 30;
      tick(true);
      return;
    }
    if (active < 0) return;
    e.preventDefault();
    const s = stopEls[active].strip;
    s.scrollTo({ left: (Math.round(S[active]) + by) * s.clientWidth, behavior: still ? 'instant' : 'smooth' });
  });
  /** Pulling a row of photos sideways with a mouse. */
  function drag(s: HTMLElement) {
    let g: { x: number; l: number } | null = null;
    s.addEventListener('pointerdown', (e) => {
      if (
        e.pointerType !== 'mouse' ||
        e.button ||
        (e.target as HTMLElement).closest('a,button') ||
        s.childElementCount < 2
      )
        return;
      g = { x: e.clientX, l: s.scrollLeft };
      s.classList.add('held');
      s.setPointerCapture(e.pointerId);
    });
    s.addEventListener('pointermove', (e) => {
      if (g) s.scrollLeft = g.l - (e.clientX - g.x) * 1.25;
    });
    const up = (e: PointerEvent) => {
      if (!g) return;
      const d = e.clientX - g.x,
        i = Math.round(g.l / s.clientWidth) - (Math.abs(d) > 50 ? Math.sign(d) : 0);
      g = null;
      s.scrollTo({ left: i * s.clientWidth, behavior: 'smooth' });
      setTimeout(() => g || s.classList.remove('held'), 600);
    };
    s.addEventListener('pointerup', up);
    s.addEventListener('pointercancel', up);
  }
  // dragging the time moves the sun, and the look follows the hour
  let held: { x: number; s: number; on: boolean } | null = null;
  root.addEventListener(
    'pointerdown',
    (e) => {
      if ((e.target as HTMLElement).closest('.t')) held = { x: e.clientX, s: shift, on: false };
    },
    { signal },
  );
  on('pointermove', (e) => {
    if (!held) return;
    const d = e.clientX - held.x;
    if (!held.on && Math.abs(d) < 6) return;
    held.on = true;
    shift = held.s + Math.round(d * 2.4);
    tick(true, e.clientX, e.clientY);
  });
  for (const n of ['pointerup', 'pointercancel'] as const)
    on(n, () => {
      if (held?.on) tick(true);
      held = null;
    });
  function tick(follow = false, x?: number, y?: number) {
    const now = clock();
    root.querySelectorAll('.say .t').forEach((b) => {
      if (b.textContent !== now) b.textContent = now;
    });
    if (follow && !drop && scrollY === HOME && byHour() !== key) {
      const r = $('.t', sayA).getBoundingClientRect();
      go(byHour(), x ?? r.left + r.width / 2, y ?? r.top + r.height / 2);
    }
  }
  const ticking = setInterval(tick, 5000);

  /* ── the song ── */
  let ac: AudioContext | null = null,
    an: AnalyserNode | null = null,
    buf: AudioBuffer | null = null,
    src: AudioBufferSourceNode | null = null,
    playing = false,
    from = 0,
    since = 0;
  const lv = new Uint8Array(64),
    songBtn = $('#song');
  async function song() {
    try {
      if (!ac) {
        ac = new AudioContext();
        an = ac.createAnalyser();
        an.fftSize = 128;
        an.smoothingTimeConstant = 0.72;
        an.connect(ac.destination);
      }
      await ac.resume();
      if (playing) {
        from = (from + ac.currentTime - since) % buf!.duration;
        src!.stop();
        playing = false;
      } else {
        songBtn.hidden = false;
        songBtn.textContent = 'Loading';
        buf ??= await ac.decodeAudioData(await (await fetch('/walk/dial-tone.mp3')).arrayBuffer());
        src = ac.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        src.connect(an!);
        src.start(0, from);
        since = ac.currentTime;
        playing = true;
      }
    } catch (e) {
      console.warn('song', e);
      songBtn.textContent = 'Song unavailable';
      return;
    }
    songBtn.hidden = false;
    songBtn.textContent = playing ? 'Pause song' : 'Play song';
    root.querySelectorAll('[data-song]').forEach((b) => {
      b.textContent = playing ? 'Pause' : 'Play the chorus';
    });
  }

  /* ── the backs of the photos, with handwriting ── */
  const WIDE = ['king', 'held', 'red', 'game', 'drone', 'stow'];
  const backOf = (s: Stop, k: number): Tex =>
    melt!.tex(
      `back:${key}:${k}`,
      (async () => {
        await document.fonts.load(`60px ${faces.pen}`).catch(() => 0);
        const w = 760,
          h = WIDE.includes(s.shots[0].pic) ? 540 : 900;
        return off(w, h, (g) => {
          g.fillStyle = '#efe9dc';
          g.fillRect(0, 0, w, h);
          g.fillStyle = '#0000000a';
          for (let i = 0; i < 900; i++) g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 16, 1);
          g.strokeStyle = '#cfc6b2';
          g.lineWidth = 2;
          g.strokeRect(22, 22, w - 44, h - 44);
          g.translate(w / 2, h * 0.46);
          g.rotate(-0.07);
          g.fillStyle = '#20325e';
          g.textAlign = 'center';
          let px = 104,
            lines: string[] = [];
          for (; px > 50; px -= 6) {
            g.font = `${px}px ${faces.pen}`;
            lines = [''];
            for (const word of s.back.split(' ')) {
              const t = `${lines[lines.length - 1]} ${word}`.trim();
              if (g.measureText(t).width > w - 130) lines.push(word);
              else lines[lines.length - 1] = t;
            }
            if (lines.length * px * 0.86 < h - 190 && lines.every((l) => g.measureText(l).width < w - 110)) break;
          }
          lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * px * 0.86 + px * 0.25));
        });
      })(),
    );

  /* ── every frame ── */
  const fit = (o: Tex): [number, number] => {
    const q = lim(o.a, slim ? 0.74 : 0.62, slim ? 1.12 : 1.5),
      w = Math.min(X * (slim ? 0.8 : 0.6), V * (slim ? 0.5 : 0.64) * q);
    return [w / 2, w / q / 2];
  };
  const poem = (i: number): Writing => (i < 0 ? null : seq[(gatesN - 1 - i) % seq.length]);
  const hint = $('#hint'),
    tale = $('#tale'),
    foots = $('#foot'),
    deepEl = $('#deep'),
    nowBtn = $('#now'),
    onward = $('#onward'),
    spot = $('#spot');
  let tagged = false;
  life.tell(tale);
  life.keepBack(tale, shut);
  let prev = 0,
    raf = 0;
  function frame(ms: number) {
    raf = requestAnimationFrame(frame); // first, so one bad frame can never stop the walk
    const dt = lim((ms - prev) / 1000, 0.001, 0.1),
      t = still ? 3 : ms / 1000;
    prev = ms;
    if (pause && ms > pause) pause = 0;
    settle(ms);
    if (ride) {
      ride.t += (dt * 1000) / ride.ms;
      const k = Math.min(1, ride.t),
        e = ride.ms > 6000 ? k : k * k * (3 - 2 * k);
      scrollTo({ top: mix(ride.from, ride.to, e), behavior: 'instant' });
      if (k >= 1) ride = null;
    }
    // A phone nudges the page to make room for its keyboard. That isn't walking, so the door stays put, unless you really leave.
    const typing = shut && lock.busy();
    if (typing && scrollY > V * 0.4) lock.show(false);
    const y = typing && scrollY <= V * 0.4 ? 0 : scrollY,
      q = (y - HOME) / V,
      u = -q,
      L = u - BACK,
      inPast = q < -0.01;
    // the walk ends where it began
    if (L > life.LENGTH - 0.03 && !drop && !pause) {
      enterWorld('crab');
      halt(520);
      return;
    }
    z += (zAt(y) - z) * (still ? 1 : 1 - Math.exp(-dt * 13));
    if (Math.abs(q) < 0.002) z = -1;
    if (Math.abs(q) < 0.004) out = false;
    const ty = out ? Math.PI + (slim ? 0.2 : 0.05) * (inPast ? 0 : 1) : 0;
    yaw += (ty - yaw) * (still ? 1 : 1 - Math.exp(-dt * 7));
    if (Math.abs(ty - yaw) < 0.003) yaw = ty;
    if (inPast && ((u < 0.5 && out) || L > -0.6)) yaw = Math.PI;
    // going back, days and nights go by
    const flicker = 0.5 - 0.5 * Math.cos((z - AGE0) * 0.36),
      pastNight = mix(flicker * lim((-z - 3) / 3, 0, 1), 1, sm((L + 1) / 0.7));
    night += ((inPast ? pastNight : nightNow()) - night) * (1 - Math.exp(-dt * 5));
    if (playing && an) {
      an.getByteFrequencyData(lv);
      const b = (lv[1] + lv[2] + lv[3]) / 765;
      beat += (lim((b - 0.42) * 2.4, 0, 1) - beat) * (b > beat ? 0.6 : 0.16);
    } else beat *= 0.92;
    const fin = lim(Math.cos(yaw) * 1.7 - 0.7, 0, 1),
      hor = V * (slim ? 0.4 : 0.47);

    let near = 99;
    for (const s of stops) near = Math.min(near, Math.abs(s.z - z));
    if (inPast) near = Math.max(0, z - BIRTH) * 0.4;
    cam.x = (slim ? -0.16 : -0.55) * sm((near - ARM) / 4);
    cam.y = 1.5 + (still ? 0 : 0.022 * Math.sin(z * 5));
    cam.z = z;
    cam.yaw = yaw;
    cam.hor = hor;
    aim(t);

    // the tunnel, skipped whenever something covers it completely
    let cover = Math.abs(q) < 0.05 && !drop;
    const front: { s: Placed; k: number; d: number; r: number; ho: number }[] = [];
    if (!inPast && melt)
      for (let k = stops.length - 1; k >= 0; k--) {
        const s = stops[k],
          d = s.z - z;
        if (d > 0.25 && d < 26) {
          const r = lim(1 - (d - ARM * 1.02) / (ARM * 1.5), 0, 1),
            ho = lim((ARM * 0.86 - d) / (ARM * 0.62), 0, 1);
          front.push({ s, k, d, r, ho });
          if (r === 1 && ho === 0 && fin === 1) cover = true;
        }
      }
    if (melt) melt.clear(t);
    if (cover && melt && !drop && Math.abs(q) < 0.05 && !melt.tex(backdrop(world)).ready) {
      c.fillStyle = world.tone;
      c.fillRect(0, 0, X, V);
    }
    if (!cover) {
      if (inPast) {
        const years = (bare: boolean) =>
          tunnel('gate', Math.ceil(BIRTH / GAP), 6, {
            night,
            bare,
            haze: life.haze(night),
            hang: (g) => {
              const a = 20 + (g.z - AGE0) / YEAR,
                n = Math.round(a);
              if (!g.front && Math.abs(a - n) < GAP / YEAR / 2 && n > 0 && n <= 20 && g.dist < 12)
                board(
                  String(n),
                  g.zf,
                  lim((12 - g.dist) / 3, 0, 1) * lim(g.dist - 2.2, 0, 1),
                  slim ? 0.36 : 0.5,
                  slim ? 0.54 : 0.75,
                );
            },
          });
        if (L < -0.56) {
          life.open(night, life.tunnelSun(night));
          years(true);
        } else life.draw(L, melt, dt, L < 0.06 ? years : undefined);
      } else
        tunnel(world.skin, -16, gatesN, {
          night: world.bg === 'night' ? 1 : world.bg === 'day' ? 0 : night,
          say: poem,
          beat: playing ? beat : 0,
        });
    }
    if (!inPast) life.leave(melt);

    const back = (
      w: World,
      extra: { hole?: [number, number, number] | null; drop?: [number, number, number]; alpha?: number },
    ) => {
      const o = melt!.tex(backdrop(w));
      if (!o.ready) return;
      const f = w.inset ? Math.min(X * 0.44, V * 0.37 * 1.4) : (X / 2) * 1.05;
      melt!.pour({
        a: {
          o,
          x: X / 2,
          y: V * (w.inset ? 0.46 : 0.5),
          w: f,
          h: w.inset ? f / (slim ? 0.92 : 1.42) : (V / 2) * 1.05,
          p: 2.2,
        },
        idle: still ? 0 : w.idle,
        beat,
        ...extra,
      });
    };
    const home = inPast ? sm((L - (life.LENGTH - 0.72)) / 0.55) : 0; // the end of the life walk is the sentence again
    if (melt) {
      if (!inPast) {
        for (const { s, k, d, r, ho } of front) {
          if (fin <= 0) continue;
          const at = pj(0, 1.62, s.z);
          if (!at) continue;
          const i = lim(Math.floor(S[k] + 0.001), 0, s.shots.length - 1),
            fr = lim(S[k] - i, 0, 1),
            A = melt.tex(s.shots[i].pic);
          if (!A.ready) continue;
          const B = i + 1 < s.shots.length && r > 0.3 ? melt.tex(s.shots[i + 1].pic) : null,
            g = ARM / at[2],
            kk = sm(r) * fin,
            px = mix(at[0], X / 2, kk),
            py = mix(at[1], V * (slim ? 0.37 : 0.42), kk);
          const ma = sm(fr * 1.7),
            mb = sm((1 - fr) * 1.7),
            fa = fit(A),
            za = g * (1 - 0.42 * ma),
            fb = B?.ready ? fit(B) : null,
            zb = g * (1 - 0.42 * mb);
          const b: Side | null = fb && {
            o: B!,
            x: px + (1 - fr) * X,
            y: py,
            w: fb[0] * zb,
            h: fb[1] * zb,
            m: mb,
            p: i * 2.17 + k + 2.77,
          };
          melt.pour({
            a: { o: A, x: px - fr * X, y: py, w: fa[0] * za, h: fa[1] * za, m: ma, p: i * 2.17 + k + 0.6 },
            b,
            edge: px - fr * X + X / 2,
            wob: sm(Math.min(1, Math.min(fr, 1 - fr) * 2.4)),
            reach: r >= 1 && fin === 1 ? 99 : (r * fin) ** 1.8 * 11,
            hole: ho > 0 ? [px, py, sm(ho) * 2.7] : null,
            alpha: lim((26 - d) / 6, 0, 1) * Math.min(1, fin * 2),
            frame: Math.max(1.5, fa[0] * g * 0.05) * lim(1 - r * 5, 0, 1),
            beat,
          });
        }
        // looking for a word on a gate, the backs of the photos would only be in the way
        if (fin < 1 && !seeking)
          stops.forEach((s, k) => {
            const d = z - s.z;
            if (d < 0.4 || d > 17) return;
            const o = backOf(s, k),
              at = pj(0, 1.6, s.z);
            if (!at || !o.ready) return;
            const f = fit(o),
              g = (ARM / at[2]) * 0.86;
            melt.pour({
              a: { o, x: at[0], y: at[1], w: f[0] * g, h: f[1] * g },
              reach: 0,
              alpha: (1 - fin) * lim((d - 0.5) / 1.3, 0, 1) * lim((17 - d) / 5, 0, 1),
            });
          });
        const want = front[front.length - 1];
        if (want && want.d < 24) for (const p of want.s.shots.slice(0, 2)) melt.tex(p.pic);
        if (active >= 0) {
          const p = stops[active].shots,
            i = Math.round(S[active]);
          for (const j of [i - 1, i, i + 1, i + 2]) if (p[j]) melt.tex(p[j].pic);
        }
      } else if (L < 0) notebook(y, dt);
      const h = lim((Math.abs(q) - 0.05) / 0.85, 0, 1);
      if (h < 1) back(world, { hole: h > 0 ? [X / 2, hor, sm(h) * 2.9] : null });
      if (home > 0) back(WORLDS.crab, { alpha: home });
      if (drop && drop.t >= 0) {
        drop.t += dt / (still ? 0.01 : 1.15);
        const e = sm(drop.t),
          r = e * Math.hypot(Math.max(drop.x, X - drop.x), Math.max(drop.y, V - drop.y)) * 1.45;
        back(WORLDS[drop.k], { drop: [drop.x, drop.y, Math.max(0.001, r / (V / 2))] });
        sayB.style.clipPath = `circle(${r * 0.96}px at ${drop.x}px ${drop.y}px)`;
        sayA.style.webkitMask =
          sayA.style.mask = `radial-gradient(circle at ${drop.x}px ${drop.y}px,#0000 ${r * 0.95}px,#000 ${r * 0.97}px)`;
        if (drop.t >= 1) enterWorld(drop.k, drop.enter);
      }
    } else if (drop && drop.t >= 0) enterWorld(drop.k, drop.enter);

    // words on top
    const so = 1 - lim((Math.abs(q) - 0.03) / 0.34, 0, 1);
    sayA.style.opacity = String(so);
    sayA.style.visibility = so > 0 ? '' : 'hidden';
    sayA.style.transform = so < 1 && !still ? `scale(${1 + Math.abs(q) * 0.7})` : '';
    hint.style.opacity = String(drop ? 0 : 1 - lim(Math.abs(q) * 9, 0, 1));
    if (home > 0) {
      if (sayB.hidden) {
        dress(sayB, 'crab');
        sayB.style.clipPath = '';
        sayB.hidden = false;
      }
      sayB.style.opacity = String(sm((home - 0.3) / 0.7));
    } else if (!drop && !sayB.hidden) {
      sayB.hidden = true;
      sayB.style.opacity = '';
    }
    bar.classList.toggle('on', q > 0.5 && !drop);
    nowBtn.hidden = q > -0.6 || home > 0.2;
    // at the shut door there is only the question
    const asking = shut && L > life.DOORSTEP - 0.12;
    lock.show(asking && !ride);
    if (inPast) seeking = false;
    onward.hidden = asking || !(seeking || (L > -0.7 && home < 0.2));
    onward.classList.toggle('high', seeking);
    const say = seeking ? 'Back to the door' : 'Keep walking';
    if (onward.textContent !== say) onward.textContent = say;
    active = -1;
    stopEls.forEach((e, k) => {
      const s = stops[k],
        o = Math.min(lim(1 - (s.y0 - y) / (V * 0.34), 0, 1), lim(1 - (y - s.y1) / (V * 0.2), 0, 1)) * fin,
        r = Math.round(o * 100) / 100;
      if (o > 0.5) active = k;
      if (r !== e.o) {
        e.o = r;
        e.view.style.opacity = String(r);
        e.view.style.visibility = r > 0 ? 'visible' : 'hidden';
      }
      if (s.shots.length > 1 && r > 0)
        [...e.strip.children].forEach((p, j) => {
          if (Math.abs(j - S[k]) < 1.2)
            (p.lastElementChild as HTMLElement).style.opacity = String(lim(1.5 - Math.abs(S[k] - j) * 3.4, 0, 1));
        });
    });
    foots.style.opacity = String(inPast ? life.light(L) : (life.light(-9), 0));
    // the crab on the sentence is holding a yellow tag
    if (tagged && (Math.abs(q) > 0.03 || drop)) tagged = false;
    spot.hidden = !tags[backdrop(world)] || Math.abs(q) > 0.02 || !!drop;
    deepEl.classList.toggle('on', hold > 0.8 || tagged);
    deepEl.classList.toggle('dark', tagged);
  }

  /** At seven, one page hangs to the side. Stand still beside it. */
  function notebook(y: number, dt: number) {
    const z7 = AGE0 - 13 * YEAR + 0.5,
      d = z - z7;
    if (!((d > 0.7 && d < 13) || hold > 0)) {
      hold = 0;
      rest = 0;
      return;
    }
    const o = melt!.tex('notebook'),
      quiet = d > 1 && d < 7.5 && !ride && Math.abs(zAt(y) - z) < 0.02 && out;
    rest = quiet ? rest + dt : 0;
    hold = lim(hold + (rest > 4 ? dt / 4.5 : -dt * 1.5), 0, 1);
    const at = pj(0.62, 1.42, z7);
    if (!at || !o.ready) return;
    const g = F / at[2],
      h = sm(hold),
      k = sm(hold * 1.1 - 0.1);
    melt!.pour({
      a: {
        o,
        x: mix(at[0], X / 2, h),
        y: mix(at[1], V * 0.45, h),
        w: Math.max(3, 0.52 * g * mix(1, 0.02, k)),
        h: Math.max(3, 0.345 * g * mix(1, 0.03, k)),
        m: hold,
        p: 1.3,
      },
      reach: hold > 0 ? hold * hold * 13 + (hold > 0.97 ? 60 : 0) : 0,
      frame: 0.03 * g * (1 - Math.min(1, hold * 6)),
      alpha: lim((13 - d) / 4, 0, 1) * lim((d - 0.7) / 0.8, hold, 1),
    });
  }

  /* ── start, remember, stop ── */
  const was = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  dress(sayA, key);
  lock.dress(key);
  build();
  lay();
  jump(HOME);
  if (asked === 'life') jump(HOME - (BACK + 0.2) * V);
  // pressing Back from a page you opened here puts you back where you were standing
  type Note = { key: WorldKey; q: number; S: number[] };
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  try {
    const n = JSON.parse(sessionStorage.getItem('walk') || 'null') as Note | null;
    sessionStorage.removeItem('walk');
    if (n && nav?.type === 'back_forward' && new URL(nav.name).pathname === location.pathname && n.key in WORLDS) {
      enterWorld(n.key);
      jump(HOME + n.q * V);
      requestAnimationFrame(() =>
        n.S.forEach((s, k) => {
          const e = stopEls[k];
          if (e && s) e.strip.scrollLeft = s * e.strip.clientWidth;
        }),
      );
    }
  } catch {
    /* a private window without storage just starts at the sentence */
  }
  on('pagehide', () => {
    try {
      sessionStorage.setItem(
        'walk',
        JSON.stringify({ key, q: (scrollY - HOME) / V, S: S.map(Math.round) } satisfies Note),
      );
    } catch {
      /* as above */
    }
  });
  let rw = X,
    rv = V;
  on('resize', () => {
    if (innerWidth === rw && (Math.abs(innerHeight - rv) < 130 || lock.busy())) return; // toolbars and keyboards
    rw = innerWidth;
    rv = innerHeight;
    const q = (scrollY - HOME) / V;
    lay();
    jump(HOME + q * V);
  });
  // Next.js scrolls to the top after a soft navigation. Up there is the end of the life walk, so step back to the sentence.
  let touched = false;
  for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const)
    on(
      e,
      () => {
        touched = true;
      },
      { passive: true, once: true },
    );
  const landed = scrollY;
  for (const ms of [0, 60, 200])
    setTimeout(() => {
      if (!touched && !signal.aborted && Math.abs(scrollY - landed) > 4 && !ride) jump(landed);
    }, ms);
  Promise.all(Object.values(faces).map((f) => document.fonts.load(`20px ${f}`))).catch(() => 0);
  for (const p of ['paper-day.jpg', 'paper-night.jpg', 'sun.webp', 'moon.webp']) pic(p);
  root.classList.add('ready');
  // handles for trying things from the console, on your own machine only
  const test = {
    go,
    glide,
    world: (k: WorldKey) => enterWorld(k),
    life: (L: number) => jump(HOME - (BACK + L) * V),
    shift: (m: number) => {
      shift = m;
      tick(true);
    },
    get at() {
      return {
        HOME,
        V,
        foot,
        BACK,
        LENGTH: life.LENGTH,
        stops: stops.map((s) => [s.y0, s.y1]),
        marks: life.marks(),
        key,
      };
    },
  };
  if (location.hostname === '127.0.0.1') Object.assign(window, { __walk: test });
  raf = requestAnimationFrame(frame);

  return () => {
    ctl.abort();
    cancelAnimationFrame(raf);
    clearInterval(ticking);
    clearTimeout(halted);
    page.style.overflow = '';
    history.scrollRestoration = was;
    if (playing) src?.stop();
    ac?.close();
    life.leave(null);
    melt?.free();
    road.innerHTML = '';
    tale.innerHTML = '';
    root.classList.remove('ready');
  };
}
