'use client';

import { useState } from 'react';

/**
 * The shut door. It receives prompts and hashes, never the answers, and the
 * question is always answerable from the chapter you just finished.
 *
 * Matching is deliberately generous: case, punctuation, accents, articles and
 * stray spaces are all discarded. The point is whether you read it, not
 * whether you can spell it.
 */

export type GateQuestion = { prompt: string; hashes: string[] };

const KEY = 'becoming.unlocked';

function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\b(the|a|an|my)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hash(s: string): string {
  let h = 5381;
  const n = normalise(s);
  for (let i = 0; i < n.length; i++) h = ((h << 5) + h + n.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export function unlock(slug: string) {
  try {
    const seen: string[] = JSON.parse(localStorage.getItem(KEY) || '[]');
    if (!seen.includes(slug)) localStorage.setItem(KEY, JSON.stringify([...seen, slug]));
  } catch {
    /* storage unavailable: the pre-paint script fails open, so reading still works */
  }
}

export default function ChapterGate({
  slug,
  from,
  questions,
  number,
}: {
  slug: string;
  from: string;
  questions: GateQuestion[];
  number?: number;
}) {
  const many = questions.length > 1;
  const [answers, setAnswers] = useState<string[]>(() => questions.map(() => ''));
  const [wrong, setWrong] = useState<boolean[] | null>(null);
  const [tries, setTries] = useState(0);
  const [opening, setOpening] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const misses = questions.map((q, i) => !q.hashes.includes(hash(answers[i] ?? '')));
    if (misses.some(Boolean)) {
      setWrong(misses);
      setTries((t) => t + 1);
      return;
    }
    unlock(slug);
    setOpening(true);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(
      () => {
        // The pre-paint script set this. Removing it shows the chapter in place.
        document.documentElement.removeAttribute('data-locked');
        window.scrollTo({ top: 0, behavior: 'instant' });
      },
      still ? 0 : 1300,
    );
  };

  const missed = wrong?.filter(Boolean).length ?? 0;

  return (
    <div className={`shut ${opening ? 'opening' : ''}`}>
      <div className="jamb" aria-hidden="true">
        <span className="leaf" />
      </div>
      {/* The key makes it rattle again on every wrong answer. The name is part
          of what is being withheld, so only the number is shown. */}
      <form key={tries} onSubmit={submit} className={`note ${wrong ? 'no' : ''}`} autoComplete="off">
        <h1>{number ? `Chapter ${number}` : 'Locked'}</h1>
        {questions.map((q, i) => (
          <label key={q.prompt} className={wrong?.[i] ? 'missed' : undefined}>
            <span>{q.prompt}</span>
            <input
              value={answers[i]}
              onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={wrong?.[i] ? true : undefined}
            />
          </label>
        ))}
        <p aria-live="polite">
          {opening ? (
            'Come in.'
          ) : tries >= 3 ? (
            'It’s a word from the chapter, near the end. Go back and it will be obvious.'
          ) : wrong ? (
            many ? `${missed} of ${questions.length} not right yet.` : 'Not that one.'
          ) : many ? (
            `This one asks for more than the others. Four questions, all of them answered somewhere in ${from}.`
          ) : (
            <>
              The answer is in <a href={`/becoming/${from}/`}>the chapter before this one</a>.
            </>
          )}
        </p>
        <button type="submit">Knock</button>
        <a className="other" href="/becoming/">
          All the doors
        </a>
      </form>
    </div>
  );
}
