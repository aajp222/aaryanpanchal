import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { EMAIL, End, Menu, Open, Sheet, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = {
  title: 'EpiSafe — Case Study',
  description:
    'EpiSafe: an epinephrine auto-injector thin enough to live in a phone case, built for the 56% of people prescribed an EpiPen who do not carry one. Mechanism design, customer discovery and the 510(k) pathway.',
};

const picture = { art: 'device', tall: 'device-tall' };

export default function EpiSafePage() {
  return (
    <Inside look="build" {...picture}>
      <Tabs />
      <Open
        {...picture}
        title="EpiSafe"
        lead="An epinephrine auto-injector thin enough to live in your phone case, built for the 56% of people prescribed an EpiPen who don’t carry one."
      />

      <Sheet board="At a glance" posts={['May 2025', 'patent pending']}>
        <dl className="facts">
          {[
            ['Role', 'Founder and product lead'],
            ['Timeline', 'May 2025 to now'],
            ['Focus', 'Mechanism, discovery, FDA'],
            ['Status', 'Patent pending, CAD complete'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <dl className="numbers">
          {[
            ['56%', 'of patients don’t carry their injector'],
            ['11.4 mm', 'thin enough for a phone case'],
            ['0.3 mg', 'epinephrine dose'],
            ['$6.6B', 'auto-injector market'],
          ].map(([n, l]) => (
            <div key={l}>
              <dt>{n}</dt>
              <dd>{l}</dd>
            </div>
          ))}
        </dl>
      </Sheet>

      <Sheet board="The problem" posts={['the pocket that stayed home', 'carrying it']}>
        <p className="big">The problem isn’t the drug. It’s carrying it.</p>
        <p>
          Epinephrine is the only thing that stops anaphylaxis, and it only works if it’s on you when seconds matter. Yet more
          than half of people prescribed an auto-injector don’t have it when they need it.
        </p>
        <p>
          The reason is mundane and human: the standard injector is bulky, awkward and easy to leave behind. The device isn’t
          failing in the ER. It’s failing in the pocket that stayed home.
        </p>
        <p>
          EpiSafe’s bet is simple. Put the dose where the phone already is. If it lives in the one thing nobody forgets, carry
          rates change.
        </p>
      </Sheet>

      <Sheet
        board="The build"
        posts={['spring force', 'fluid path', 'needle deployment']}
        hang={<img src="/walk/injector.jpg" alt="The internal mechanism: two vials, a syringe and orange rails in a black case" loading="lazy" />}
      >
        <p className="big">Discovery first. CAD second.</p>
        <p>
          The internal injector was redesigned from scratch to fit a phone-case envelope: spring force, fluid path and needle
          deployment all reworked to hit dose equivalence in a fraction of the thickness.
        </p>
        <p>
          CAD is complete and CFD simulations are validating dose delivery against a predicate auto-injector. Provisional
          patents are filed on both the mechanism and the form factor, and a companion iOS app is on TestFlight for closed beta.
        </p>
      </Sheet>

      <Sheet
        board="How it works"
        posts={['one action', '0.3 mg']}
        hang={<img src="/assets/opt/internal-1024.webp" alt="A hand-marked sketch of the injector subassembly" loading="lazy" />}
      >
        <p>
          EpiSafe mounts to the back of a phone like a thin case insert. In an emergency the user, or a bystander, deploys it
          with a single action, delivering a 0.3 mg intramuscular dose the same way a conventional auto-injector does.
        </p>
        <p>
          The companion app handles the parts software is good at: expiry reminders, location, and alerting an emergency
          contact the moment the device is used. The hardware stays dead simple; the phone does the thinking.
        </p>
        <p>
          Every decision is made against one constraint above all others. It has to earn FDA clearance through the 510(k)
          substantial-equivalence pathway.
        </p>
      </Sheet>

      <Sheet
        board="Validated in the room"
        posts={['Demo Day 2025', 'GISA 2026']}
        hang={<img src="/assets/opt/demoday-1024.webp" alt="The EpiSafe team holding a cheque at WPI Demo Day 2025" loading="lazy" />}
      >
        <dl className="steps">
          {[
            ['2025', 'WIRE Group Award, Incubation Stage', '$500 funding, selected out of WPI’s i3 Lab'],
            ['2025', 'Provisional patent filed', 'Mechanism and form factor'],
            ['2026', 'Accepted into GISA', 'Goat Impact Summer Accelerator, WPI’s student startup accelerator'],
          ].map(([year, title, note]) => (
            <div key={title}>
              <dt>{year}</dt>
              <dd>
                <strong>{title}</strong>
                {note}
              </dd>
            </div>
          ))}
        </dl>
      </Sheet>

      <Sheet board="Where it’s going" posts={['bench testing', 'Q4 2026']}>
        <p className="big">Make epinephrine something people actually have on them.</p>
        <p>
          Next: bench testing for dose equivalence, a manufacturable industrial design, and an FDA pre-submission targeted for
          Q4 2026. The north star hasn’t moved.
        </p>
        <p>Want the deeper version? I’m happy to walk through the mechanism, the discovery, or the regulatory plan.</p>
        <a className="go" href={`mailto:${EMAIL}`}>
          Email me
        </a>
      </Sheet>

      <End look="build" />
      <Menu at="build" />
    </Inside>
  );
}
