import { Navigation, MapPin } from 'lucide-react';

interface MapViewProps {
  height?: string;
  showRoute?: boolean;
  showDriver?: boolean;
  dark?: boolean;
  className?: string;
}

export default function MapView({
  height = 'h-full',
  showRoute = true,
  showDriver = true,
  dark = false,
  className = '',
}: MapViewProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl ${
        dark ? 'bg-ink-900' : 'bg-brand-50'
      } ${height} ${className}`}
    >
      {/* Grid background */}
      <div className={`absolute inset-0 ${dark ? 'map-grid-dark' : 'map-grid'}`} />

      {/* Decorative roads */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <path
          d="M0,120 Q200,80 400,200 T800,160"
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.08)' : 'rgba(31,170,130,0.15)'}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M100,0 L120,400"
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(31,170,130,0.1)'}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M300,0 Q280,200 350,400"
          fill="none"
          stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(31,170,130,0.1)'}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      {/* Route line */}
      {showRoute && (
        <svg className="absolute inset-0 h-full w-full">
          <path
            d="M80,300 Q200,200 250,150 Q300,100 500,80"
            fill="none"
            stroke="#1faa82"
            strokeWidth="4"
            strokeDasharray="8 6"
            strokeLinecap="round"
            className="animate-dash"
          />
        </svg>
      )}

      {/* Pickup marker */}
      <div className="absolute left-[12%] top-[72%] flex flex-col items-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-brand-500 shadow-float">
          <span className="h-2 w-2 rounded-full bg-white" />
        </div>
        <div className="mt-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-ink-700 shadow-soft">
          Pickup
        </div>
      </div>

      {/* Destination marker */}
      <div className="absolute right-[18%] top-[18%] flex flex-col items-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-accent-500 shadow-float">
          <MapPin className="h-4 w-4 text-white" />
        </div>
        <div className="mt-1 rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-ink-700 shadow-soft">
          Drop
        </div>
      </div>

      {/* Driver marker */}
      {showDriver && (
        <div className="absolute left-[38%] top-[42%]">
          <div className="relative">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-400/40" />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-ink-900 shadow-float">
              <Navigation className="h-5 w-5 text-brand-400" />
            </div>
          </div>
        </div>
      )}

      {/* Subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
    </div>
  );
}
