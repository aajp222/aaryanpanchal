import type { Metadata } from 'next';
import Walk from '@/components/walk/Walk';

export const metadata: Metadata = {
  title: { absolute: 'Aaryan Panchal' },
  description: 'I’m Aaryan. I build apps, take photos, write poems, make music and once spent a term on crabs.',
  openGraph: {
    title: 'Aaryan Panchal',
    description: 'I build apps, take photos, write poems, make music and once spent a term on crabs.',
  },
};

/* The homepage is one long walk. See DESIGN.md §11, and components/walk/words.ts for every word on it. */
export default function Home() {
  return (
    <>
      <style>
        {
          'html,body{background:#1c2c48;scroll-behavior:auto;scrollbar-width:none;overflow-anchor:none}html::-webkit-scrollbar{display:none}body>a[href="#main"]{display:none}'
        }
      </style>
      <Walk />
    </>
  );
}
