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

  if (state === 'sent') {
    return (
      <div className="done" role="status">
        <p className="big">You’re on the books, {f.name.split(' ')[0] || 'friend'}.</p>
        <p>
          {itemNames.join(', ')}. {f.pickup} to {f.returnBy}.
          {SIGNOUT_ENDPOINT ? ' Aaryan has your sign-out.' : ' Send the email that just opened so Aaryan has your sign-out.'}
        </p>
        <button type="button" className="go red" onClick={() => { setF(EMPTY); setState('idle'); }}>
          Sign out something else
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="form">
      <label>
        <span>Your full name</span>
        <input value={f.name} onChange={set('name')} placeholder="First and last name" autoComplete="name" required />
      </label>
      <label>
        <span>Phone or email</span>
        <input value={f.contact} onChange={set('contact')} placeholder="So Aaryan can reach you" autoComplete="email" required />
      </label>

      <fieldset className="wide">
        <legend>What you’re borrowing</legend>
        {GEAR.map((g) => (
          <label key={g.id} className="tick">
            <input type="checkbox" checked={f.items.includes(g.id)} onChange={() => toggleItem(g.id)} />
            <span>{g.name}</span>
          </label>
        ))}
      </fieldset>

      <label>
        <span>Pickup date</span>
        <input type="date" value={f.pickup} onChange={set('pickup')} required />
      </label>
      <label>
        <span>Return by</span>
        <input type="date" value={f.returnBy} onChange={set('returnBy')} required />
      </label>
      <label className="wide">
        <span>What it’s for (optional)</span>
        <input value={f.purpose} onChange={set('purpose')} placeholder="A trip, a shoot, an event…" />
      </label>
      <label>
        <span>Condition at pickup</span>
        <select value={f.condition} onChange={set('condition')}>
          {CONDITIONS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        <span>First time renting?</span>
        <select value={f.firstRental} onChange={set('firstRental')}>
          <option>Yes</option>
          <option>No</option>
        </select>
      </label>
      <label className="wide">
        <span>Anything already scuffed or not working?</span>
        <textarea
          value={f.conditionNotes}
          onChange={set('conditionNotes')}
          rows={2}
          placeholder="Note it here when you pick up, so it isn’t on you later"
        />
      </label>

      <label className="tick wide">
        <input type="checkbox" checked={f.agreed} onChange={(e) => setF({ ...f, agreed: e.target.checked })} />
        <span>
          I’ve read the rental agreement above and agree to it, including covering repair or replacement if the gear is
          damaged, lost or stolen while I have it.
        </span>
      </label>
      <label className="wide sign">
        <span>Sign by typing your full name</span>
        <input value={f.signature} onChange={set('signature')} autoComplete="off" />
      </label>

      {problem && (
        <p role="alert" className="wide problem">{problem}</p>
      )}
      {state === 'error' && (
        <p role="alert" className="wide problem">
          That didn’t go through. <a href={mailto()}>Send it by email instead.</a>
        </p>
      )}
      <button type="submit" disabled={state === 'sending'} className="go red">
        {state === 'sending' ? 'Signing out…' : SIGNOUT_ENDPOINT ? 'Sign it out' : 'Sign it out by email'}
      </button>
    </form>
  );
}
