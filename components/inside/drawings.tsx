import { buildGraph } from '@/lib/graph';
import { getPieces } from '@/lib/content';

/**
 * Working drawings of the builds that have no screenshot, in the same pale line
 * as the crab on indigo. They are drawn from the real thing where there is one:
 * the map from the writing itself, the keys that really have a poem behind
 * them, the beat that really loads first.
 */

const Frame = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 480 360" role="img" aria-label={label} className="drawing" fill="none" stroke="#f7eed6" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    {children}
  </svg>
);

/** Gates, one behind the other, with the sun at the end. */
export function Gates() {
  const all = [...Array(8)].map((_, i) => 0.8 ** i);
  return (
    <Frame label="Gates, one behind the other, with a circle at the end">
      <circle cx="240" cy="168" r="42" pathLength={1} />
      {all.reverse().map((k) => {
        const x = (v: number) => 240 + v * k,
          y = (v: number) => 176 + v * k;
        return (
          <g key={k} fill="#1d3f73" strokeWidth={0.7 + 2.2 * k}>
            <path pathLength={1} d={`M${x(-190)} ${y(170)}V${y(-128)}H${x(-154)}V${y(170)}ZM${x(154)} ${y(170)}V${y(-128)}H${x(190)}V${y(170)}Z`} />
            <path pathLength={1} d={`M${x(-208)} ${y(-98)}H${x(208)}V${y(-76)}H${x(-208)}Z`} />
            <path pathLength={1} d={`M${x(-236)} ${y(-150)}Q${x(0)} ${y(-128)} ${x(236)} ${y(-150)}L${x(228)} ${y(-122)}Q${x(0)} ${y(-104)} ${x(-228)} ${y(-122)}Z`} />
          </g>
        );
      })}
    </Frame>
  );
}

/** The real map: every theme in the writing, and the ones that turn up together. */
export function MapOfIdeas() {
  const { nodes, edges } = buildGraph(),
    big = Math.max(...nodes.map((n) => n.weight)),
    at = new Map(
      nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        return [n.theme, { x: 240 + Math.cos(a) * 150, y: 180 + Math.sin(a) * 150, r: 3 + (n.weight / big) * 10 }];
      }),
    );
  const f = (v: number) => v.toFixed(1);
  return (
    <Frame label={`A ring of ${nodes.length} ideas with lines between the ones that appear together`}>
      <g strokeWidth="1" opacity="0.62">
        {edges
          .filter((e) => e.weight >= 2)
          .map((e) => {
            const a = at.get(e.a)!,
              b = at.get(e.b)!;
            return (
              <path
                key={e.a + e.b}
                pathLength={1}
                d={`M${f(a.x)} ${f(a.y)}Q${f(240 + ((a.x + b.x) / 2 - 240) * 0.4)} ${f(180 + ((a.y + b.y) / 2 - 180) * 0.4)} ${f(b.x)} ${f(b.y)}`}
              />
            );
          })}
      </g>
      <g fill="#1d3f73">
        {[...at].map(([t, p]) => (
          <circle key={t} cx={f(p.x)} cy={f(p.y)} r={f(p.r)} />
        ))}
      </g>
    </Frame>
  );
}

/** The keyboard. The filled keys have something behind them. */
export function Keys() {
  const has = new Set(getPieces().map((p) => p.key));
  return (
    <Frame label="A keyboard with some of the letters filled in">
      {['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((row, r) =>
        [...row].map((k, i) => {
          const x = 24 + r * 20 + i * 43.6,
            y = 104 + r * 52;
          return (
            <g key={k}>
              <rect x={x} y={y} width="37" height="44" pathLength={1} fill={has.has(k) ? '#f7eed6' : 'none'} />
              <text x={x + 18.5} y={y + 29} textAnchor="middle" fontSize="20" fontWeight="700" stroke="none" fill={has.has(k) ? '#1d3f73' : '#f7eed6'}>
                {k}
              </text>
            </g>
          );
        }),
      )}
    </Frame>
  );
}

/** Four tracks, sixteen steps, and the beat it opens with. */
export function Steps() {
  const beat = [
    [0, 7, 10],
    [4, 12],
    [0, 2, 4, 6, 8, 10, 12, 14],
    [0, 7, 10, 14],
  ];
  return (
    <Frame label="A drum pattern on a grid of four rows and sixteen steps">
      {beat.map((on, r) =>
        [...Array(16)].map((_, i) => (
          <rect key={`${r}-${i}`} x={22 + i * 27.4} y={82 + r * 52} width="21" height="40" pathLength={1} fill={on.includes(i) ? '#f7eed6' : 'none'} />
        )),
      )}
    </Frame>
  );
}

export function Terminal() {
  return (
    <Frame label="A terminal window with the words archive trust typed into it">
      <rect x="40" y="60" width="400" height="240" pathLength={1} />
      <path d="M40 92H440" pathLength={1} />
      <g stroke="none" fill="#f7eed6" fontSize="22" fontFamily="var(--f-typed), monospace">
        <text x="64" y="136">&gt; archive trust</text>
        <text x="64" y="172">faith is</text>
        <text x="64" y="204">faith is (raw)</text>
        <text x="64" y="252">&gt;</text>
      </g>
      <rect x="86" y="234" width="12" height="22" fill="#f7eed6" stroke="none" />
    </Frame>
  );
}

/** Index cards with the details left out. */
export function Cards() {
  return (
    <Frame label="A stack of blank index cards">
      {[3, 2, 1, 0].map((i) => (
        <g key={i} fill="#1d3f73" transform={`translate(${i * 26} ${-i * 26})`}>
          <rect x="46" y="136" width="300" height="180" pathLength={1} />
          {!i && (
            <>
              <circle cx="86" cy="178" r="18" pathLength={1} />
              <path pathLength={1} d="M122 172H262M122 190H218M66 232H322M66 256H322M66 280H250" />
            </>
          )}
        </g>
      ))}
    </Frame>
  );
}
