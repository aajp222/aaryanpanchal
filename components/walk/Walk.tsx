'use client';

import { useEffect, useRef } from 'react';
import './look.css';
import './walk.css';

/**
 * The homepage: one sentence, and a road in both directions.
 *
 * The markup here is only what the engine draws on and writes into. Before it
 * starts (or if JavaScript never runs) the sentence is a plain sentence with
 * ordinary links, so the page always says who this is and where to go.
 */
export default function Walk() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop = () => {};
    let gone = false;
    import('./engine/walk')
      .then(({ start }) => {
        if (!gone && root.current) stop = start(root.current);
      })
      .catch((e) => console.warn('the walk could not start, so the plain sentence stays', e));
    return () => {
      gone = true;
      stop();
    };
  }, []);

  return (
    <div ref={root} className="look walk">
      <canvas id="stage" aria-hidden="true" />
      <canvas id="melt" aria-hidden="true" />
      <div id="words">
        <h1
          className="say"
          id="sayA"
          data-w="crab"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              '<span class="a"><span class="b">I’m Aaryan. I <a href="/builds/">build apps</a>, <a href="/book/">take photos</a>, <a href="/writing/">write poems</a>, make music and once spent a term <a href="/fukui/">on crabs</a>.</span></span>',
          }}
        />
        <div className="say" id="sayB" aria-hidden="true" hidden />
      </div>
      <div id="road" />
      <div id="foot" aria-hidden="true" />
      <div id="tale" aria-label="My life so far" role="group" />
      <form id="lock" autoComplete="off" hidden>
        <p id="ask">
          <span /> <input name="word" aria-label="The missing word" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="go" />{' '}
          <span />
        </p>
        <p id="told" aria-live="polite" />
        <button type="submit">Knock</button>
        <button type="button" id="seek" hidden>
          Show me where
        </button>
      </form>
      <button type="button" id="spot" aria-label="The yellow tag" hidden />
      <p id="deep">
        <a href="/becoming/">mera dil patthar ho gaya.</a>
        <span>my heart became stone.</span>
      </p>
      <p id="hint">
        <span>
          <span className="nb">Scroll down for what I make,</span> <span className="nb">up for how I got here</span>
        </span>
      </p>
      <header id="top" className="tabs">
        <button type="button" id="now" hidden>
          Back to now
        </button>
        <button type="button" id="song" hidden>
          Pause song
        </button>
        <a href="/resume/">Résumé</a>
        <button type="button" id="mail">
          Email
        </button>
      </header>
      <button type="button" id="onward" hidden>
        Keep walking
      </button>
      <nav id="line" className="menu" aria-label="Parts of the site" />
      <div id="veil" aria-hidden="true" />
    </div>
  );
}
