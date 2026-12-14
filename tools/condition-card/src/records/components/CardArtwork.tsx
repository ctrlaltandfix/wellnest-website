// Decorative paper illustrations share the same scale and perspective.
export function CardArtwork({ kind }: { kind: "report" | "calendar" }) {
  const report = kind === "report";
  const accent = report ? "#25855e" : "#e0ff95";
  return (
    <svg aria-hidden="true" className="card-art" viewBox="0 0 212 150" fill="none">
      <defs>
        <linearGradient id={kind + "-paper"} x2=".4" y2="1">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#e3f4e6" />
        </linearGradient>
        <linearGradient id={kind + "-lime"} x2=".7" y2="1">
          <stop stopColor="#eeffbc" /><stop offset="1" stopColor="#b4ec66" />
        </linearGradient>
      </defs>
      <g stroke={accent} opacity=".2" transform="rotate(-22 110 78)">
        <ellipse cx="110" cy="78" rx="112" ry="51" />
        <ellipse cx="110" cy="78" rx="129" ry="66" />
        <ellipse cx="110" cy="78" rx="147" ry="81" />
      </g>
      <path fill={accent} d="M28 32q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11M177 12q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9M35 114q1 6 7 7-6 1-7 7-1-6-7-7 6-1 7-7"/>
      {report ? (
        <g className="paper-shadow">
          <rect x="56" y="22" width="91" height="113" rx="11" fill="#57aa83" transform="rotate(-14 101 78)"/>
          <rect x="65" y="20" width="91" height="114" rx="10" fill="url(#report-lime)" transform="rotate(-4 110 77)"/>
          <g transform="rotate(10 118 76)">
            <rect x="73" y="13" width="90" height="117" rx="10" fill="#b5d7c4"/>
            <rect x="73" y="10" width="90" height="117" rx="10" fill="url(#report-paper)" stroke="#fff" strokeWidth="2"/>
            <path d="M89 29h12m-6-6v12" stroke="#218361" strokeWidth="5" strokeLinecap="round"/>
            <path d="M112 27h35" stroke="#225b49" strokeWidth="5" strokeLinecap="round"/>
            <path d="M112 36h23M88 94h58m-58 10h38" stroke="#afcfc0" strokeWidth="4" strokeLinecap="round"/>
            <path d="M87 71l14-9 11 6 19-20 15 9v24H87Z" fill="#c6f18d"/>
            <path d="M87 71l14-9 11 6 19-20 15 9" stroke="#1b8566" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/>
          </g>
          <circle cx="158" cy="109" r="25" fill="#15523f" stroke="#f3ffe8" strokeWidth="3"/>
          <path d="M147 109l7 7 15-16" stroke="#dfff94" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      ) : (
        <g className="paper-shadow">
          <g transform="rotate(-9 107 79)">
            <rect x="47" y="35" width="119" height="95" rx="14" fill="#8cbaa8"/>
            <rect x="47" y="31" width="119" height="95" rx="14" fill="#c1dfd2"/>
            <rect x="47" y="26" width="119" height="95" rx="14" fill="url(#calendar-paper)"/>
            <path d="M47 55V39q0-14 14-14h91q14 0 14 14v16Z" fill="url(#calendar-lime)"/>
            {[72,141].map(x => <g key={x}><circle cx={x} cy="39" r="7" fill="#4c896a"/><path d={`M${x} 38V17`} stroke="#fff" strokeWidth="7" strokeLinecap="round"/></g>)}
            {Array.from({length:15}, (_,i) => <rect key={i} x={62 + i%5*19} y={65 + Math.floor(i/5)*17} width="11" height="9" rx="3" fill="#b9d6ca"/>)}
            <circle cx="86" cy="87" r="12" fill="#186149"/>
            <path d="M81 87l3 3 7-7" stroke="#dcfa97" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="rotate(-42 152 108)">
            <rect x="116" y="94" width="73" height="33" rx="16.5" fill="#78b995"/>
            <rect x="116" y="90" width="73" height="33" rx="16.5" fill="url(#calendar-lime)"/>
            <path d="M153 90h19.5a16.5 16.5 0 0 1 0 33H153Z" fill="#2ca57a"/>
            <path d="M126 101q3-5 10-5h29" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".65"/>
          </g>
        </g>
      )}
    </svg>
  );
}
