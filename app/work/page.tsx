import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, pictureFor, Sheet, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'EpiSafe, an epinephrine auto-injector thin enough to live in a phone case. Plus WPI Student Government marketing and drone cinematography.',
};

const Numbers = ({ of }: { of: [string, string][] }) => (
  <dl className="numbers">
    {of.map(([n, l]) => (
      <div key={l}>
        <dt>{n}</dt>
        <dd>{l}</dd>
      </div>
    ))}
  </dl>
);

export default function WorkPage() {
  const picture = pictureFor('music');
  return (
    <Inside look="music" {...picture}>
      <Tabs />
      <Open
        {...picture}
        title="Work"
        lead="A medical device, the public voice of a student government, and a drone. Different rooms, same question: why doesn’t the obvious thing work?"
      />

      <Sheet
        board="EpiSafe"
        posts={['EpiSafe', '11.4 mm', '56%', '0.3 mg']}
        hang={<img src="/walk/injector.jpg" alt="The inside of the injector: two vials, a syringe and orange rails in a black case" loading="lazy" />}
      >
        <p className="with">Medical device. Founder and product lead</p>
        <p className="big">
          An epinephrine auto-injector thin enough to live in your phone case, built for the{' '}
          <strong>56% of people prescribed an EpiPen who don’t carry one.</strong>
        </p>
        <p>
          The problem was never the drug. It’s that the standard injector is bulky and easy to leave behind, so it fails in
          the pocket that stayed home rather than in the emergency room.
        </p>
        <p>
          I lead mechanism design, customer discovery and the regulatory groundwork. The whole design is shaped by one
          constraint above all others: it has to clear the 510(k) substantial-equivalence pathway.
        </p>
        <a className="go" href="/work/episafe/">
          Read the case study
        </a>
      </Sheet>

      <Sheet
        board="Student government"
        posts={['WPI Student Government', 'Marketing Chair', 'Club of the Week']}
        hang={
          <>
            <img src="/assets/opt/sga-cotw-640.webp" alt="A Club of the Week poster" loading="lazy" />
            <img src="/assets/opt/sga-title-640.webp" alt="A Financial Fridays poster" loading="lazy" />
          </>
        }
      >
        <p className="with">Marketing Chair</p>
        <p className="big">
          I run the public voice of WPI’s Student Government: Instagram, TikTok and the website.
        </p>
        <p>
          Elections, Senate recaps, Financial Fridays, Club of the Week, and every external club’s promo request comes
          through marketing.
        </p>
        <Numbers
          of={[
            ['3', 'channels'],
            ['6.8K', 'top post reach'],
            ['Weekly', 'Club of the Week'],
          ]}
        />
      </Sheet>

      <Sheet
        board="Drone and photography"
        posts={['from above', 'from the sidelines']}
        hang={<img src="/walk/woods.jpg" alt="A radio tower over New England woods at sunset, from a drone" loading="lazy" />}
      >
        <p className="with">Worcester and New England</p>
        <p className="big">Aerial cinematography and photography on the ground: events, sports, real estate and product.</p>
        <p>It pays for parts, and it taught me more about composition than any class did.</p>
        <a className="go" href="/book/">
          Book a shoot
        </a>
      </Sheet>

      <End look="music" />
      <Menu />
    </Inside>
  );
}
