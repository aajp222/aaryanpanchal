'use client';

import { useEffect, useState } from 'react';
import { UNLOCK_KEY, readUnlocked } from './unlocked';

export type Door = { slug: string; number?: number; title: string; color: string; gated: boolean };

/**
 * The table of contents: a hallway, one door per chapter.
 *
 * It is the hallway the life walk starts in. Each door is drawn shut and lets
 * CSS open it, driven by `data-unlocked` on <html>, so a locked chapter's name
 * is never briefly visible before being hidden. Only the counter waits for
 * mount, and it names nothing.
 */
export default function ContentsList({ spine, beside }: { spine: Door[]; beside: Door[] }) {
  const [unlocked, setUnlocked] = useState<string[] | null>(null);
  useEffect(() => setUnlocked(readUnlocked()), []);

  const open = (d: Door) => !d.gated || (unlocked?.includes(d.slug) ?? false),
    count = spine.filter(open).length,
    next = spine.find((d) => !open(d));

  const reset = () => {
    try {
      localStorage.removeItem(UNLOCK_KEY);
    } catch {
      /* nothing to clear */
    }
    setUnlocked([]);
    document.documentElement.setAttribute('data-unlocked', '');
  };

  return (
    <section className="hall">
      <p className="sign">
        Twenty doors. The first four are open, and the rest ask you a question first. The answer is always behind the door
        before it. Everyone in here except me is unnamed.
      </p>
      <ol className="row">
        {spine.map((d) => (
          <Doorway key={d.slug} {...d} />
        ))}
      </ol>
      <p className="sign" aria-live="polite">
        {unlocked && (
          <>
            {count} of {spine.length} open.{' '}
            {next && <a href={`/becoming/${next.slug}/`}>Knock on number {next.number}</a>}
            {count > 4 && (
              <>
                {' '}
                or{' '}
                <button type="button" onClick={reset}>
                  shut them all again
                </button>
              </>
            )}
          </>
        )}
      </p>
      <h2 className="sign">Beside the story</h2>
      <ul className="row">
        {beside.map((d) => (
          <Doorway key={d.slug} {...d} />
        ))}
      </ul>
      <p className="sign">
        Or <a href="/becoming/map/">see how the ideas connect</a>.
      </p>
    </section>
  );
}

function Doorway({ slug, number, title, color, gated }: Door) {
  return (
    <li>
      <a className={gated ? 'way' : 'way ajar'} href={`/becoming/${slug}/`} data-slug={slug} style={{ '--light': color } as React.CSSProperties}>
        <span className="jamb" aria-hidden="true">
          <span className="leaf" />
        </span>
        <span className="plate">
          {number && <b>{number}</b>}{' '}
          {gated ? (
            <>
              <span className="ch-name" data-slug={slug}>
                {title}
              </span>
              <span className="ch-bar" data-slug={slug} role="img" aria-label="Locked" />
            </>
          ) : (
            title
          )}
        </span>
      </a>
    </li>
  );
}
