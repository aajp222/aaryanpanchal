import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPieces, getPiece } from '@/lib/content';
import Inside from '@/components/inside/Inside';
import { End, Menu, pictureFor, Sheet, Strips, Tabs } from '@/components/inside/parts';
import Versions, { Verse } from '@/components/inside/Versions';

export function generateStaticParams() {
  return getPieces().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return {};
  return {
    title: `${piece.title} · Writing`,
    description: piece.body.trim().split('\n').slice(0, 2).join(' ').slice(0, 160),
    // Raw and angry drafts stay out of search results unless explicitly opted in.
    robots: piece.index ? undefined : { index: false, follow: false },
  };
}

/** Pieces that have one of his photographs behind them, the same pairs as on the homepage. */
const PHOTO: Record<string, string> = {
  'love-is-like-a-fart': 'rose',
  'am-i-full': 'roses',
  plasticity: 'mum',
  bookmark: 'white',
  'pollo-camero': 'yakitori',
};

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();

  const all = getPieces().sort((a, b) => a.title.localeCompare(b.title));
  const sibling = piece.rawOf ? getPiece(piece.rawOf) : all.find((p) => p.rawOf === piece.slug);
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
  const related = piece.related.map((r) => getPiece(r)!).filter((r) => r && r.slug !== sibling?.slug);
  const photo = PHOTO[slug];
  const picture = photo ? { art: photo, tall: undefined } : pictureFor('poem');

  return (
    <Inside look="poem" {...picture} inset={Boolean(photo)}>
      <Tabs />
      <section className="open piece">
        <picture className="art">
          {picture.tall && <source media="(max-aspect-ratio: 1/1)" srcSet={`/walk/${picture.tall}.jpg`} />}
          <img src={`/walk/${picture.art}.jpg`} alt="" fetchPriority="high" />
        </picture>
        <div className="words">
          <h1>
            <Strips>{piece.title}</Strips>
          </h1>
          {sibling ? (
            <Versions
              shaped={piece.state === 'shaped' ? piece.body : sibling.body}
              raw={piece.state === 'shaped' ? sibling.body : piece.body}
              first={piece.state}
            />
          ) : (
            <Verse text={piece.body} />
          )}
        </div>
      </section>

      <Sheet posts={piece.themes}>
        {piece.chapter && (
          // The yellow tag says where the crab came from. This one says where the poem did.
          <a className="origin" href={`/becoming/${piece.chapter}/`} aria-label="Where this came from">
            <img src="/walk/tag.webp" alt="" width={206} height={417} loading="lazy" />
          </a>
        )}
        <dl className="facts">
          <div>
            <dt>Kind</dt>
            <dd>
              {piece.kind}
              {piece.version > 1 && `, take ${piece.version}`}
            </dd>
          </div>
          {piece.date && piece.date !== 'unknown' && (
            <div>
              <dt>Written</dt>
              <dd>{piece.date}</dd>
            </div>
          )}
          <div>
            <dt>About</dt>
            <dd>{piece.themes.join(', ')}</dd>
          </div>
          {related.length > 0 && (
            <div>
              <dt>Goes with</dt>
              <dd>
                {related.map((r, i) => (
                  <span key={r.slug}>
                    {i > 0 && ', '}
                    <a href={`/writing/${r.slug}/`}>{r.title}</a>
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
        <a className="go red" href={`/writing/${next.slug}/`}>
          Next: {next.title}
        </a>{' '}
        <a className="go" href="/writing/">
          All of them
        </a>
      </Sheet>

      <End look="poem" />
      <Menu at="poem" />
    </Inside>
  );
}
