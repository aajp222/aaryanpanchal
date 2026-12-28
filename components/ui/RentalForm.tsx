'use client';

import { useState } from 'react';
import { AGREEMENT_VERSION, GEAR, RENTALS_EMAIL, SIGNOUT_ENDPOINT } from '@/lib/rentals';

const CONDITIONS = ['Like new', 'Good, light wear', 'Some scuffs or scratches', 'Something isn’t working'];

type Form = {
  name: string;
  contact: string;
  items: string[];
  pickup: string;
  returnBy: string;
  purpose: string;
  condition: string;
  conditionNotes: string;
  firstRental: 'Yes' | 'No';
  agreed: boolean;
  signature: string;
};

const EMPTY: Form = {
  name: '',
  contact: '',
  items: [],
  pickup: '',
  returnBy: '',
  purpose: '',
  condition: CONDITIONS[0],
  conditionNotes: '',
  firstRental: 'Yes',
  agreed: false,
  signature: '',
};

/**
 * The sign-out. Every rental lands as one row: who, what, when, the condition
 * it left in, and the renter's typed signature on the agreement.
 *
 * With SIGNOUT_ENDPOINT set it posts to the Google Sheet. Without it, it
 * composes the same record as an email, so the page works before the sheet does.
 */
export default function RentalForm() {
  const [f, setF] = useState<Form>(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [problem, setProblem] = useState('');

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const toggleItem = (id: string) =>
    setF({ ...f, items: f.items.includes(id) ? f.items.filter((i) => i !== id) : [...f.items, id] });

  const itemNames = f.items.map((id) => GEAR.find((g) => g.id === id)?.name ?? id);

  const record = () => ({
    submittedAt: new Date().toISOString(),
    name: f.name.trim(),
    contact: f.contact.trim(),
    items: itemNames.join(', '),
    pickup: f.pickup,
    returnBy: f.returnBy,
    purpose: f.purpose.trim(),
    condition: f.condition,
    conditionNotes: f.conditionNotes.trim(),
    firstRental: f.firstRental,
    agreed: f.agreed ? 'Yes' : 'No',
    signature: f.signature.trim(),
    agreementVersion: AGREEMENT_VERSION,
  });

  const mailto = () => {
    const r = record();
    return (
      `mailto:${RENTALS_EMAIL}?subject=${encodeURIComponent(`Gear sign-out — ${r.name} — ${r.items}`)}` +
      `&body=${encodeURIComponent(
        [
          `Name: ${r.name}`,
          `Contact: ${r.contact}`,
          `Gear: ${r.items}`,
          `Pickup: ${r.pickup}`,
          `Return by: ${r.returnBy}`,
          `What it's for: ${r.purpose || '—'}`,
          `Condition at pickup: ${r.condition}`,
          `Condition notes: ${r.conditionNotes || '—'}`,
          `First rental: ${r.firstRental}`,
          `Agreed to the rental agreement (${r.agreementVersion}): ${r.agreed}`,
          `Signed: ${r.signature}`,
          `Submitted: ${r.submittedAt}`,
        ].join('\n')
      )}`
    );
  };

  const validate = () => {
    if (!f.name.trim()) return 'Add your name.';
    if (!f.contact.trim()) return 'Add a phone number or email so Aaryan can reach you.';
    if (f.items.length === 0) return 'Pick at least one item.';
    if (!f.pickup || !f.returnBy) return 'Add your pickup and return dates.';
    if (f.returnBy < f.pickup) return 'The return date is before the pickup date.';
    if (!f.agreed) return 'Tick the box to agree to the rental agreement.';
    if (f.signature.trim().toLowerCase() !== f.name.trim().toLowerCase())
      return 'Type your full name exactly as above to sign.';
    return '';
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    setProblem(err);
    if (err) return;

    if (!SIGNOUT_ENDPOINT) {
      window.location.href = mailto();
      setState('sent');
      return;
    }

    setState('sending');
    try {
      // Apps Script web apps don't answer CORS preflights, so this goes as a
      // simple text/plain request and the response stays opaque.
      await fetch(SIGNOUT_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(record()),
      });
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const field =
    'w-full border-b border-[var(--color-rule)] bg-transparent pb-2 outline-none placeholder:text-[var(--color-ink-4)] focus:border-[var(--accent)]';

  if (state === 'sent') {
    return (
      <div className="rounded-sm border border-[var(--accent-hair)] bg-[var(--accent-wash)] p-8" role="status">
        <p className="label !text-[var(--accent-ink)]">Signed out</p>
        <p className="mt-3 font-display text-2xl">You’re on the books, {f.name.split(' ')[0] || 'friend'}.</p>
        <p className="mt-3 text-[var(--color-ink-2)]">
          {itemNames.join(', ')} · {f.pickup} → {f.returnBy}.
          {SIGNOUT_ENDPOINT ? ' Aaryan has your sign-out.' : ' Send the email that just opened so Aaryan has your sign-out.'}
        </p>
        <button
          type="button"
          onClick={() => { setF(EMPTY); setState('idle'); }}
          className="label mt-6 border-b border-[var(--accent-hair)] pb-0.5 hover:border-[var(--accent)]"
        >
          Sign out something else
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <label>
        <span className="label mb-2 block">Your full name</span>
        <input value={f.name} onChange={set('name')} className={field} placeholder="First and last name" autoComplete="name" required />
      </label>
      <label>
        <span className="label mb-2 block">Phone or email</span>
        <input value={f.contact} onChange={set('contact')} className={field} placeholder="So Aaryan can reach you" autoComplete="email" required />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="label mb-3 block">What you’re borrowing</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {GEAR.map((g) => (
            <label key={g.id} className="flex cursor-pointer items-center gap-3 border-b border-[var(--color-rule-soft)] pb-2">
              <input
                type="checkbox"
                checked={f.items.includes(g.id)}
                onChange={() => toggleItem(g.id)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>{g.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        <span className="label mb-2 block">Pickup date</span>
        <input type="date" value={f.pickup} onChange={set('pickup')} className={field} required />
      </label>
      <label>
        <span className="label mb-2 block">Return by</span>
        <input type="date" value={f.returnBy} onChange={set('returnBy')} className={field} required />
      </label>

      <label className="sm:col-span-2">
        <span className="label mb-2 block">What it’s for (optional)</span>
        <input value={f.purpose} onChange={set('purpose')} className={field} placeholder="A trip, a shoot, an event…" />
      </label>

      <label>
        <span className="label mb-2 block">Condition at pickup</span>
        <select value={f.condition} onChange={set('condition')} className={field}>
          {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        <span className="label mb-2 block">First time renting?</span>
        <select value={f.firstRental} onChange={set('firstRental')} className={field}>
          <option>Yes</option>
          <option>No</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="label mb-2 block">Anything already scuffed or not working?</span>
        <textarea
          value={f.conditionNotes}
          onChange={set('conditionNotes')}
          rows={2}
          className={`${field} resize-none`}
          placeholder="Note it here when you pick up, so it isn’t on you later"
        />
      </label>

      <label className="sm:col-span-2 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={f.agreed}
          onChange={(e) => setF({ ...f, agreed: e.target.checked })}
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
        />
        <span className="text-[0.98rem] text-[var(--color-ink-2)]">
          I’ve read the rental agreement above and agree to it, including covering repair or replacement if the gear is
          damaged, lost or stolen while I have it.
        </span>
      </label>
      <label className="sm:col-span-2">
        <span className="label mb-2 block">Sign by typing your full name</span>
        <input
          value={f.signature}
          onChange={set('signature')}
          className={`${field} font-display text-2xl italic`}
          placeholder="Your full name"
          autoComplete="off"
        />
      </label>

      {problem && (
        <p role="alert" className="sm:col-span-2 text-[0.95rem] text-[var(--accent-ink)]">{problem}</p>
      )}
      {state === 'error' && (
        <p role="alert" className="sm:col-span-2 text-[0.95rem] text-[var(--accent-ink)]">
          That didn’t go through. <a href={mailto()} className="underline">Send it by email instead.</a>
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'sending'}
        className="label sm:col-span-2 inline-block w-fit rounded-full bg-[var(--page-ink)] px-6 py-3 !text-[var(--ground)] transition-opacity hover:opacity-80 disabled:opacity-50"
      >
        {state === 'sending' ? 'Signing out…' : SIGNOUT_ENDPOINT ? 'Sign it out →' : 'Sign it out by email →'}
      </button>
    </form>
  );
}
