'use client';

import { useState } from 'react';

/** Lines of verse, each on its own strip, with the gaps between stanzas kept. A line too long for a phone is indented where it turns. */
export function Verse({ text }: { text: string }) {
  return (
    <div className="poem">
      {text
        .trim()
        .split(/\n\s*\n/)
        .map((stanza, i) => (
          <p key={i} className="a">
            {stanza.split('\n').map((line, j) => (
              <span key={j} className="line">
                <span className="b">{line}</span>{' '}
              </span>
            ))}
          </p>
        ))}
    </div>
  );
}

/**
 * Raw and shaped are two states of one thought, not a draft and an improvement,
 * so this is a switch between equals and neither side is labelled "better".
 */
export default function Versions({ shaped, raw, first }: { shaped: string; raw: string; first: 'raw' | 'shaped' }) {
  const [at, setAt] = useState(first);
  return (
    <>
      <div className="doors" role="group" aria-label="Two states of this piece">
        {(['shaped', 'raw'] as const).map((k) => (
          <button key={k} type="button" className={`go ${at === k ? 'red' : ''}`} aria-pressed={at === k} onClick={() => setAt(k)}>
            {k === 'raw' ? 'Raw' : 'Shaped'}
          </button>
        ))}
      </div>
      <Verse key={at} text={at === 'raw' ? raw : shaped} />
    </>
  );
}
