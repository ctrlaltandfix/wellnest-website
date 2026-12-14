export function VisitArtwork() {
  return (
    <svg className="visit-art" viewBox="0 0 212 166" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sheet" x2=".3" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#e1f5e7"/>
        </linearGradient>
        <linearGradient id="board" x2=".6" y2="1">
          <stop stopColor="#edffb6"/><stop offset="1" stopColor="#aedf65"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-27 104 85)" stroke="#d4ffb6" opacity=".21">
        <ellipse cx="104" cy="85" rx="103" ry="48"/>
        <ellipse cx="104" cy="85" rx="117" ry="60"/>
        <ellipse cx="104" cy="85" rx="132" ry="72"/>
      </g>
      <path fill="#ddff99" d="M24 45q1 11 12 12-11 1-12 12-1-11-12-12 11-1 12-12M163 7q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10M43 124q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8"/>
      <g className="clipboard">
        <g transform="rotate(-11 101 84)">
          <rect x="49" y="24" width="106" height="131" rx="14" fill="#6abc82"/>
          <rect x="49" y="19" width="106" height="131" rx="14" fill="url(#board)"/>
          <rect x="58" y="33" width="88" height="109" rx="8" fill="#9ccc8d"/>
          <rect x="58" y="30" width="88" height="109" rx="8" fill="url(#sheet)" stroke="white" strokeWidth="2"/>
          <path d="M82 35v-9q0-5 5-5h6a9 9 0 1 1 18 0h6q5 0 5 5v9Z" fill="#21634d"/>
          <circle cx="102" cy="20" r="3.5" fill="#e8ffb9"/>
          <path d="M82 34h40" stroke="#469676" strokeWidth="5" strokeLinecap="round"/>
          <path d="M72 54h13m-6.5-6.5v13" stroke="#258562" strokeWidth="5" strokeLinecap="round"/>
          <path d="M96 54h36" stroke="#164f3f" strokeWidth="5" strokeLinecap="round"/>
          {[77,97,117].map(y=><g key={y} transform={`translate(72 ${y})`}>
            <path d="M0 0l4 4 8-9" stroke="#13865e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 0h34" stroke="#a4cdb9" strokeWidth="5" strokeLinecap="round"/>
          </g>)}
        </g>
        <g transform="rotate(30 160 87)">
          <rect x="149" y="32" width="22" height="99" rx="8" fill="#1d7559"/>
          <rect x="149" y="32" width="22" height="25" rx="8" fill="#dcfa97"/>
          <path d="M159 56v72" stroke="#55bc8c" strokeWidth="9"/>
          <path d="M149 49h22" stroke="white" strokeWidth="9"/>
          <path d="M149 127h22l-11 22Z" fill="#ffdfa9"/>
          <path d="M156 141h8l-4 8Z" fill="#133e34"/>
        </g>
      </g>
    </svg>
  );
}
