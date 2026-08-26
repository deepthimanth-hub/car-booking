import type { RideType } from '@/data/mockData';

interface IconProps {
  className?: string;
}

export function BikeIcon({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="44" r="9" stroke="currentColor" strokeWidth="3" />
      <circle cx="48" cy="44" r="9" stroke="currentColor" strokeWidth="3" />
      <path
        d="M16 44L28 30h10l6 14M38 30l-4-10h6M34 20l2-4h4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M28 30l-2-8M48 44L40 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="44" r="2.5" fill="currentColor" />
      <circle cx="48" cy="44" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function AutoIcon({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 44V30c0-2 1-4 3-5l6-4c2-1 3-3 3-5v-3h14v3c0 2 1 4 3 5l6 4c2 1 3 3 3 5v14"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 44h48"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="18" cy="48" r="6" stroke="currentColor" strokeWidth="3" />
      <circle cx="46" cy="48" r="6" stroke="currentColor" strokeWidth="3" />
      <path d="M24 30h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 44v-6h24v6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function CabIcon({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14 44V32c0-2 1-4 3-5l4-3c2-1 3-3 3-5v-3h16v3c0 2 1 4 3 5l4 3c2 1 3 3 3 5v12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 44h44"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="20" cy="48" r="5" stroke="currentColor" strokeWidth="3" />
      <circle cx="44" cy="48" r="5" stroke="currentColor" strokeWidth="3" />
      <path d="M18 38h28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 21h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function RideTypeIcon({ type, className }: { type: RideType; className?: string }) {
  if (type === 'bike') return <BikeIcon className={className} />;
  if (type === 'auto') return <AutoIcon className={className} />;
  return <CabIcon className={className} />;
}
