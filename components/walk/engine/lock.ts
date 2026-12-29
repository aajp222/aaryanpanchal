/**
 * The question on the first door.
 *
 * It follows the same rules as the locked chapters: the answer is always
 * somewhere you could have already read it, spelling and capitals don't matter,
 * and nobody stays stuck. It asks once. After that the door stays open.
 */
import { wayIn } from '@/lib/hub';
import { LOCK, WorldKey } from '../words';

const KEY = 'walk.door';
export function opened() {
  try {
    return localStorage.getItem(KEY) === 'open';
  } catch {
    return false; // a private window just asks again next time
  }
}
const remember = () => {
  try {
    localStorage.setItem(KEY, 'open');
  } catch {
    /* as above */
  }
};

const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z ]/g, '')
    .split(' ')
    .filter((w) => w && !['the', 'a', 'an', 'my', 'am', 'i'].includes(w))
    .join(' ');

export function createLock(form: HTMLFormElement, signal: AbortSignal, then: { open(): void; seek(): void }) {
  const $ = <T extends HTMLElement>(s: string) => form.querySelector<T>(s)!,
    gap = $<HTMLInputElement>('input'),
    told = $('#told'),
    where = $('#seek'),
    [before, after] = [...form.querySelectorAll('#ask span')];
  let key: WorldKey = 'crab',
    tries = 0,
    on = false;

  /** Each look has its own line. */
  const dress = (k: WorldKey) => {
    if (k !== key || !before.textContent) {
      gap.value = '';
      tries = 0;
      where.hidden = true;
      told.textContent = 'One word is missing. It’s painted on the back of a gate.';
    }
    key = k;
    before.textContent = LOCK[k].before;
    after.textContent = LOCK[k].after;
  };
  const show = (now: boolean) => {
    if (now === on) return;
    on = now;
    form.classList.toggle('on', on);
    if (!on) gap.blur();
  };

  form.addEventListener(
    'submit',
    (e) => {
      e.preventDefault();
      const said = plain(gap.value),
        { fits } = LOCK[key];
      if (fits.includes(said)) {
        told.textContent = 'Come in.';
        remember();
        gap.blur();
        then.open();
        return;
      }
      if (said === 'panchal') {
        // his own way in, for a phone with no keyboard to spell it on
        told.textContent = 'Oh, it’s you.';
        gap.blur();
        setTimeout(() => (location.href = wayIn()), 700);
        return;
      }
      form.classList.remove('no');
      void form.offsetWidth; // so it can rattle twice in a row
      form.classList.add('no');
      if (!said) {
        told.textContent = 'You have to say something.';
        gap.focus();
        return;
      }
      tries++;
      where.hidden = false;
      told.textContent =
        tries === 1
          ? 'Not that one. Walk down past the sentence, turn round, and read the backs of the gates.'
          : tries === 2
            ? `Still no. It starts with “${fits[0][0]}”.`
            : `It’s “${fits[0]}”. I won’t tell anyone.`;
      gap.value = '';
      gap.focus();
    },
    { signal },
  );
  where.addEventListener('click', () => then.seek(), { signal });
  // start typing anywhere and it goes on the line
  addEventListener(
    'keydown',
    (e) => {
      if (on && /^[a-z]$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && !form.contains(e.target as Node)) gap.focus();
    },
    { signal },
  );

  form.hidden = false;
  return { dress, show, line: () => LOCK[key].line, busy: () => document.activeElement === gap };
}
