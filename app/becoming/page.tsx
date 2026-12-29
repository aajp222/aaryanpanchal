import type { Metadata } from 'next';
import { getSpine, getSideChapters } from '@/lib/content';
import { paletteFor } from '@/lib/palette';
import { isGated } from '@/lib/gates';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, pictureFor, Tabs } from '@/components/inside/parts';
import ContentsList from '@/components/ui/ContentsList';

export const metadata: Metadata = {
  title: 'Becoming',
  description:
    'A long story in chapters — India, family, wanting, searching, love, faith, leaving, and learning that a heart can break without going back to stone.',
};

/** The light behind a door is where its chapter sits on the arc: grey at Stone, full colour by Flesh. */
const light = (slug: string) => {
  const p = paletteFor(slug);
  return `oklch(${p.accent[0]}% ${(p.accent[1] * p.chroma).toFixed(3)} ${p.accent[2]})`;
};

export default function BecomingIndex() {
  const picture = pictureFor('music');
  return (
    <Inside look="music" {...picture}>
      <Tabs />
      <Open
        {...picture}
        title="Becoming"
        lead="This is the part of the website that isn’t a résumé. It starts with a seven-year-old deciding that strength means becoming impossible to hurt, and it doesn’t finish, because I haven’t."
      />
      <ContentsList
        spine={getSpine().map((c) => ({
          slug: c.slug,
          number: c.number!,
          title: c.title,
          gated: isGated(c.slug),
          color: light(c.slug),
        }))}
        beside={getSideChapters().map((c) => ({ slug: c.slug, title: c.title, gated: false, color: light(c.slug) }))}
      />
      <End look="music" />
      <Menu />
    </Inside>
  );
}
