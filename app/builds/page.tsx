import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, pictureFor, Sheet, Tabs } from '@/components/inside/parts';
import { Gates, Keys, MapOfIdeas, Steps, Terminal } from '@/components/inside/drawings';

export const metadata: Metadata = {
  title: 'Builds',
  description:
    'Things Aaryan Panchal has built: a day planner you read like a watch, a shelf for files, a crab mystery game, a step sequencer, a terminal, and this website.',
};

type Build = {
  name: string;
  /** Year, then where it runs or what it is made with. */
  with: string;
  what: string;
  /** Screenshots in public/walk, or a drawing. */
  pics?: string[];
  drawing?: React.ReactNode;
  href?: string;
  act?: string;
  note?: string;
};

const BUILDS: Build[] = [
  {
    name: 'Orbit',
    with: '2026, Mac and iPhone',
    what: 'A day planner you read like a wristwatch. It has ten faces, from an open skeleton to a plain digital.',
    pics: ['watch', 'faces'],
  },
  {
    name: 'EpiSafe companion app',
    with: '2025, iOS and Bluetooth LE, on TestFlight',
    what: 'Expiry reminders, device location, and an alert to an emergency contact the moment the injector fires. The hardware stays dead simple so the phone can do the thinking.',
    pics: ['injector'],
    href: '/work/episafe/',
    act: 'Read the case study',
  },
  {
    name: 'Stow',
    with: '2026, Mac',
    what: 'A shelf for files at the edge of your Mac. Drag things in, drag them out later.',
    pics: ['stow'],
  },
  {
    name: 'Yellow Tag After Dark',
    with: '2026, in the browser',
    what: 'A small mystery game set in a harbor where everyone is a crab.',
    pics: ['game'],
  },
  {
    name: 'This website',
    with: '2026, Next.js and TypeScript',
    what: 'One sentence, and a road in both directions. The gates are drawn in code, the photos melt in a small shader, and the crab is mine.',
    drawing: <Gates />,
    href: '/',
    act: 'Start at the sentence',
  },
  {
    name: 'The map',
    with: '2026, SVG and React',
    what: 'The ideas in my writing as a network, computed from the writing rather than drawn by hand. Size is how much there is. It redraws itself as I add to it, which means it can show me things I did not arrange.',
    drawing: <MapOfIdeas />,
    href: '/becoming/map/',
    act: 'Open the map',
  },
  {
    name: 'The instrument',
    with: '2026, Web Audio and React',
    what: 'Press a letter, get a shape, a synthesised tone, and a poem. No samples, no audio files. Just oscillators, and everything I’ve written mapped onto a keyboard.',
    drawing: <Keys />,
    href: '/writing/',
    act: 'Play it',
  },
  {
    name: 'Beat Lab and the arcade',
    with: '2025, Canvas and Web Audio',
    what: 'A step sequencer with a synthesised kit, two small games, and a drawer of throwable photographs.',
    drawing: <Steps />,
    href: '/play.html',
    act: 'Go in after hours',
  },
  {
    name: 'The terminal',
    with: '2025, plain JavaScript',
    what: 'A text-mode room with a working snake game, and now a way to search my writing. Type “archive trust” and it answers.',
    drawing: <Terminal />,
    href: '/void.html',
    act: 'Open the terminal',
  },
  {
    name: 'My to-do list',
    with: '2026, Canvas and plain JavaScript',
    what: 'Everything I’m working on is a gate on a hill. Each one starts as bare wood, and red lacquer runs down it as I finish the steps. When it’s done I walk through, turn round, and it’s behind me with its name and the date on it.',
    pics: ['hill-up', 'hill-back'],
    note: 'It only opens for me, so this is as close as you get.',
  },
];

export default function BuildsPage() {
  const picture = pictureFor('build');
  return (
    <Inside look="build" {...picture}>
      <Tabs />
      <Open
        {...picture}
        title="Builds"
        lead="Smaller things. Some of these are useful, some were an excuse to learn something, and one is a step sequencer I wrote instead of sleeping."
      />
      {BUILDS.map((b) => (
        <Sheet
          key={b.name}
          board={b.name}
          posts={[b.name, b.with.split(', ')[0]]}
          hang={b.drawing ?? b.pics!.map((p) => <img key={p} src={`/walk/${p}.jpg`} alt="" loading="lazy" />)}
        >
          <p className="with">{b.with}</p>
          <p className="big">{b.what}</p>
          {b.note && <p>{b.note}</p>}
          {b.href && (
            <a className="go" href={b.href}>
              {b.act}
            </a>
          )}
        </Sheet>
      ))}
      <End look="build" />
      <Menu at="build" />
    </Inside>
  );
}
