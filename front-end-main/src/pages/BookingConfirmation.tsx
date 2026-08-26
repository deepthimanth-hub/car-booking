import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CreditCard,
  Wallet,
  Banknote,
  Smartphone,
  Check,
  Tag,
  X,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import { useBooking } from '@/context/BookingContext';
import { rideOptions, formatINR, offers } from '@/data/mockData';

const paymentOptions = [
  { id: 'upi', label: 'UPI', icon: Smartphone, detail: 'myride@oksbi' },
  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard, detail: '•••• 4242' },
  { id: 'wallet', label: 'MyRide Wallet', icon: Wallet, detail: '₹450 balance' },
  { id: 'cash', label: 'Cash', icon: Banknote, detail: 'Pay after ride' },
];

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const { booking, setPaymentMethod } = useBooking();
  const [selectedPayment, setSelectedPayment] = useState(booking.paymentMethod || 'UPI');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [loading, setLoading] = useState(false);

  const rideOption = rideOptions.find((o) => o.id === booking.rideType);

  if (!booking.rideType) {
    return (
      <Layout>
        <div className="container-page py-20 text-center">
          <h2 className="text-2xl font-bold text-ink-900">No ride selected</h2>
          <Button className="mt-6" to="/book">Start Booking</Button>
        </div>
      </Layout>
    );
  }

  const baseFare = booking.fare;
  const discount = appliedPromo ? offers.find((o) => o.code === appliedPromo)?.maxDiscount || 0 : 0;
  const totalFare = Math.max(baseFare - discount, 0);

  const handleApplyPromo = () => {
    const offer = offers.find((o) => o.code.toUpperCase() === promoCode.toUpperCase());
    if (offer) {
      setAppliedPromo(offer.code);
      setPromoError('');
      setPromoCode('');
    } else {
      setPromoError('Invalid promo code');
      setAppliedPromo(null);
    }
  };

  const handleConfirm = () => {
    setLoading(true);
    setPaymentMethod(selectedPayment);
    setTimeout(() => navigate('/searching'), 800);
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

          <h1 className="text-3xl font-extrabold text-ink-900">Confirm your booking</h1>
          <p className="mt-2 text-ink-500">Review the details and confirm your ride.</p>

          {/* Route summary */}
          <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center pt-1">
                <span className="h-3 w-3 rounded-full border-2 border-brand-500 bg-brand-100" />
                <span className="my-1 h-10 w-0.5 bg-brand-200" />
                <MapPin className="h-4 w-4 text-accent-500" />
              </div>
              <div className="flex-1 space-y-4 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-400">Pickup</p>
                  <p className="font-semibold text-ink-800">{booking.pickup || 'Koramangala 5th Block'}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-400">Destination</p>
                  <p className="font-semibold text-ink-800">{booking.destination || 'MG Road Metro Station'}</p>
                </div>
              </div>
              <div className="text-right text-xs text-ink-400">
                <p className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {booking.dateTime || 'Now'}
                </p>
                <p className="mt-1">~6.2 km</p>
                <p className="mt-1">~18 min</p>
              </div>
            </div>
          </div>

          {/* Selected ride */}
          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
              <span className="text-2xl font-bold capitalize">{rideOption?.name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <p className="font-bold text-ink-900">{rideOption?.name}</p>
              <p className="text-sm text-ink-500">{rideOption?.eta} · {rideOption?.description}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-ink-400">Est. fare</p>
              <p className="text-xl font-extrabold text-ink-900">{formatINR(baseFare)}</p>
            </div>
          </div>

          {/* Promo code */}
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-700">
              <Tag className="h-4 w-4 text-accent-500" /> Promo Code
            </div>
            {appliedPromo ? (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-success-50 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-success-500" />
                  <div>
                    <p className="text-sm font-bold text-success-700">{appliedPromo} applied</p>
                    <p className="text-xs text-success-600">You saved {formatINR(discount)}</p>
                  </div>
                </div>
                <button onClick={() => setAppliedPromo(null)} className="text-ink-400 hover:text-error-500">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter promo code"
                  className="h-11 flex-1 rounded-xl border-2 border-ink-200 bg-white px-4 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-100"
                />
                <Button variant="outline" size="md" onClick={handleApplyPromo}>
                  Apply
                </Button>
              </div>
            )}
            {promoError && <p className="mt-2 text-xs font-medium text-error-600">{promoError}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {offers.slice(0, 3).map((o) => (
                <button
                  key={o.id}
                  onClick={() => { setPromoCode(o.code); }}
                  className="rounded-lg border border-dashed border-ink-200 px-2.5 py-1 text-xs font-mono font-semibold text-ink-500 hover:border-brand-300 hover:text-brand-600"
                >
                  {o.code}
                </button>
              ))}
            </div>
          </div>

          {/* Payment method */}
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-5">
            <p className="mb-3 text-sm font-semibold text-ink-700">Payment Method</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {paymentOptions.map((opt) => {
                const active = selectedPayment.toLowerCase().includes(opt.id) || selectedPayment === opt.label;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedPayment(opt.label)}
                    className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                      active
                        ? 'border-brand-500 bg-brand-50'
                        : 'border-ink-200 hover:border-brand-300'
                    }`}
                  >
                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${active ? 'bg-brand-100 text-brand-700' : 'bg-ink-100 text-ink-500'}`}>
                      <opt.icon className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink-800">{opt.label}</p>
                      <p className="text-xs text-ink-400">{opt.detail}</p>
                    </div>
                    {active && <Check className="h-5 w-5 text-brand-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fare breakdown */}
          <div className="mt-4 rounded-2xl border border-ink-100 bg-white p-5">
            <p className="mb-3 text-sm font-semibold text-ink-700">Fare Breakdown</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>Base fare ({rideOption?.name})</span>
                <span>{formatINR(rideOption?.baseFare || 0)}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>Distance (6.2 km × ₹{rideOption?.perKm})</span>
                <span>{formatINR(baseFare - (rideOption?.baseFare || 0))}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success-600">
                  <span>Discount ({appliedPromo})</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="border-t border-ink-100 pt-2 flex justify-between text-base font-bold text-ink-900">
                <span>Total</span>
                <span>{formatINR(totalFare)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Button fullWidth size="lg" loading={loading} onClick={handleConfirm}>
              {loading ? 'Confirming...' : `Confirm Booking — ${formatINR(totalFare)}`}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
