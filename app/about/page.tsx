import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { EMAIL, End, Menu, Open, Sheet, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Aaryan Panchal: mechanical engineering at WPI, founder of EpiSafe, Marketing Chair of Student Government. More interested in the question behind the question.',
};

const picture = { art: 'about', tall: 'about-tall' };

export default function AboutPage() {
  return (
    <Inside look="crab" {...picture}>
      <Tabs />
      <Open {...picture} title="I’m more interested in the question behind the question." className="mild" />

      <Sheet
        board="The question"
        posts={['why leave it at home?', 'the question behind it']}
        hang={<img src="/walk/injector.jpg" alt="The inside of the EpiSafe injector" loading="lazy" />}
      >
        <p className="big">
          When we started EpiSafe, the obvious question was how do we make a smaller auto-injector? The better one was:{' '}
          <strong>why do more than half of people prescribed epinephrine leave it at home?</strong>
        </p>
        <p>
          That second question is what I engineer toward. I’m studying Mechanical Engineering at WPI (stress, materials,
          thermodynamics) and spending the rest of my time running customer-discovery interviews, reading FDA guidance, and
          turning messy human needs into hardware people will actually carry.
        </p>
        <p>
          I work best at the seam between the bench and the boardroom: close enough to the CAD to know what’s possible, close
          enough to the patient to know what matters, and close enough to the regulation to know what it’ll take to ship.
        </p>
      </Sheet>

      <Sheet
        board="Outside of that"
        posts={['fly a drone', 'argue about food', 'write more than I publish']}
        hang={
          <>
            <img src="/walk/drone.jpg" alt="New England in autumn, from a drone" loading="lazy" />
            <img src="/walk/tempura.jpg" alt="A tempura stall in Kyoto at night" loading="lazy" />
          </>
        }
      >
        <p className="big">
          I <a href="/book/">fly a drone</a>, run marketing for a student government, argue about food, and{' '}
          <a href="/writing/">write a great deal more than I publish</a>.
        </p>
      </Sheet>

      <Sheet
        board="In short"
        posts={['Worcester, Massachusetts', 'WPI']}
        hang={<img src="/assets/opt/team-2025-1024.webp" alt="The EpiSafe team at WPI, with the school’s goat" loading="lazy" />}
      >
        <dl className="facts">
          {[
            ['Currently', 'Founder of EpiSafe, mechanical engineering at WPI'],
            ['Based in', 'Worcester, Massachusetts'],
            ['Team', '5 engineers and operators'],
            ['Focused on', 'Medical devices, product, leadership'],
            ['Ask me about', 'Designing around regulation'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </div>
        </dl>
      </Sheet>

      <Sheet posts={['Leominster', 'Sughad', 'Fukui']}>
        <p className="big">There is a longer version of all this. It starts at a door.</p>
        <a className="go red" href="/#life">
          Walk back to the door
        </a>
      </Sheet>

      <End look="crab" />
      <Menu />
    </Inside>
  );
}
