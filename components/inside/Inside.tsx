'use client';

import { useEffect, useRef } from 'react';
import type { WorldKey } from '../walk/words';
import '../walk/look.css';
import './inside.css';

/**
 * The room every page is in. `look` is one of the five from the homepage, and
 * brings its lettering and its gates with it. `art` is the picture it opens on.
 */
export default function Inside({
  look,
  art,
  tall,
  inset,
  night,
  children,
}: {
  look: WorldKey;
  /** File name in public/walk, without .jpg. */
  art: string;
  /** The same picture for a phone, when it has its own. */
  tall?: string;
  /** For a photograph: shown whole in the middle, and melted out to the edges. */
  inset?: boolean;
  /** 0 by day, 1 at night. */
  night?: number;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    import('./engine')
      .then(({ start }) => {
        if (!gone && root.current) stop = start(root.current);
      })
      .catch((e) => console.warn('the gates could not start, so the page stays a plain page', e));
    return () => {
      gone = true;
      stop();
    };
  }, []);

  return (
    <div
      ref={root}
      className="look inside"
      data-w={look}
      data-wide={art}
      data-tall={tall}
      data-inset={inset ? '' : undefined}
      data-night={night ?? (look === 'music' || look === 'photo' ? 1 : 0)}
    >
      <canvas className="stage" aria-hidden="true" />
      <canvas className="melt" aria-hidden="true" />
      {children}
    </div>
  );
}
