import type { Metadata } from 'next';
import Monument from '@/components/ui/Monument';
import Reveal from '@/components/ui/Reveal';
import RentalForm from '@/components/ui/RentalForm';
import { Section, Wrap } from '@/components/ui/Section';
import Tinted from '@/components/ui/Tinted';
import { AGREEMENT, GEAR } from '@/lib/rentals';

export const metadata: Metadata = {
  title: 'Gear Rentals — Camera, Power & Cards',
  description:
    'Borrow a camera, power stations and SD cards from Aaryan Panchal at WPI. First rental is free. Text to check it’s free, then sign it out here.',
  alternates: { canonical: 'https://aaryanpanchal.com/rentals/' },
};

const STEPS = [
  ['01', 'Text me', 'Tell me what you want and when. I’ll check it’s free and we’ll pick a time to meet on campus.'],
  ['02', 'Check it together', 'At pickup we look the gear over, so anything already worn is noted before it leaves.'],
  ['03', 'Sign it out', 'Fill out the sign-out below and sign the agreement. That’s what keeps every rental on the books.'],
  ['04', 'Bring it back', 'Return everything that went out, with your photos copied off the cards.'],
];

export default function RentalsPage() {
  return (
    <Tinted palette="rentals">
      <Wrap>
        <header className="py-[clamp(3rem,8vw,6rem)]">
          <Reveal><p className="label">Gear Rentals · WPI &amp; friends</p></Reveal>
          <Monument size="colossal" as="h1" className="mt-6">Borrow the kit.</Monument>
          <Reveal delay={160}>
            <p className="measure mt-8 text-[clamp(1.05rem,1.6vw,1.22rem)] text-[var(--color-ink-2)]">
              A camera, power and cards for your trip, shoot or event. Pick it up on campus, sign it out here,
              and bring it back the way you found it.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-[var(--accent-hair)] bg-[var(--accent-wash)] px-5 py-2.5">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="font-display text-lg">Your first rental is free.</span>
            </p>
          </Reveal>
        </header>
      </Wrap>

      <Section label="The gear" index="01">
        <Monument size="large" as="h2" className="max-w-[18ch]">
          What’s on the <em className="italic text-[var(--accent-ink)]">shelf.</em>
        </Monument>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {GEAR.map((g, i) => (
            <Reveal key={g.id} delay={i * 70}>
              <article>
                <div
                  className="flex aspect-[4/3] items-center justify-center rounded-sm border border-dashed border-[var(--accent-hair)] bg-[var(--accent-wash)]"
                  role="img"
                  aria-label={`Photo of the ${g.name} coming soon`}
                >
                  <span className="label">Photo soon</span>
                </div>
                <p className="label mt-5 !text-[var(--accent-ink)]">{g.kind}</p>
                <h3 className="mt-2 font-display text-2xl">{g.name}</h3>
                <p className="mt-2 text-[0.98rem] text-[var(--color-ink-2)]">{g.goodFor}</p>
                <p className="label mt-5">In the bag</p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] text-[var(--color-ink-2)]">
                  {g.includes.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-[var(--accent)]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="How it works" index="02">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([n, title, body], i) => (
            <Reveal key={n} delay={i * 70}>
              <p className="label !text-[var(--accent-ink)]">{n}</p>
              <h3 className="mt-2 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-[0.98rem] text-[var(--color-ink-2)]">{body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={300}>
          <p className="measure mt-12 text-[var(--color-ink-2)]">
            The first time is on me, for everyone. After that, we’ll sort out the price together when you text.
          </p>
        </Reveal>
      </Section>

      <Section label="The agreement" index="03" id="agreement">
        <div className="grid gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-tight">
              Short version: treat it like it’s yours, and cover it if it breaks.
            </h2>
            <p className="mt-5 text-[var(--color-ink-2)]">
              It’s a handshake in writing. You sign it once per rental, on the form below.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ol className="space-y-7">
              {AGREEMENT.map((a, i) => (
                <li key={a.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-[var(--color-rule-soft)] pt-4">
                  <span className="label !text-[var(--accent-ink)]">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-xl">{a.title}</h3>
                    <p className="mt-1.5 text-[0.98rem] text-[var(--color-ink-2)]">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section label="Sign it out" index="04" id="sign-out">
        <div className="grid gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-display text-[clamp(1.7rem,3.6vw,2.8rem)] leading-tight">
              Fill this out at pickup.
            </h2>
            <p className="mt-5 text-[var(--color-ink-2)]">
              Text me first to make sure the gear is free. Then fill this out when we meet, after we’ve
              looked the gear over together.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <RentalForm />
          </Reveal>
        </div>
      </Section>
    </Tinted>
  );
}
