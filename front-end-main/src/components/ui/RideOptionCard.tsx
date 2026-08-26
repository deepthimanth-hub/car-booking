import type { RideOption } from '@/data/mockData';
import { formatINR } from '@/data/mockData';
import { Users, Clock, Check } from 'lucide-react';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';

interface RideOptionCardProps {
  option: RideOption;
  selected: boolean;
  onSelect: () => void;
}

export default function RideOptionCard({ option, selected, onSelect }: RideOptionCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`relative flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
        selected
          ? 'border-brand-500 bg-brand-50 shadow-soft'
          : 'border-ink-200 bg-white hover:border-brand-300 hover:shadow-soft'
      }`}
    >
      {selected && (
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white shadow-soft">
          <Check className="h-3.5 w-3.5" />
        </span>
      )}
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${
          selected ? 'bg-brand-100 text-brand-700' : 'bg-ink-100 text-ink-600'
        }`}
      >
        <RideTypeIcon type={option.id} className="h-10 w-10" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-ink-900">{option.name}</h3>
          <span className="flex items-center gap-1 text-xs text-ink-400">
            <Users className="h-3.5 w-3.5" /> {option.capacity}
          </span>
        </div>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-500">
          <Clock className="h-3.5 w-3.5" /> {option.eta}
        </p>
        <p className="mt-0.5 truncate text-xs text-ink-400">{option.description}</p>
      </div>
      <div className="text-right">
        <p className="text-lg font-extrabold text-ink-900">{formatINR(option.fare)}</p>
        <p className="text-xs text-ink-400">est. fare</p>
      </div>
    </button>
  );
}
