'use client';

import { useMemo, useState } from 'react';

export type Entry = {
  slug: string;
  title: string;
  kind: string;
  state: 'raw' | 'shaped';
  themes: string[];
  hasSibling: boolean;
  excerpt: string;
  key?: string;
};

/**
 * Keyword search finds a word. These find a *shape*: the pairs where a thought
 * changed, the places the archive disagrees with itself, the love that has
 * nothing to do with romance. Each one is a predicate, not a string match.
 */
const LENSES: { label: string; test: (e: Entry) => boolean }[] = [
  { label: 'everything', test: () => true },
  { label: 'everything about trust', test: (e) => ['trust', 'faith', 'doubt'].some((t) => e.themes.includes(t)) },
  { label: 'what changed', test: (e) => e.hasSibling },
  { label: 'love that isn’t romantic', test: (e) => e.themes.includes('love') && ['family', 'friendship', 'god', 'humor'].some((t) => e.themes.includes(t)) },
  { label: 'what’s still unfinished', test: (e) => e.state === 'raw' || e.themes.includes('unfinished') },
  { label: 'what I wrote in anger', test: (e) => e.themes.includes('anger') || e.kind === 'draft' },
  { label: 'the stupid ones', test: (e) => e.kind === 'joke' || e.themes.includes('humor') },
];

/**
 * Everything, hung up like paper fortunes at a shrine. Pull one to read it.
 * What doesn't match fades instead of leaving, so nothing jumps.
 */
export default function ArchiveBrowser({ entries, themes }: { entries: Entry[]; themes: string[] }) {
  const [lens, setLens] = useState(0);
  const [q, setQ] = useState('');

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return new Set(
      entries
        .filter(LENSES[lens].test)
        .filter(
          (e) =>
            !needle ||
            e.title.toLowerCase().includes(needle) ||
            e.excerpt.toLowerCase().includes(needle) ||
            e.themes.some((t) => t.includes(needle)),
        )
        .map((e) => e.slug),
    );
  }, [entries, lens, q]);

  return (
    <section className="rack" aria-label="Everything I’ve written">
      <div className="ask">
        <label>
          Show me{' '}
          <select value={lens} onChange={(e) => setLens(+e.target.value)}>
            {LENSES.map((l, i) => (
              <option key={l.label} value={i}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          with the word{' '}
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} list="themes" placeholder="any" autoComplete="off" />
        </label>
        <datalist id="themes">
          {themes.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
        <span aria-live="polite">
          {shown.size ? `${shown.size} of ${entries.length}` : 'nothing matches that yet.'}
        </span>
      </div>
      <ul className="slips">
        {entries.map((e, i) => (
          <li key={e.slug} className={shown.has(e.slug) ? undefined : 'gone'} style={{ '--i': i } as React.CSSProperties}>
            <a href={`/writing/${e.slug}/`} tabIndex={shown.has(e.slug) ? undefined : -1}>
              <span>{e.title}</span>
              {e.key && <kbd aria-hidden="true">{e.key}</kbd>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
