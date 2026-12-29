/**
 * The rental kit, drawn to match the crab: flat colour, a dark line round it,
 * specks of paper showing through. They stand in until there are photographs.
 */
const INK = '#1d0f12';

const Print = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <svg viewBox="0 0 320 240" role="img" aria-label={label} className="print" stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" fill="none">
    {children}
    <g stroke="none" fill="#fbf1da" opacity="0.5">
      {[...Array(46)].map((_, i) => {
        const at = (k: number) => {
          const s = Math.sin(i * 91.7 + k) * 43758.5;
          return s - Math.floor(s);
        };
        return <circle key={i} cx={(60 + at(1) * 200).toFixed(1)} cy={(70 + at(2) * 140).toFixed(1)} r={(0.7 + at(3) * 1.2).toFixed(1)} />;
      })}
    </g>
  </svg>
);

const Camera = () => (
  <Print label="Drawing of a camera">
    <path d="M58 88h54l16-30h64l16 30h52q10 0 10 10v98q0 10-10 10H58q-10 0-10-10V98q0-10 10-10Z" fill="#463a3d" />
    <path d="M48 104q22 8 22 46t-22 40Z" fill="#2c2225" />
    <path d="M58 96l14 0-14 16Z" fill="#e23616" strokeWidth="3" />
    <rect x="208" y="76" width="34" height="14" rx="4" fill="#2c2225" />
    <circle cx="164" cy="146" r="56" fill="#2c2225" />
    <circle cx="164" cy="146" r="41" fill="#6f5f62" />
    <circle cx="164" cy="146" r="29" fill="#24487f" />
    <path d="M147 137q5-13 19-14" stroke="#f7eed6" strokeWidth="6" />
    <circle cx="244" cy="116" r="7" fill="#ffc93a" strokeWidth="3" />
  </Print>
);

const Station = ({ big }: { big?: boolean }) => (
  <Print label={big ? 'Drawing of a large power station' : 'Drawing of a small power station'}>
    {big ? (
      <>
        <path d="M94 78V56q0-14 14-14h104q14 0 14 14v22" strokeWidth="15" />
        <path d="M94 78V56q0-14 14-14h104q14 0 14 14v22" stroke="#6f5f62" strokeWidth="6" />
        <rect x="46" y="76" width="228" height="136" rx="12" fill="#e84a22" />
        <rect x="66" y="96" width="82" height="48" fill="#1d0f12" />
        <path d="M80 112h38M80 126h24" stroke="#ffc93a" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={164 + i * 48} y="96" width="38" height="48" rx="5" fill="#fbf6e8" />
            <path d={`M${177 + i * 48} 110v10M${189 + i * 48} 110v10M${183 + i * 48} 131v1`} />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={72 + i * 48} y="166" width="30" height="15" rx="4" fill="#ac2c14" strokeWidth="4" />
        ))}
      </>
    ) : (
      <>
        <path d="M124 100V84q0-10 10-10h52q10 0 10 10v16" strokeWidth="13" />
        <path d="M124 100V84q0-10 10-10h52q10 0 10 10v16" stroke="#6f5f62" strokeWidth="4" />
        <rect x="88" y="98" width="144" height="112" rx="12" fill="#2d5690" />
        <rect x="104" y="114" width="54" height="36" fill="#1d0f12" />
        <path d="M114 128h22M114 138h14" stroke="#ffc93a" strokeWidth="4" />
        <rect x="174" y="114" width="40" height="36" rx="5" fill="#fbf6e8" />
        <path d="M187 124v9M200 124v9M194 141v1" strokeWidth="4" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={108 + i * 38} y="172" width="25" height="13" rx="4" fill="#1d3f73" strokeWidth="4" />
        ))}
      </>
    )}
  </Print>
);

const Cards = () => (
  <Print label="Drawing of two SD cards">
    <g transform="rotate(-11 118 140)">
      <path d="M70 72h66l26 26v112H70Z" fill="#fbf6e8" />
      <rect x="84" y="126" width="64" height="58" fill="#e84a22" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${84 + i * 14} 84v18`} strokeWidth="6" />
      ))}
    </g>
    <g transform="rotate(9 210 140)">
      <path d="M164 72h66l26 26v112h-92Z" fill="#ffc93a" />
      <rect x="178" y="126" width="64" height="58" fill="#24487f" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${178 + i * 14} 84v18`} strokeWidth="6" />
      ))}
    </g>
  </Print>
);

export default function Gear({ id }: { id: string }) {
  if (id === 'nikon-d3400') return <Camera />;
  if (id === 'power-station-large') return <Station big />;
  if (id === 'power-station-small') return <Station />;
  if (id === 'sd-cards') return <Cards />;
  return null;
}
