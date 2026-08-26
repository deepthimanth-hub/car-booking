import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from 'lucide-react';
import Layout from '@/components/Layout';
import { useBooking } from '@/context/BookingContext';

export default function Searching() {
  const navigate = useNavigate();
  const { booking } = useBooking();
  const [dots, setDots] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setDots((d) => (d + 1) % 4), 500);
    const timeout = setTimeout(() => navigate('/ride/RIDE-2026-0853'), 3500);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <Layout showFooter={false}>
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-brand-50 to-white px-4">
        {/* Animated radar */}
        <div className="relative mb-12 flex h-56 w-56 items-center justify-center">
          <span className="absolute h-full w-full animate-pulse-ring rounded-full bg-brand-200/60" />
          <span className="absolute h-40 w-40 animate-pulse-ring rounded-full bg-brand-300/50" style={{ animationDelay: '0.6s' }} />
          <span className="absolute h-28 w-28 animate-pulse-ring rounded-full bg-brand-400/40" style={{ animationDelay: '1.2s' }} />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full gradient-brand shadow-float">
            <Navigation className="h-10 w-10 text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-ink-900">
          Finding your Captain{'.'.repeat(dots)}
        </h1>
        <p className="mt-3 text-center text-ink-500">
          We're matching you with the nearest available captain near{' '}
          <span className="font-semibold text-ink-700">{booking.pickup || 'your location'}</span>.
        </p>

        {/* Trip info */}
        <div className="mt-8 flex items-center gap-6 rounded-2xl bg-white/80 px-6 py-4 shadow-soft backdrop-blur-sm">
          <div className="text-center">
            <p className="text-xs text-ink-400">Ride type</p>
            <p className="text-sm font-bold capitalize text-ink-800">{booking.rideType || 'Bike'}</p>
          </div>
          <div className="h-8 w-px bg-ink-200" />
          <div className="text-center">
            <p className="text-xs text-ink-400">Est. fare</p>
            <p className="text-sm font-bold text-ink-800">₹{booking.fare || 80}</p>
          </div>
          <div className="h-8 w-px bg-ink-200" />
          <div className="text-center">
            <p className="text-xs text-ink-400">Payment</p>
            <p className="text-sm font-bold text-ink-800">{booking.paymentMethod || 'UPI'}</p>
          </div>
        </div>

        <p className="mt-8 text-sm text-ink-400">This usually takes a few seconds...</p>
      </div>
    </Layout>
  );
}
