import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { RideOption } from '@/data/mockData';
import { formatINR } from '@/data/mockData';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';

interface ServiceCardProps {
  option: RideOption;
  index: number;
}

export default function ServiceCard({ option, index }: ServiceCardProps) {
  const gradients = [
    'from-brand-500 to-brand-700',
    'from-accent-400 to-accent-600',
    'from-ink-700 to-ink-900',
  ];

  return (
    <div
      className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-gradient-to-br ${gradients[index]} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />

      <div className="relative">
        <div className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${gradients[index]} text-white shadow-soft`}>
          <RideTypeIcon type={option.id} className="h-10 w-10" />
        </div>

        <h3 className="text-xl font-bold text-ink-900">{option.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{option.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {option.features.map((f) => (
            <span key={f} className="rounded-lg bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-600">
              {f}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-ink-100 pt-4">
          <div>
            <p className="text-xs text-ink-400">Starting from</p>
            <p className="text-2xl font-extrabold text-ink-900">{formatINR(option.baseFare)}</p>
          </div>
          <Link
            to="/book"
            className="flex items-center gap-1.5 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-brand-600"
          >
            Book <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
