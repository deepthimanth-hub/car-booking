import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Phone,
  MessageSquare,
  Shield,
  X,
  Star,
  Navigation,
  Clock,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import MapView from '@/components/ui/MapView';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';
import { useBooking } from '@/context/BookingContext';
import { drivers, formatINR } from '@/data/mockData';

type RidePhase = 'arriving' | 'ongoing' | 'completed';

export default function ActiveRide() {
  const navigate = useNavigate();
  const { booking } = useBooking();
  const [phase, setPhase] = useState<RidePhase>('arriving');
  const [eta, setEta] = useState(5);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const driver = booking.rideType ? drivers[booking.rideType] : drivers.bike;

  useEffect(() => {
    const interval = setInterval(() => {
      setEta((e) => Math.max(0, e - 1));
      setProgress((p) => Math.min(100, p + 2));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (eta === 0 && phase === 'arriving') {
      setPhase('ongoing');
      setEta(18);
    }
  }, [eta, phase]);

  const phaseLabel =
    phase === 'arriving' ? 'Captain is on the way' : phase === 'ongoing' ? 'On the way to destination' : 'Ride completed';

  return (
    <Layout showFooter={false}>
      <div className="flex flex-col lg:flex-row">
        {/* Map area */}
        <div className="relative h-[45vh] flex-1 lg:h-screen">
          <MapView height="h-full" showRoute showDriver />

          {/* Top overlay */}
          <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between bg-gradient-to-b from-white/90 to-transparent px-4 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-soft">
              <span className={`h-2 w-2 rounded-full ${phase === 'completed' ? 'bg-success-500' : 'bg-brand-500'} animate-pulse`} />
              <span className="text-sm font-bold text-ink-800">{phaseLabel}</span>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-800 shadow-soft">
              {phase === 'arriving' ? `${eta} min away` : phase === 'ongoing' ? `${eta} min to drop` : 'Arrived'}
            </div>
          </div>

          {/* Progress bar */}
          {phase === 'ongoing' && (
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/30">
              <div
                className="h-full gradient-brand transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Ride details panel */}
        <div className="w-full bg-white lg:w-[420px] lg:overflow-y-auto lg:shadow-float">
          <div className="p-5">
            {/* Driver info */}
            <div className="rounded-3xl border border-ink-100 bg-ink-50/50 p-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-brand text-xl font-bold text-white shadow-soft">
                    {driver.name.charAt(0)}
                  </div>
                  <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-success-500 text-white">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-ink-900">{driver.name}</p>
                  <p className="flex items-center gap-1 text-sm text-ink-500">
                    <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" /> {driver.rating} · {driver.trips} trips
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-400">Vehicle</p>
                  <p className="text-sm font-bold text-ink-800">{driver.vehicleNumber}</p>
                  <p className="text-xs text-ink-400">{driver.vehicleModel}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <RideTypeIcon type={booking.rideType || 'bike'} className="h-7 w-7" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold capitalize text-ink-800">{booking.rideType || 'Bike'}</p>
                  <p className="text-xs text-ink-400">{driver.vehicleColor}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-ink-400">Fare</p>
                  <p className="text-lg font-extrabold text-ink-900">{formatINR(booking.fare || 80)}</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-1.5 rounded-2xl border-2 border-ink-200 bg-white py-4 text-ink-700 transition-all hover:border-brand-400 hover:bg-brand-50">
                <Phone className="h-5 w-5 text-brand-600" />
                <span className="text-xs font-semibold">Call</span>
              </button>
              <button className="flex flex-col items-center gap-1.5 rounded-2xl border-2 border-ink-200 bg-white py-4 text-ink-700 transition-all hover:border-brand-400 hover:bg-brand-50">
                <MessageSquare className="h-5 w-5 text-brand-600" />
                <span className="text-xs font-semibold">Message</span>
              </button>
              <button
                onClick={() => setSosOpen(true)}
                className="flex flex-col items-center gap-1.5 rounded-2xl border-2 border-error-200 bg-error-50 py-4 text-error-600 transition-all hover:border-error-400 hover:bg-error-100"
              >
                <Shield className="h-5 w-5" />
                <span className="text-xs font-semibold">SOS</span>
              </button>
            </div>

            {/* Trip route */}
            <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-4">
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center pt-1">
                  <span className="h-3 w-3 rounded-full border-2 border-brand-500 bg-brand-100" />
                  <span className="my-1 h-8 w-0.5 bg-brand-200" />
                  <MapPin className="h-4 w-4 text-accent-500" />
                </div>
                <div className="flex-1 space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-ink-400">PICKUP</p>
                    <p className="font-semibold text-ink-800">{booking.pickup || 'Koramangala 5th Block'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-ink-400">DROP</p>
                    <p className="font-semibold text-ink-800">{booking.destination || 'MG Road Metro Station'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment info */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-ink-900 p-4 text-white">
              <div>
                <p className="text-xs text-ink-400">Payment via {booking.paymentMethod || 'UPI'}</p>
                <p className="text-lg font-bold">{formatINR(booking.fare || 80)}</p>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-ink-300">
                <Clock className="h-4 w-4" /> {booking.dateTime || 'Now'}
              </div>
            </div>

            {/* Cancel / Complete */}
            <div className="mt-4">
              {phase === 'completed' ? (
                <Button fullWidth size="lg" onClick={() => navigate('/rides')} rightIcon={<CheckCircle2 className="h-5 w-5" />}>
                  Ride Complete — Rate & Finish
                </Button>
              ) : (
                <Button fullWidth variant="danger" size="lg" onClick={() => setCancelOpen(true)} leftIcon={<X className="h-5 w-5" />}>
                  Cancel Ride
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cancel modal */}
      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel this ride?">
        <p className="text-sm text-ink-500">
          You may be charged a small cancellation fee if the captain is already on the way.
          Are you sure you want to cancel?
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="outline" fullWidth onClick={() => setCancelOpen(false)}>
            Keep Ride
          </Button>
          <Button
            variant="danger"
            fullWidth
            onClick={() => { setCancelOpen(false); navigate('/rides'); }}
          >
            Yes, Cancel
          </Button>
        </div>
      </Modal>

      {/* SOS modal */}
      <Modal open={sosOpen} onClose={() => setSosOpen(false)} title="Emergency SOS">
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl bg-error-50 p-4">
            <Shield className="h-8 w-8 text-error-500" />
            <div>
              <p className="text-sm font-bold text-error-700">Emergency assistance</p>
              <p className="text-xs text-error-600">Your live location and ride details will be shared.</p>
            </div>
          </div>
          <div className="space-y-2">
            <button className="flex w-full items-center justify-between rounded-xl border-2 border-ink-200 p-4 text-left hover:border-error-300">
              <div>
                <p className="text-sm font-bold text-ink-800">Call Emergency (112)</p>
                <p className="text-xs text-ink-400">Connect to national emergency helpline</p>
              </div>
              <Phone className="h-5 w-5 text-error-500" />
            </button>
            <button className="flex w-full items-center justify-between rounded-xl border-2 border-ink-200 p-4 text-left hover:border-error-300">
              <div>
                <p className="text-sm font-bold text-ink-800">Share trip with contacts</p>
                <p className="text-xs text-ink-400">Send live location to your emergency contacts</p>
              </div>
              <Navigation className="h-5 w-5 text-error-500" />
            </button>
          </div>
          <Button variant="danger" fullWidth onClick={() => setSosOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
