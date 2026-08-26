import { useState, useRef, useEffect } from 'react';
import { MapPin, Search, X, Clock } from 'lucide-react';
import { popularLocations } from '@/data/mockData';

interface LocationInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  icon?: 'pickup' | 'destination';
  showIcon?: boolean;
  error?: string;
  id?: string;
}

export default function LocationInput({
  label,
  value,
  onChange,
  placeholder = 'Search location...',
  icon = 'pickup',
  showIcon = true,
  error,
  id,
}: LocationInputProps) {
  const [focused, setFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleChange = (v: string) => {
    onChange(v);
    if (v.length > 0) {
      setSuggestions(
        popularLocations.filter((loc) =>
          loc.toLowerCase().includes(v.toLowerCase())
        )
      );
    } else {
      setSuggestions(popularLocations.slice(0, 5));
    }
  };

  const handleFocus = () => {
    setFocused(true);
    if (value.length === 0) {
      setSuggestions(popularLocations.slice(0, 5));
    }
  };

  return (
    <div className="relative w-full" ref={ref}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink-700">
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2.5 rounded-xl border-2 bg-white transition-all duration-200 ${
          error
            ? 'border-error-300'
            : focused
            ? 'border-brand-400 ring-4 ring-brand-100'
            : 'border-ink-200'
        }`}
      >
        {showIcon && (
          <span className="pl-3.5">
            {icon === 'pickup' ? (
              <span className="flex h-5 w-5 items-center justify-center">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-500 bg-brand-100" />
              </span>
            ) : (
              <MapPin className="h-5 w-5 text-accent-500" />
            )}
          </span>
        )}
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="h-12 w-full bg-transparent text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="pr-3 text-ink-300 hover:text-ink-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-error-600">{error}</p>}

      {focused && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-float animate-scale-in">
          <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
            {value ? 'Suggestions' : 'Popular locations'}
          </div>
          <ul className="max-h-64 overflow-y-auto">
            {suggestions.map((loc) => (
              <li key={loc}>
                <button
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange(loc);
                    setFocused(false);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-ink-50"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-100 text-ink-400">
                    {icon === 'pickup' ? <Clock className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  </span>
                  <span className="text-sm font-medium text-ink-800">{loc}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
