import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, pictureFor, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = { title: 'Nothing here' };

export default function NotFound() {
  const picture = pictureFor('music');
  return (
    <Inside look="music" {...picture}>
      <Tabs />
      <Open {...picture} title="This gate doesn’t go anywhere." lead="The page you were after has moved, or was never here." className="mild">
        <a className="go red" href="/">
          Back to the sentence
        </a>
      </Open>
      <End look="music" />
      <Menu />
    </Inside>
  );
}
