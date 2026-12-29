import { MENU, WorldKey, WORLDS } from '../walk/words';
import Tag from './Tag';

/** The pieces a page is put together from. All of them are plain HTML that works before anything moves. */

export const EMAIL = 'aaryanpanchal@icloud.com';

/** Words on strips of paper, lettered for whichever look the page is in. */
export function Strips({ children }: { children: React.ReactNode }) {
  return (
    <span className="a">
      <span className="b">{children}</span>
    </span>
  );
}

/** Name, résumé and email, in the same corner as on the homepage. */
export function Tabs({ at }: { at?: 'resume' }) {
  return (
    <header className="tabs">
      <a href="/">Aaryan Panchal</a>
      <a href="/resume/" aria-current={at === 'resume' ? 'page' : undefined}>
        Résumé
      </a>
      <a href={`mailto:${EMAIL}`}>Email</a>
    </header>
  );
}

const GOES: Record<WorldKey, string> = {
  build: '/builds/',
  photo: '/book/',
  poem: '/writing/',
  music: '/#music',
  crab: '/fukui/',
};

/** The sentence from the homepage. Here every phrase goes to its page. */
export function Menu({ at }: { at?: WorldKey }) {
  const phrase = (i: number) => {
    const [k, label] = MENU[i];
    return (
      <a href={GOES[k]} aria-current={at === k ? 'page' : undefined}>
        <span>{label}</span>
      </a>
    );
  };
  return (
    <nav className="menu" aria-label="Parts of the site">
      <span className="w">
        I’m <a href="/">Aaryan</a>.{' '}
      </span>
      I {phrase(0)}, {phrase(1)}, {phrase(2)}, {phrase(3)}
      <span className="w"> and once spent a term </span>
      <span className="n">, </span>
      {phrase(4)}.
    </nav>
  );
}

/** The picture behind a look, unless a page brings its own from public/walk. */
export const pictureFor = (look: WorldKey) => {
  const w = WORLDS[look];
  return { art: w.wide ?? w.bg, tall: w.tall ? `${w.bg}-tall` : undefined };
};

/** What a page opens on. */
export function Open({
  art,
  tall,
  title,
  lead,
  className = '',
  children,
}: {
  art: string;
  tall?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`open ${className}`}>
      <picture className="art">
        {tall && <source media="(max-aspect-ratio: 1/1)" srcSet={`/walk/${tall}.jpg`} />}
        <img src={`/walk/${art}.jpg`} alt="" fetchPriority="high" />
      </picture>
      <div className="words">
        <h1>
          <Strips>{title}</Strips>
        </h1>
        {lead && (
          <p className="lead">
            <Strips>{lead}</Strips>
          </p>
        )}
        {children && <div className="doors">{children}</div>}
      </div>
    </section>
  );
}

/** A sheet of paper. `posts` is what gets painted on the gates beside it. */
export function Sheet({
  board,
  posts,
  id,
  className = '',
  hang,
  children,
}: {
  /** The lacquered board at the top. */
  board?: React.ReactNode;
  posts?: string[];
  id?: string;
  className?: string;
  /** A picture hung beside the sheet, or above the words on a phone. */
  hang?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`sheet fade ${className}`} data-posts={posts?.join('|')}>
      {board && <h2 className="board">{board}</h2>}
      {hang && <div className="hang">{hang}</div>}
      <div className="paper">{children}</div>
    </section>
  );
}

/** Out of the gates: the sea, the sun, the crab, and a way to say hello. */
export function End({ look }: { look: WorldKey }) {
  return (
    <footer className="end">
      <div>
        <h2>
          <Strips>
            Say hi
            <a className="dot" href="/void.html" aria-label="A full stop">
              .
            </a>
          </Strips>
        </h2>
        <p className="lead">
          <Strips>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </Strips>
        </p>
        <ul className="ways">
          {[
            ['/about/', 'About'],
            ['/work/', 'Work'],
            ['/resume/', 'Résumé'],
            ['/rentals/', 'Gear rentals'],
            ['/play.html', 'After hours'],
            ['https://linkedin.com/in/aaryanpanchal', 'LinkedIn'],
          ].map(([href, label]) => (
            <li key={href}>
              <a className="go" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="crab">
        <img src={look === 'build' ? '/walk/crab-line.webp' : '/walk/crab.webp'} alt="" width={1400} height={808} loading="lazy" />
        <Tag />
      </div>
    </footer>
  );
}
