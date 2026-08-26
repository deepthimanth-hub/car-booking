import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ChevronRight, Route } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';
import { rideHistory, formatINR } from '@/data/mockData';
import type { RideStatus } from '@/data/mockData';

const tabs: { id: RideStatus; label: string }[] = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

const statusStyles: Record<string, string> = {
  upcoming: 'bg-brand-100 text-brand-700',
  ongoing: 'bg-accent-100 text-accent-700',
  completed: 'bg-success-100 text-success-700',
  cancelled: 'bg-error-100 text-error-600',
};

export default function Rides() {
  const [activeTab, setActiveTab] = useState<RideStatus>('completed');

  const filtered = rideHistory.filter((r) => r.status === activeTab);

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        <h1 className="text-3xl font-extrabold text-ink-900">My Rides</h1>
        <p className="mt-2 text-ink-500">Track and manage all your trips in one place.</p>

        {/* Tabs */}
        <div className="mt-6 flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-ink-900 text-white shadow-soft'
                  : 'bg-white text-ink-500 border-2 border-ink-100 hover:border-ink-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Rides list */}
        <div className="mt-6">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Route className="h-10 w-10" />}
              title={`No ${activeTab} rides`}
              description="When you book rides, they'll appear here for easy access."
              action={<Button to="/book">Book a Ride</Button>}
            />
          ) : (
            <div className="space-y-3">
              {filtered.map((ride) => (
                <Link
                  key={ride.id}
                  to={`/rides/${ride.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card sm:p-5"
                >
                  {/* Icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-100 text-ink-600">
                    <RideTypeIcon type={ride.rideType} className="h-9 w-9" />
                  </div>

                  {/* Trip info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold capitalize text-ink-900">{ride.rideType}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${statusStyles[ride.status]}`}>
                        {ride.status}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-ink-400">
                      <Calendar className="h-3.5 w-3.5" /> {ride.date} · {ride.time}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 truncate text-sm text-ink-600">
                      <span className="truncate">{ride.pickup}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-300" />
                      <span className="truncate">{ride.destination}</span>
                    </div>
                  </div>

                  {/* Fare */}
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-ink-900">
                      {ride.status === 'cancelled' ? '—' : formatINR(ride.fare)}
                    </p>
                    <p className="text-xs text-ink-400">{ride.distance} km</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-ink-300 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
