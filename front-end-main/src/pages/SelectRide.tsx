import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, MapPin, Navigation } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import RideOptionCard from '@/components/ui/RideOptionCard';
import { useBooking } from '@/context/BookingContext';
import { rideOptions } from '@/data/mockData';
import type { RideType } from '@/data/mockData';

export default function SelectRide() {
  const navigate = useNavigate();
  const { booking, setRideType, setFare } = useBooking();
  const [selected, setSelected] = useState<RideType | null>(booking.rideType);

  const handleContinue = () => {
    if (!selected) return;
    const opt = rideOptions.find((o) => o.id === selected)!;
    setRideType(selected);
    setFare(opt.fare);
    navigate('/booking-confirmation');
  };

  if (!booking.pickup && !booking.destination) {
    return (
      <Layout>
        <div className="container-page py-20">
          <div className="mx-auto max-w-md text-center">
            <h2 className="text-2xl font-bold text-ink-900">No trip details yet</h2>
            <p className="mt-2 text-ink-500">Please enter your pickup and destination first.</p>
            <Button className="mt-6" to="/book">Enter Trip Details</Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-800"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          <h1 className="text-3xl font-extrabold text-ink-900">Choose your ride</h1>
          <p className="mt-2 text-ink-500">Select a ride type that fits your needs.</p>

          {/* Trip summary bar */}
          <div className="mt-6 flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
            <div className="flex flex-col items-center">
              <span className="h-3 w-3 rounded-full border-2 border-brand-500 bg-brand-100" />
              <span className="my-1 h-6 w-0.5 bg-brand-200" />
              <MapPin className="h-4 w-4 text-accent-500" />
            </div>
            <div className="flex-1 text-sm">
              <p className="font-semibold text-ink-800">{booking.pickup || 'Koramangala 5th Block'}</p>
              <div className="my-1 h-px bg-ink-100" />
              <p className="font-semibold text-ink-800">{booking.destination || 'MG Road Metro Station'}</p>
            </div>
            <div className="text-right text-xs text-ink-400">
              <p className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {booking.dateTime || 'Now'}
              </p>
              <p className="mt-1">~6.2 km</p>
            </div>
          </div>

          {/* Ride options */}
          <div className="mt-6 space-y-3">
            {rideOptions.map((opt) => (
              <RideOptionCard
                key={opt.id}
                option={opt}
                selected={selected === opt.id}
                onSelect={() => setSelected(opt.id)}
              />
            ))}
          </div>

          {/* Features of selected ride */}
          {selected && (
            <div className="mt-4 animate-fade-up rounded-2xl bg-brand-50 p-4">
              <p className="text-sm font-semibold text-brand-700">
                {rideOptions.find((o) => o.id === selected)?.name} includes:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {rideOptions
                  .find((o) => o.id === selected)!
                  .features.map((f) => (
                    <span key={f} className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-brand-700">
                      {f}
                    </span>
                  ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <Button
              fullWidth
              size="lg"
              disabled={!selected}
              onClick={handleContinue}
              rightIcon={<ArrowRight className="h-5 w-5" />}
            >
              {selected ? `Continue — ${rideOptions.find((o) => o.id === selected)?.name}` : 'Select a ride to continue'}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
