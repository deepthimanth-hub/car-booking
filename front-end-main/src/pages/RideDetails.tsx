import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Star,
  Phone,
  Download,
  Flag,
  CheckCircle2,
  XCircle,
  CreditCard,
  Smartphone,
  Wallet,
  Banknote,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';
import { rideHistory, formatINR, getRideTypeMeta } from '@/data/mockData';
import { useToast } from '@/context/ToastContext';

const paymentIcons: Record<string, typeof CreditCard> = {
  UPI: Smartphone,
  Card: CreditCard,
  Cash: Banknote,
  Wallet: Wallet,
};

export default function RideDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [rateOpen, setRateOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const ride = rideHistory.find((r) => r.id === id);

  if (!ride) {
    return (
      <Layout>
        <div className="container-page py-20 text-center">
          <h2 className="text-2xl font-bold text-ink-900">Ride not found</h2>
          <p className="mt-2 text-ink-500">This ride doesn't exist or has been removed.</p>
          <Button className="mt-6" to="/rides">Back to My Rides</Button>
        </div>
      </Layout>
    );
  }

  const meta = getRideTypeMeta(ride.rideType);
  const distanceFare = ride.fare - meta.baseFare;
  const PaymentIcon = paymentIcons[ride.paymentMethod] || CreditCard;

  const statusBadge = {
    completed: { label: 'Completed', class: 'bg-success-100 text-success-700', icon: CheckCircle2 },
    cancelled: { label: 'Cancelled', class: 'bg-error-100 text-error-600', icon: XCircle },
    upcoming: { label: 'Upcoming', class: 'bg-brand-100 text-brand-700', icon: Clock },
    ongoing: { label: 'Ongoing', class: 'bg-accent-100 text-accent-700', icon: Clock },
  }[ride.status];

  const StatusIcon = statusBadge.icon;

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

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-ink-900">Ride Details</h1>
              <p className="mt-1 font-mono text-sm text-ink-400">{ride.id}</p>
            </div>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${statusBadge.class}`}>
              <StatusIcon className="h-4 w-4" /> {statusBadge.label}
            </span>
          </div>

          {/* Route card */}
          <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center pt-1">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-brand-500 bg-brand-100" />
                <span className="my-1 h-12 w-0.5 bg-gradient-to-b from-brand-300 to-accent-300" />
                <MapPin className="h-4 w-4 text-accent-500" />
              </div>
              <div className="flex-1 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-400">Pickup</p>
                  <p className="font-semibold text-ink-800">{ride.pickup}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-400">Destination</p>
                  <p className="font-semibold text-ink-800">{ride.destination}</p>
                </div>
              </div>
              <div className="text-right text-sm text-ink-500">
                <p className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {ride.date}</p>
                <p className="mt-1 flex items-center gap-1.5"><Clock className="h-4 w-4" /> {ride.time}</p>
                <p className="mt-1">{ride.distance} km · {ride.duration} min</p>
              </div>
            </div>
          </div>

          {/* Ride type + driver */}
          {ride.driver && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
                <p className="mb-3 text-xs font-semibold uppercase text-ink-400">Ride Type</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-100 text-ink-600">
                    <RideTypeIcon type={ride.rideType} className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="font-bold capitalize text-ink-900">{ride.rideType}</p>
                    <p className="text-sm text-ink-500">{ride.duration} min trip</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
                <p className="mb-3 text-xs font-semibold uppercase text-ink-400">Captain</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-brand text-lg font-bold text-white">
                    {ride.driver.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-ink-900">{ride.driver.name}</p>
                    <p className="flex items-center gap-1 text-sm text-ink-500">
                      <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" /> {ride.driver.rating}
                    </p>
                  </div>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 hover:bg-brand-100">
                    <Phone className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Vehicle details */}
          {ride.driver && (
            <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
              <p className="mb-3 text-xs font-semibold uppercase text-ink-400">Vehicle Details</p>
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-ink-400">Model</p>
                  <p className="font-semibold text-ink-800">{ride.driver.vehicleModel}</p>
                </div>
                <div>
                  <p className="text-ink-400">Number</p>
                  <p className="font-semibold text-ink-800">{ride.driver.vehicleNumber}</p>
                </div>
                <div>
                  <p className="text-ink-400">Color</p>
                  <p className="font-semibold text-ink-800">{ride.driver.vehicleColor}</p>
                </div>
              </div>
            </div>
          )}

          {/* Fare breakdown */}
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase text-ink-400">Fare Breakdown</p>
              <span className="flex items-center gap-1.5 rounded-lg bg-ink-100 px-3 py-1 text-xs font-semibold text-ink-600">
                <PaymentIcon className="h-3.5 w-3.5" /> {ride.paymentMethod}
              </span>
            </div>
            {ride.status === 'cancelled' ? (
              <p className="py-4 text-center text-sm text-ink-500">No fare charged — ride was cancelled.</p>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-ink-600">
                  <span>Base fare ({meta.name})</span>
                  <span>{formatINR(meta.baseFare)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Distance ({ride.distance} km × ₹{meta.perKm})</span>
                  <span>{formatINR(distanceFare)}</span>
                </div>
                <div className="border-t border-ink-100 pt-2 flex justify-between text-base font-bold text-ink-900">
                  <span>Total Paid</span>
                  <span>{formatINR(ride.fare)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Button
              variant="outline"
              leftIcon={<Download className="h-5 w-5" />}
              onClick={() => toast('Receipt downloaded', 'success')}
            >
              Receipt
            </Button>
            <Button
              variant="outline"
              leftIcon={<Flag className="h-5 w-5" />}
              onClick={() => setReportOpen(true)}
            >
              Report Issue
            </Button>
            {ride.status === 'completed' && (
              <Button
                leftIcon={<Star className="h-5 w-5" />}
                onClick={() => setRateOpen(true)}
              >
                Rate Ride
              </Button>
            )}
          </div>

          <div className="mt-6 text-center">
            <Link to="/rides" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              View all rides →
            </Link>
          </div>
        </div>
      </div>

      {/* Rate modal */}
      <Modal open={rateOpen} onClose={() => setRateOpen(false)} title="Rate your ride">
        <div className="text-center">
          {ride.driver && (
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl gradient-brand text-2xl font-bold text-white">
              {ride.driver.name.charAt(0)}
            </div>
          )}
          <p className="font-bold text-ink-900">{ride.driver?.name}</p>
          <p className="text-sm text-ink-500">How was your ride experience?</p>
          <div className="mt-5 flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onMouseEnter={() => setHoverRating(n)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(n)}
              >
                <Star
                  className={`h-9 w-9 transition-all ${
                    (hoverRating || rating) >= n
                      ? 'fill-accent-400 text-accent-400 scale-110'
                      : 'text-ink-200'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="mt-6">
            <Button
              fullWidth
              disabled={rating === 0}
              onClick={() => {
                setRateOpen(false);
                toast(`Thanks for rating ${rating} stars!`, 'success');
                setRating(0);
              }}
            >
              Submit Rating
            </Button>
          </div>
        </div>
      </Modal>

      {/* Report modal */}
      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report an issue">
        <div className="space-y-3">
          {['Captain behavior', 'Route problem', 'Payment issue', 'Vehicle condition', 'Other'].map((issue) => (
            <button
              key={issue}
              onClick={() => {
                setReportOpen(false);
                toast('Issue reported. We will get back to you soon.', 'success');
              }}
              className="flex w-full items-center justify-between rounded-xl border-2 border-ink-200 p-4 text-left text-sm font-semibold text-ink-700 transition-all hover:border-brand-400 hover:bg-brand-50"
            >
              {issue}
              <Flag className="h-4 w-4 text-ink-400" />
            </button>
          ))}
        </div>
      </Modal>
    </Layout>
  );
}
