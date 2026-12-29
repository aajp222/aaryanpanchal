import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, Sheet, Strips, Tabs } from '@/components/inside/parts';
import BookingForm from '@/components/ui/BookingForm';

export const metadata: Metadata = {
  title: 'Book a Shoot — Drone & Photography',
  description:
    'Aerial drone cinematography and on-the-ground photography with Aaryan Panchal: events, sports, real estate and product. Worcester, MA and across New England.',
  alternates: { canonical: 'https://aaryanpanchal.com/book/' },
};

const SERVICES = [
  ['Aerial and drone', '4K drone cinematography: sweeping reveals, top-downs and dynamic follow shots of venues, fields and landscapes.'],
  ['Events and sports', 'Fast, candid coverage of games, ceremonies and campus events. The energy, the crowd, and the moments that matter.'],
  ['Real estate', 'Aerial and interior sets that make a property look its best: listings, venues, and spaces that need to sell.'],
  ['Portrait and product', 'Clean, controlled detail work: headshots, team photos and crisp product macros built for the web.'],
];

/** Files in public/walk, with what they are. */
const FRAMES = [
  ['drone', 'New England in autumn'],
  ['gameday', 'Game day at WPI'],
  ['lanterns', 'Kyoto after dark'],
  ['torii', 'The big one'],
  ['maple', 'Maple and gold'],
  ['garage', 'Rock Stock'],
  ['fox', 'The fox at Fushimi Inari'],
  ['king', 'Pachinko King'],
  ['temple', 'Kiyomizu-dera'],
  ['rose', 'From a flower shop in Japan'],
];

const picture = { art: 'woods' };

export default function BookPage() {
  return (
    <Inside look="photo" {...picture} inset>
      <Tabs />
      <Open
        {...picture}
        title="Book the shot."
        lead="Aerial drone cinematography and photography on the ground. Based at WPI, flying and shooting across Worcester and New England."
      >
        <a className="go red" href="#book">
          Book a shoot
        </a>
        <a className="go" href="/#photo">
          Walk through the photos
        </a>
      </Open>

      <div className="wall">
        {FRAMES.map(([file, title]) => (
          <figure key={file} className="fade">
            <img src={`/walk/${file}.jpg`} alt="" loading="lazy" />
            <figcaption>
              <Strips>{title}</Strips>
            </figcaption>
          </figure>
        ))}
      </div>

      <Sheet board="What I shoot" posts={SERVICES.map(([t]) => t)}>
        <p className="big">
          Pick a lane or mix them. Every booking comes back as a colour-graded, ready-to-post set: stills, vertical cutdowns,
          and a hero edit.
        </p>
        <dl className="pairs">
          {SERVICES.map(([title, body]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </Sheet>

      <Sheet board="Book a shoot" id="book" posts={['let’s get it', 'on the calendar']}>
        <p className="big">Let’s get it on the calendar.</p>
        <p>
          Fill this out and it’ll open a pre-filled email straight to me. I read everything and reply with a quote within 24
          hours.
        </p>
        <ul className="dots">
          <li>Licensed and insured drone work, flown within regulations.</li>
          <li>Fast turnaround. Most sets are delivered the same week.</li>
          <li>Worcester and New England. I’ll travel further for the right project.</li>
        </ul>
        <BookingForm />
      </Sheet>

      <End look="photo" />
      <Menu at="photo" />
    </Inside>
  );
}
