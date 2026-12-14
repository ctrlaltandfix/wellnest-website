export function TourArtwork() {
  return (
    <svg className="tour-art" viewBox="0 0 208 146" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tour-paper" x2=".45" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#e3f4e6"/>
        </linearGradient>
        <linearGradient id="tour-screen" x2=".65" y2="1">
          <stop stopColor="#318965"/><stop offset="1" stopColor="#0b4236"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-24 105 72)" stroke="#278558" opacity=".2">
        <ellipse cx="105" cy="72" rx="95" ry="43"/>
        <ellipse cx="105" cy="72" rx="110" ry="57"/>
        <ellipse cx="105" cy="72" rx="125" ry="71"/>
      </g>
      <path fill="#24805d" d="M24 33q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M167 9q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M36 109q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7"/>
      <g className="tour-paper">
        <rect x="42" y="31" width="118" height="87" rx="13" fill="#55a483" transform="rotate(-14 101 74)"/>
        <rect x="49" y="32" width="118" height="87" rx="13" fill="#b7ee76" transform="rotate(-4 108 75)"/>
        <g transform="rotate(9 112 70)">
          <rect x="53" y="26" width="118" height="89" rx="12" fill="#aed8c0"/>
          <rect x="53" y="22" width="118" height="89" rx="12" fill="url(#tour-paper)" stroke="#fff" strokeWidth="2"/>
          {[65,73,81].map(cx=><circle key={cx} cx={cx} cy="32" r="2.5" fill="#388868"/>)}
          <rect x="60" y="41" width="103" height="61" rx="7" fill="url(#tour-screen)"/>
          <path d="M69 84l15-15 13 7 16-19 18 10 19-12" stroke="#c7f598" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <circle cx="147" cy="102" r="28" fill="#24523d" stroke="white" strokeWidth="3"/>
        <path d="M140 91q0-3 3-1l17 10q3 2 0 4l-17 10q-3 2-3-1Z" fill="#dbfa97"/>
      </g>
    </svg>
  );
}
