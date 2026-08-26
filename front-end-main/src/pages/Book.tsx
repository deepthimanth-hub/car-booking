import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import LocationInput from '@/components/ui/LocationInput';
import { useBooking } from '@/context/BookingContext';
import { popularLocations } from '@/data/mockData';

export default function Book() {
  const navigate = useNavigate();
  const { setPickup, setDestination, setDateTime } = useBooking();
  const [pickup, setPickupLocal] = useState('Koramangala 5th Block');
  const [destination, setDestinationLocal] = useState('');
  const [dateTime, setDateTimeLocal] = useState('');
  const [errors, setErrors] = useState<{ pickup?: string; destination?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSwap = () => {
    setPickupLocal(destination);
    setDestinationLocal(pickup);
  };

  const handleContinue = () => {
    const errs: { pickup?: string; destination?: string } = {};
    if (!pickup) errs.pickup = 'Pickup location is required';
    if (!destination) errs.destination = 'Destination is required';
    if (pickup === destination && pickup) errs.destination = 'Pickup and destination cannot be the same';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setPickup(pickup);
    setDestination(destination);
    setDateTime(dateTime || 'Now');
    setTimeout(() => navigate('/select-ride'), 600);
  };

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        <div className="mx-auto max-w-2xl">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-ink-800"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          <h1 className="text-3xl font-extrabold text-ink-900">Where to?</h1>
          <p className="mt-2 text-ink-500">Enter your trip details to see available rides.</p>

          <div className="mt-8 rounded-3xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
            {/* Pickup + Destination with swap */}
            <div className="relative">
              <div className="space-y-4">
                <LocationInput
                  label="Pickup location"
                  value={pickup}
                  onChange={setPickupLocal}
                  placeholder="Where are you now?"
                  icon="pickup"
                  error={errors.pickup}
                  id="book-pickup"
                />
                <LocationInput
                  label="Destination"
                  value={destination}
                  onChange={setDestinationLocal}
                  placeholder="Where to?"
                  icon="destination"
                  error={errors.destination}
                  id="book-destination"
                />
              </div>

              {/* Swap button */}
              <button
                onClick={handleSwap}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-500 shadow-soft transition-all hover:rotate-180 hover:border-brand-400 hover:text-brand-600"
                aria-label="Swap locations"
              >
                <ArrowRight className="h-4 w-4 rotate-90" />
              </button>
            </div>

            {/* Date & time */}
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-semibold text-ink-700">
                Date & Time
              </label>
              <div className="flex items-center gap-2.5 rounded-xl border-2 border-ink-200 bg-white px-3.5 transition-all focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
                <Calendar className="h-5 w-5 text-ink-400" />
                <input
                  type="datetime-local"
                  value={dateTime}
                  onChange={(e) => setDateTimeLocal(e.target.value)}
                  className="h-12 w-full bg-transparent text-sm text-ink-900 focus:outline-none"
                />
              </div>
              <p className="mt-1.5 text-xs text-ink-400">
                Leave empty to ride now
              </p>
            </div>

            {/* Popular locations */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-ink-700">Popular destinations</p>
              <div className="flex flex-wrap gap-2">
                {popularLocations.slice(0, 6).map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setDestinationLocal(loc)}
                    className="flex items-center gap-1.5 rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-xs font-medium text-ink-600 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <MapPin className="h-3.5 w-3.5" /> {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Button
                fullWidth
                size="lg"
                loading={loading}
                onClick={handleContinue}
                rightIcon={!loading ? <ArrowRight className="h-5 w-5" /> : undefined}
              >
                Continue to Ride Selection
              </Button>
            </div>
          </div>

          {/* Trip summary */}
          {(pickup || destination) && (
            <div className="mt-6 rounded-2xl bg-brand-50 p-5">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center pt-1">
                  <span className="h-3 w-3 rounded-full border-2 border-brand-500 bg-brand-100" />
                  <span className="my-1 h-8 w-0.5 bg-brand-200" />
                  <MapPin className="h-4 w-4 text-accent-500" />
                </div>
                <div className="flex-1 text-sm">
                  <div>
                    <p className="text-xs text-ink-400">PICKUP</p>
                    <p className="font-semibold text-ink-800">{pickup || 'Not set'}</p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-ink-400">DESTINATION</p>
                    <p className="font-semibold text-ink-800">{destination || 'Not set'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="flex items-center gap-1 text-xs text-ink-400">
                    <Clock className="h-3.5 w-3.5" /> {dateTime || 'Now'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
