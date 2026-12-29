import type { Metadata } from 'next';
import Inside from '@/components/inside/Inside';
import { End, Menu, Open, pictureFor, Sheet, Tabs } from '@/components/inside/parts';

export const metadata: Metadata = {
  title: 'Résumé',
  description:
    'Aaryan Panchal — Mechanical Engineering at WPI, Founder & CEO of EpiSafe. Mechanism design, SOLIDWORKS and Shapr3D, SwiftUI and BLE, TIG and MIG welding.',
};

const PDF = '/aaryan-panchal-resume.pdf';

const SKILLS: [string, string][] = [
  ['Design', 'SOLIDWORKS, Shapr3D, Fusion 360, Autodesk Inventor (basic)'],
  ['Manufacturing', 'TIG and MIG welding, engineering drawing interpretation'],
  ['Software & Electronics', 'Python, Swift/SwiftUI, JavaScript, Bluetooth LE, Arduino, Raspberry Pi'],
];

type Role = {
  title: string;
  org: string;
  when: string;
  bullets?: string[];
  /** One page on this site that says more. */
  more?: [href: string, label: string];
};

const ENGINEERING: Role[] = [
  {
    title: 'Founder & CEO',
    org: 'EpiSafe LLC',
    when: 'May 2025 – Present',
    bullets: [
      'Designed and prototyped a compact, patent-pending multi-vial auto-injector with a new plunger mechanism, in Shapr3D and SOLIDWORKS.',
      'Developed a SwiftUI companion app and tested Bluetooth Low Energy battery monitoring against physical hardware.',
      "Implemented recorded phone alerts to saved emergency contacts, sharing the user's location and notifying them that epinephrine has been used.",
      'Won the WIRE Group Award at WPI i3 Lab Demo Day (Sept 2025), earning a chance to pitch to the investor group.',
    ],
    more: ['/work/episafe/', 'Read the case study'],
  },
  {
    title: 'Welding Engineering Intern',
    org: 'Steel-Fab, Inc.',
    when: 'May – Jun 2023',
    bullets: [
      'Performed TIG and MIG welding and interpreted engineering drawings to support fabrication of large metal gears for U.S. government ship applications.',
    ],
  },
];

const PROJECTS: Role[] = [
  {
    title: 'Interactive Qualifying Project',
    org: 'WPI Kyoto Project Center',
    when: 'Aug 2026 – Present',
    bullets: [
      'Researching the role of seafood certification in Fukui, Japan for Fukui Prefectural University; facilitating team meetings and planning stakeholder interviews.',
    ],
    more: ['/fukui/', 'See the project'],
  },
  {
    title: 'Project Lead',
    org: 'FIRST Tech Challenge Robotics',
    when: 'Aug 2020 – May 2024',
    bullets: [
      'Led a one-person team to design, program and test robots; created CAD models and integrated hardware.',
    ],
  },
];

const LEADERSHIP: Role[] = [
  {
    title: 'Marketing Chair',
    org: 'WPI Student Government Association',
    when: 'Jan 2026 – Present',
    bullets: [
      'Manage Instagram and produce promotional graphics and video — roughly 500 new followers and nearly 200,000 views since taking office.',
      'Created the templates for Senate Recap, Club Congress, Club of the Week and Financial Fridays; designed pep rally posters and contributed to merchandise design.',
    ],
  },
  {
    title: 'Community Advisor',
    org: 'WPI Residential Services',
    when: 'Aug 2025 – Present',
    bullets: ["Support residents' academic, social and wellness needs while upholding university policy."],
  },
  {
    title: 'Sports Media Assistant',
    org: 'WPI Athletics',
    when: 'Aug 2024 – Present',
    bullets: ['Produce and manage live sports broadcasts for FloSports. Produce Media Days for athletes.'],
  },
  {
    title: 'DJ Host & Wedding Assistant',
    org: 'Central Mass Productions',
    when: 'Aug 2024 – Aug 2025',
    bullets: ['Hosted live bingo events and supported wedding event production.'],
  },
];

function Roles({ roles }: { roles: Role[] }) {
  return roles.map((r) => (
    <article key={r.org} className="role">
      <p className="when">{r.when}</p>
      <div>
        <h3>{r.title}</h3>
        <p className="org">{r.org}</p>
        {r.bullets && (
          <ul>
            {r.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {r.more && (
          <a className="more" href={r.more[0]}>
            {r.more[1]}
          </a>
        )}
      </div>
    </article>
  ));
}

/** What the gates beside a sheet say, the way the real ones carry a company's name and a date. */
const posts = (roles: Role[]) => roles.flatMap((r) => [r.org, r.when]);

export default function ResumePage() {
  const picture = pictureFor('crab');
  return (
    <Inside look="crab" {...picture}>
      <Tabs at="resume" />
      <Open
        {...picture}
        title="Aaryan Panchal"
        lead="Mechanical engineering at WPI. Founder and CEO of EpiSafe. Worcester, MA."
      >
        <a className="go red" href={PDF} download>
          Download the PDF
        </a>
        <a className="go" href="https://linkedin.com/in/aaryanpanchal" target="_blank" rel="noopener">
          LinkedIn
        </a>
        <a className="go" href="https://episafe.co" target="_blank" rel="noopener">
          episafe.co
        </a>
      </Open>

      <Sheet board="School" posts={['Worcester Polytechnic', 'M.S. May 2029', 'B.S. May 2028']}>
        <article className="role">
          <p className="when">May 2028 and 2029</p>
          <div>
            <h3>Worcester Polytechnic Institute</h3>
            <p className="org">Worcester, MA</p>
            <ul>
              <li>B.S. Mechanical Engineering, May 2028</li>
              <li>M.S. Mechanical Engineering, May 2029</li>
              <li>Relevant coursework: Continuum Mechanics (graduate), Heat Transfer, Stress Analysis.</li>
            </ul>
          </div>
        </article>
      </Sheet>

      <Sheet board="Skills" posts={SKILLS.map(([k]) => k)}>
        <dl className="pairs">
          {SKILLS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Sheet>

      <Sheet board="Engineering" posts={posts(ENGINEERING)}>
        <Roles roles={ENGINEERING} />
      </Sheet>
      <Sheet board="Projects" posts={posts(PROJECTS)}>
        <Roles roles={PROJECTS} />
      </Sheet>
      <Sheet board="Leadership and more" posts={posts(LEADERSHIP)}>
        <Roles roles={LEADERSHIP} />
      </Sheet>

      <End look="crab" />
      <Menu />
    </Inside>
  );
}
