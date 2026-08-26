export default function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="250" cy="250" r="200" fill="#eefcf6" />
      <circle cx="250" cy="250" r="200" stroke="#d6f7e9" strokeWidth="2" strokeDasharray="6 6" />

      {/* City skyline */}
      <g opacity="0.15">
        <rect x="60" y="280" width="40" height="80" rx="4" fill="#0f6c54" />
        <rect x="105" y="250" width="50" height="110" rx="4" fill="#0f6c54" />
        <rect x="160" y="220" width="35" height="140" rx="4" fill="#0f6c54" />
        <rect x="305" y="240" width="45" height="120" rx="4" fill="#0f6c54" />
        <rect x="355" y="270" width="40" height="90" rx="4" fill="#0f6c54" />
        <rect x="400" y="290" width="35" height="70" rx="4" fill="#0f6c54" />
      </g>

      {/* Road */}
      <path d="M50 360 Q250 340 450 360" stroke="#aeb6c6" strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M50 360 Q250 340 450 360" stroke="white" strokeWidth="2" strokeDasharray="10 10" fill="none" />

      {/* Bike */}
      <g transform="translate(180, 280)">
        {/* Shadow */}
        <ellipse cx="50" cy="85" rx="45" ry="6" fill="#1f2330" opacity="0.1" />
        {/* Wheels */}
        <circle cx="15" cy="70" r="14" fill="none" stroke="#1f2330" strokeWidth="4" />
        <circle cx="15" cy="70" r="6" fill="#1f2330" />
        <circle cx="85" cy="70" r="14" fill="none" stroke="#1f2330" strokeWidth="4" />
        <circle cx="85" cy="70" r="6" fill="#1f2330" />
        {/* Body */}
        <path d="M15 70 L35 45 L65 45 L85 70" stroke="#1faa82" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M35 45 L30 30 L45 30" stroke="#1faa82" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Rider */}
        <circle cx="50" cy="25" r="10" fill="#ff9d2e" />
        <path d="M42 35 Q50 50 58 35" stroke="#ff9d2e" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M50 35 L50 55" stroke="#ff9d2e" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Floating route pin */}
      <g transform="translate(120, 120)">
        <path d="M0 0 C-15 0 -25 12 -25 25 C-25 45 0 70 0 70 C0 70 25 45 25 25 C25 12 15 0 0 0 Z" fill="#ff9d2e" />
        <circle cx="0" cy="25" r="8" fill="white" />
      </g>

      {/* Floating card - ETA */}
      <g transform="translate(330, 100)">
        <rect x="0" y="0" width="120" height="60" rx="16" fill="white" />
        <rect x="0" y="0" width="120" height="60" rx="16" fill="none" stroke="#eceef2" strokeWidth="2" />
        <circle cx="22" cy="30" r="10" fill="#1faa82" />
        <path d="M18 30 L21 33 L27 27" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="40" y="16" width="60" height="8" rx="4" fill="#1f2330" />
        <rect x="40" y="30" width="45" height="6" rx="3" fill="#aeb6c6" />
        <rect x="40" y="42" width="55" height="6" rx="3" fill="#d4d8e1" />
      </g>

      {/* Floating card - Fare */}
      <g transform="translate(340, 280)">
        <rect x="0" y="0" width="110" height="55" rx="16" fill="white" />
        <rect x="0" y="0" width="110" height="55" rx="16" fill="none" stroke="#eceef2" strokeWidth="2" />
        <rect x="14" y="14" width="40" height="10" rx="5" fill="#1f2330" />
        <rect x="14" y="30" width="60" height="6" rx="3" fill="#aeb6c6" />
        <circle cx="85" cy="30" r="14" fill="#eefcf6" />
        <text x="85" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f6c54">₹80</text>
      </g>

      {/* Stars / sparkles */}
      <g fill="#ff9d2e" opacity="0.6">
        <circle cx="80" cy="80" r="3" />
        <circle cx="420" cy="60" r="4" />
        <circle cx="60" cy="200" r="2.5" />
        <circle cx="440" cy="200" r="3" />
        <circle cx="200" cy="60" r="2" />
      </g>
    </svg>
  );
}
