// Placeholder stage illustration (SVG, 600x700). Replace by setting site.stageArt in portfolioData.js
// Layout: left tower = Work · right tower = University · stairs = Creative
//         top centre = Achievements · bottom heart = Language & Global
export default function StageArt({ className = "" }) {
  const line = "#5c1024";
  const pink = "#f6b3c6";
  const deep = "#ee8da9";
  const pale = "#fde7ee";
  return (
    <svg viewBox="0 0 600 700" className={className} role="img" aria-label="Stage illustration placeholder">
      <rect width="600" height="700" rx="18" fill="#7d1630" />
      <g stroke={line} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* base platform + heart */}
        <path d="M30 560 H570 V650 H30 Z" fill={deep} />
        <path d="M300 640 C210 590 220 545 262 545 C286 545 298 560 300 568 C302 560 314 545 338 545 C380 545 390 590 300 640Z" fill={pale} />
        {/* left tower */}
        <path d="M60 470 V150 H80 V120 H100 V150 H120 V120 H140 V150 H160 V120 H180 V150 H200 V120 H220 V150 H235 V470 Z" fill={pink} />
        <rect x="90" y="190" width="110" height="100" rx="6" fill={pale} />
        <rect x="110" y="250" width="70" height="12" fill={deep} />
        <rect x="118" y="262" width="8" height="28" fill={line} />
        <rect x="164" y="262" width="8" height="28" fill={line} />
        <circle cx="145" cy="228" r="16" fill={deep} />
        <rect x="90" y="330" width="110" height="110" rx="6" fill={pale} />
        <path d="M110 440 V380 H180 V440" fill="none" />
        {/* right tower */}
        <path d="M365 470 V190 H385 V160 H405 V190 H425 V160 H445 V190 H465 V160 H485 V190 H505 V160 H525 V190 H540 V470 Z" fill={pink} />
        <path d="M400 330 V260 Q452 200 505 260 V330 Z" fill={pale} />
        <rect x="395" y="385" width="120" height="55" rx="10" fill={deep} />
        <rect x="395" y="372" width="45" height="22" rx="8" fill={pale} />
        {/* stairs */}
        <path d="M235 470 L235 440 H262 V410 H289 V380 H316 V350 H343 V320 H365 V470 Z" fill={deep} />
        <path d="M235 440 H365 M262 410 H365 M289 380 H365 M316 350 H365" fill="none" />
        {/* centre arch + achievements pedestal */}
        <path d="M235 150 Q300 70 365 150" fill="none" />
        <circle cx="300" cy="110" r="42" fill={pale} />
        <path d="M280 90 H320 V112 Q320 134 300 134 Q280 134 280 112 Z M280 98 H268 V108 Q268 118 282 118 M320 98 H332 V108 Q332 118 318 118 M300 134 V146 M286 148 H314" fill={deep} />
        {/* ground steps */}
        <path d="M30 470 H570 V560 H30 Z" fill={pale} opacity=".6" />
      </g>
    </svg>
  );
}
