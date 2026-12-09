// Placeholder "you" doll (SVG). Replace by setting site.dollArt in portfolioData.js
export default function Doll({ className = "" }) {
  return (
    <svg viewBox="0 0 120 220" className={className} aria-hidden="true">
      {/* legs + shoes */}
      <rect x="46" y="150" width="10" height="52" rx="5" fill="#f6d9c4" />
      <rect x="64" y="150" width="10" height="52" rx="5" fill="#f6d9c4" />
      <ellipse cx="49" cy="205" rx="13" ry="7" fill="#7d1630" />
      <ellipse cx="71" cy="205" rx="13" ry="7" fill="#7d1630" />
      {/* arms */}
      <path d="M34 98 Q16 118 22 140" stroke="#f6d9c4" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M86 98 Q104 118 98 140" stroke="#f6d9c4" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* dress */}
      <path d="M40 92 Q60 84 80 92 L100 164 Q60 178 20 164 Z" fill="#ee8da9" stroke="#7d1630" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 150 Q60 162 88 150" stroke="#fde7ee" strokeWidth="3" fill="none" strokeDasharray="2 6" strokeLinecap="round" />
      {/* hair back + bun */}
      <circle cx="60" cy="22" r="14" fill="#3d0a17" />
      <ellipse cx="60" cy="52" rx="33" ry="36" fill="#3d0a17" />
      {/* face */}
      <ellipse cx="60" cy="58" rx="26" ry="28" fill="#f6d9c4" />
      {/* fringe */}
      <path d="M33 52 Q40 26 60 28 Q82 26 87 52 Q74 38 60 40 Q46 38 33 52Z" fill="#3d0a17" />
      {/* face details */}
      <circle cx="50" cy="62" r="2.6" fill="#1c1a4a" />
      <circle cx="70" cy="62" r="2.6" fill="#1c1a4a" />
      <circle cx="43" cy="70" r="5" fill="#f6b3c6" opacity=".8" />
      <circle cx="77" cy="70" r="5" fill="#f6b3c6" opacity=".8" />
      <path d="M54 72 Q60 78 66 72" stroke="#b82b4a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* bow */}
      <path d="M60 24 L42 14 L42 34 Z M60 24 L78 14 L78 34 Z" fill="#b82b4a" stroke="#7d1630" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="60" cy="24" r="4.5" fill="#7d1630" />
    </svg>
  );
}
