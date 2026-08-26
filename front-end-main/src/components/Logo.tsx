interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'dark' | 'light';
}

export default function Logo({ className = '', showText = true, variant = 'dark' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-ink-900';
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl gradient-brand shadow-soft">
        <svg viewBox="0 0 32 32" fill="none" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 7c-3.3 0-6 2.7-6 6v3l-2 4h16l-2-4v-3c0-3.3-2.7-6-6-6z"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="22" r="2.5" fill="#ff9d2e" />
          <path d="M14 25h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      {showText && (
        <span className={`text-xl font-extrabold tracking-tight ${textColor}`}>
          My<span className="text-gradient-brand">Ride</span>
        </span>
      )}
    </div>
  );
}
