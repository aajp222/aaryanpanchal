'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { play, setEnabled, type Tone } from '@/lib/audio';

/**
 * THE INSTRUMENT, on /writing.
 *
 * Press a key: something from the print floats up, a tone sounds, and if that
 * letter has a piece behind it, the piece opens. Playing the keyboard is
 * browsing the archive.
 *
 * The whole alphabet responds, not just the mapped letters, because an
 * instrument that only answers on certain keys is a menu with extra steps.
 *
 * Everything it does is also available without it: every piece hangs underneath,
 * sound is off until asked for, and reduced motion trades the float for a fade.
 */

export type Playable = {
  slug: string;
  title: string;
  key?: string;
  tone: Tone;
  kind: string;
  excerpt: string;
};

type Burst = { id: number; code: number; x: number; y: number; size: number };

/** What lies on the table before anyone has pressed a key. */
const RESTING: Omit<Burst, 'id'>[] = [
  { code: 0, x: 12, y: 24, size: 150 },
  { code: 4, x: 86, y: 78, size: 210 },
  { code: 3, x: 80, y: 20, size: 128 },
  { code: 1, x: 18, y: 80, size: 170 },
  { code: 11, x: 47, y: 13, size: 72 },
];

let burstId = 0;

export default function Instrument({ pieces }: { pieces: Playable[] }) {
  const byKey = useRef(new Map<string, Playable>());
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [current, setCurrent] = useState<Playable | null>(null);
  const [sound, setSound] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    byKey.current = new Map(pieces.filter((p) => p.key).map((p) => [p.key!.toLowerCase(), p]));
  }, [pieces]);

  const strike = useCallback((letter: string) => {
    const code = letter.charCodeAt(0) - 97;
    const piece = byKey.current.get(letter);
    play(piece?.tone ?? 'still', code);
    setTouched(true);

    const id = burstId++;
    // The same letter always lands in the same place, in a ring: the middle
    // belongs to the writing, not to the decoration.
    const a = (code * 2.399) % (Math.PI * 2);
    setBursts((b) => [
      ...b.slice(-9),
      {
        id,
        code,
        x: 50 + Math.cos(a) * (36 + (code % 5) * 2.6),
        y: 50 + Math.sin(a) * (32 + (code % 4) * 4),
        size: 150 + ((code * 37) % 130),
      },
    ]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 3200);
    if (piece) setCurrent(piece);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || t?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!/^[a-zA-Z]$/.test(e.key)) return;
      strike(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [strike]);

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    setEnabled(next);
    if (next) play('bright', 4);
  };

  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const behind = (l: string) => pieces.find((p) => p.key?.toLowerCase() === l);

  return (
    <div className="instrument">
      <div className="floats" aria-hidden="true">
        {RESTING.map((b) => (
          <span key={b.code} className={touched ? 'rest gone' : 'rest'} style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.size }}>
            <Shape code={b.code} />
          </span>
        ))}
        {bursts.map((b) => (
          <span key={b.id} style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.size }}>
            <Shape code={b.code} />
          </span>
        ))}
      </div>

      <div className="says">
        {current ? (
          <div key={current.slug}>
            <p className="verse">{current.excerpt}</p>
            <a className="go" href={`/writing/${current.slug}/`}>
              Read “{current.title}”
            </a>
          </div>
        ) : (
          <p className="verse">press a letter.</p>
        )}
      </div>
      <p aria-live="polite" className="sr">
        {current ? `${current.title}. ${current.excerpt}` : ''}
      </p>

      <div className="keys">
        {letters.map((l) => {
          const has = behind(l);
          return (
            <button
              key={l}
              type="button"
              className={has ? 'has' : undefined}
              onClick={() => strike(l)}
              aria-label={has ? `Play ${l}, opens ${has.title}` : `Play ${l}`}
            >
              {l}
            </button>
          );
        })}
      </div>
      <button type="button" className="sound" onClick={toggleSound} aria-pressed={sound}>
        Sound {sound ? 'on' : 'off'}
      </button>
    </div>
  );
}

const INK = { stroke: '#1d0f12', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** Things from his print. Which one you get belongs to the letter, so the alphabet can be learned. C is the crab. */
function Shape({ code }: { code: number }) {
  if (code === 2) return <img src="/walk/crab.webp" alt="" style={{ width: '190%', maxWidth: 'none' }} />;
  const col = ['#c9371b', '#24487f', '#fbf6e8', '#e84a22'][code % 4];
  switch (code % 6) {
    case 0:
      return <img src="/walk/sun.webp" alt="" />;
    case 1: // a scallop from the sea
      return (
        <svg viewBox="0 0 100 60" fill="#24487f" {...INK}>
          <path d="M3 57a47 47 0 0 1 94 0Z" />
          <path d="M18 57a32 32 0 0 1 64 0M33 57a17 17 0 0 1 34 0" fill="none" stroke="#fbf6e8" />
        </svg>
      );
    case 2: // mist
      return (
        <svg viewBox="0 0 120 50" fill="#fbf6e8" {...INK} strokeWidth={3}>
          <path d="M12 4h62a7 7 0 0 1 0 14h32a7 7 0 0 1 0 14H86a7 7 0 0 1 0 14H36a7 7 0 0 1 0-14h-8a7 7 0 0 1 0-14H12a7 7 0 0 1 0-14Z" />
        </svg>
      );
    case 3: // a gate
      return (
        <svg viewBox="0 0 110 100" fill="#e84a22" {...INK}>
          <path d="M22 24h14v73H22ZM74 24h14v73H74ZM12 40h86v11H12Z" />
          <path d="M4 10q51 9 102 0l-4 15q-47 7-94 0Z" />
          <path d="M22 86h14v11H22ZM74 86h14v11H74Z" fill="#1d0f12" />
        </svg>
      );
    case 4: // a mountain
      return (
        <svg viewBox="0 0 120 80" fill="#6f88b8" {...INK}>
          <path d="M4 77 58 4l58 73Z" />
          <path d="M58 4 38 31l9 5 8-6 8 8 7-7 9 1Z" fill="#fbf6e8" />
        </svg>
      );
    default: // a lantern
      return (
        <svg viewBox="0 0 80 100" fill={col} {...INK}>
          <ellipse cx="40" cy="50" rx="33" ry="37" />
          <path d="M10 36q30 8 60 0M8 52q32 8 64 0M12 67q28 8 56 0" fill="none" strokeWidth="2.4" />
          <path d="M24 5h32v10H24ZM24 85h32v10H24Z" fill="#1d0f12" />
        </svg>
      );
  }
}
