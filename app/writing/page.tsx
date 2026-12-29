import type { Metadata } from 'next';
import { getPieces, getPiece, themeIndex } from '@/lib/content';
import Instrument, { type Playable } from '@/components/scenes/Instrument';
import ArchiveBrowser, { type Entry } from '@/components/ui/ArchiveBrowser';
import Inside from '@/components/inside/Inside';
import { MapOfIdeas } from '@/components/inside/drawings';
import { End, Menu, Open, pictureFor, Sheet, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Poems, songs, half-thoughts, prayers, jokes and drafts that contradict each other. Press a key to open one.',
};

const excerpt = (body: string, lines = 4) =>
  body.trim().split('\n').slice(0, lines).join('\n');

export default function WritingPage() {
  const pieces = getPieces();

  const playable: Playable[] = pieces
    .filter((p) => p.key)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      key: p.key,
      tone: p.tone,
      kind: p.kind,
      excerpt: excerpt(p.body, 5),
    }));

  const entries: Entry[] = pieces
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      kind: p.kind,
      state: p.state,
      themes: p.themes,
      hasSibling: Boolean(p.rawOf ? getPiece(p.rawOf) : pieces.find((o) => o.rawOf === p.slug)),
      excerpt: excerpt(p.body, 3),
      key: p.key,
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  const picture = pictureFor('poem');
  return (
    <Inside look="poem" {...picture}>
      <Tabs />
      <Open
        {...picture}
        title="Writing"
        lead="Poems, songs, prayers, jokes, and drafts that disagree with each other. All of it is left the way it was written, because the point isn’t the finished thing. It’s watching a thought change when a person does."
      />
      <section className="sheet fade yellow" data-posts={['press a letter', 'pull a slip'].join('|')}>
        <div className="paper">
          <Instrument pieces={playable} />
        </div>
      </section>
      <ArchiveBrowser entries={entries} themes={themeIndex().map((t) => t.theme)} />
      <Sheet board="The map" posts={['trust', 'love', 'grief', 'god', 'humor', 'family']} hang={<MapOfIdeas />}>
        <p className="big">All of it again, as a picture of how the ideas are tangled together.</p>
        <a className="go red" href="/becoming/map/">
          Open the map
        </a>
      </Sheet>
      <End look="poem" />
      <Menu at="poem" />
    </Inside>
  );
}
