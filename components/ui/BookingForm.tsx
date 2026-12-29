'use client';

import { useState } from 'react';

const SHOOTS = ['Aerial / Drone', 'Photography', 'Event / Sports', 'Real Estate', 'Product', 'A bit of everything'];
const BUDGETS = ['Prefer not to say', 'Under $200', '$200 – $500', '$500 – $1,000', '$1,000+'];

/**
 * No backend, because the site is static and a booking is a conversation
 * anyway. This composes the email the visitor would otherwise have to write.
 */
export default function BookingForm() {
  const [f, setF] = useState({ shoot: SHOOTS[0], name: '', email: '', date: '', location: '', budget: BUDGETS[0], notes: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const href =
    `mailto:aaryanpanchal@icloud.com?subject=${encodeURIComponent(`Shoot enquiry — ${f.shoot}`)}` +
    `&body=${encodeURIComponent(
      [
        `Shoot type: ${f.shoot}`,
        `Name: ${f.name}`,
        `Email: ${f.email}`,
        `Preferred date: ${f.date || '—'}`,
        `Location: ${f.location || '—'}`,
        `Budget: ${f.budget}`,
        '',
        f.notes || '',
      ].join('\n')
    )}`;

  return (
    <form onSubmit={(e) => e.preventDefault()} className="form">
      <label className="wide">
        <span>What are we shooting?</span>
        <select value={f.shoot} onChange={set('shoot')}>
          {SHOOTS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>
        <span>Your name</span>
        <input value={f.name} onChange={set('name')} autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input type="email" value={f.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
      </label>
      <label>
        <span>Preferred date</span>
        <input type="date" value={f.date} onChange={set('date')} />
      </label>
      <label>
        <span>Location</span>
        <input value={f.location} onChange={set('location')} placeholder="Worcester, MA" />
      </label>
      <label className="wide">
        <span>Budget range (optional)</span>
        <select value={f.budget} onChange={set('budget')}>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
      </label>
      <label className="wide">
        <span>Anything else</span>
        <textarea value={f.notes} onChange={set('notes')} rows={3} placeholder="What’s the occasion, what do you need back, when do you need it" />
      </label>
      <a href={href} className="go red">
        Open a pre-filled email
      </a>
    </form>
  );
}
