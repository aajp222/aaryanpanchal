import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import Gear from '@/components/inside/gear';
import { End, Menu, Open, Sheet, Tabs } from '@/components/inside/parts';
import RentalForm from '@/components/ui/RentalForm';
import { AGREEMENT, GEAR } from '@/lib/rentals';

export const metadata: Metadata = {
  title: 'Gear Rentals — Camera, Power & Cards',
  description:
    'Borrow a camera, power stations and SD cards from Aaryan Panchal at WPI. First rental is free. Text to check it’s free, then sign it out here.',
  alternates: { canonical: 'https://aaryanpanchal.com/rentals/' },
};

const STEPS = [
  ['Text me', 'Tell me what you want and when. I’ll check it’s free and we’ll pick a time to meet on campus.'],
  ['Check it together', 'At pickup we look the gear over, so anything already worn is noted before it leaves.'],
  ['Sign it out', 'Fill out the sign-out below and sign the agreement. That’s what keeps every rental on the books.'],
  ['Bring it back', 'Return everything that went out, with your photos copied off the cards.'],
];

const picture = { art: 'garage' };

export default function RentalsPage() {
  return (
    <Inside look="photo" {...picture} inset>
      <Tabs />
      <Open
        {...picture}
        title="Borrow the kit."
        lead="A camera, power and cards for your trip, shoot or event. Pick it up on campus, sign it out here, and bring it back the way you found it."
      >
        <a className="go red" href="#sign-out">
          Sign it out
        </a>
      </Open>

      <Sheet board="The gear" posts={GEAR.map((g) => g.name)}>
        <p className="big">Your first rental is free.</p>
        <div className="kit">
          {GEAR.map((g) => (
            <article key={g.id}>
              <Gear id={g.id} />
              <h3>{g.name}</h3>
              <p>{g.goodFor}</p>
              <p className="bag">
                <strong>In the bag:</strong> {g.includes.map((t, i) => (i ? t[0].toLowerCase() + t.slice(1) : t)).join(', ')}.
              </p>
            </article>
          ))}
        </div>
      </Sheet>

      <Sheet board="How it works" posts={STEPS.map(([t]) => t)}>
        <dl className="steps">
          {STEPS.map(([title, body], i) => (
            <div key={title}>
              <dt>{i + 1}</dt>
              <dd>
                <strong>{title}</strong>
                {body}
              </dd>
            </div>
          ))}
        </dl>
        <p>The first time is on me, for everyone. After that, we’ll sort out the price together when you text.</p>
      </Sheet>

      <Sheet board="The agreement" id="agreement" posts={['treat it like it’s yours', 'cover it if it breaks']}>
        <p className="big">Short version: treat it like it’s yours, and cover it if it breaks.</p>
        <p>It’s a handshake in writing. You sign it once per rental, on the form below.</p>
        <dl className="steps">
          {AGREEMENT.map((a, i) => (
            <div key={a.title}>
              <dt>{i + 1}</dt>
              <dd>
                <strong>{a.title}</strong>
                {a.body}
              </dd>
            </div>
          ))}
        </dl>
      </Sheet>

      <Sheet board="Sign it out" id="sign-out" posts={['text me first', 'fill this out at pickup']}>
        <p className="big">Fill this out at pickup.</p>
        <p>
          Text me first to make sure the gear is free. Then fill this out when we meet, after we’ve looked the gear over
          together.
        </p>
        <RentalForm />
      </Sheet>

      <End look="photo" />
      <Menu at="photo" />
    </Inside>
  );
}
