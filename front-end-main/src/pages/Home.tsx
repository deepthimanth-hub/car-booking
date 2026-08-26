import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Zap,
  Wallet,
  ShieldCheck,
  MapPin,
  Navigation,
  Clock,
  Search,
  Bike,
  Car,
  Tag,
  Star,
  TrendingUp,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import LocationInput from '@/components/ui/LocationInput';
import ServiceCard from '@/components/ui/ServiceCard';
import HeroIllustration from '@/components/illustrations/HeroIllustration';
import { RideTypeIcon } from '@/components/icons/VehicleIcons';
import { rideOptions, offers, formatINR } from '@/data/mockData';
import { useBooking } from '@/context/BookingContext';

const features = [
  {
    icon: Zap,
    title: 'Fast Pickup',
    description: 'Captains arrive in under 5 minutes on average. No more waiting on the curb.',
    color: 'bg-brand-100 text-brand-700',
    span: 'lg:col-span-2',
  },
  {
    icon: Wallet,
    title: 'Affordable Pricing',
    description: 'Transparent fares with no surge. Pay what you see.',
    color: 'bg-accent-100 text-accent-700',
    span: '',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Rides',
    description: 'Verified captains, real-time tracking, and 24/7 support on every ride.',
    color: 'bg-ink-100 text-ink-700',
    span: '',
  },
  {
    icon: MapPin,
    title: 'Live Ride Tracking',
    description: 'Follow your ride from pickup to drop with precise GPS tracking and share your trip with loved ones.',
    color: 'bg-success-100 text-success-700',
    span: 'lg:col-span-2',
  },
];

const steps = [
  {
    icon: Search,
    title: 'Enter Pickup & Destination',
    description: 'Tell us where you are and where you want to go.',
  },
  {
    icon: Bike,
    title: 'Choose Your Ride',
    description: 'Pick from bike, auto, or cab based on your needs and budget.',
  },
  {
    icon: Navigation,
    title: 'Confirm Your Booking',
    description: 'Review your fare and ride details, then confirm in one tap.',
  },
  {
    icon: MapPin,
    title: 'Track Your Ride',
    description: 'Watch your captain arrive and follow the journey live.',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const { booking, setPickup, setDestination, setDateTime } = useBooking();
  const [pickup, setPickupLocal] = useState('');
  const [destination, setDestinationLocal] = useState('');
  const [dateTime, setDateTimeLocal] = useState('');
  const [errors, setErrors] = useState<{ pickup?: string; destination?: string }>({});

  const handleBook = () => {
    const errs: { pickup?: string; destination?: string } = {};
    if (!pickup) errs.pickup = 'Please enter a pickup location';
    if (!destination) errs.destination = 'Please enter a destination';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setPickup(pickup);
    setDestination(destination);
    setDateTime(dateTime || 'Now');
    navigate('/select-ride');
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0">
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
          <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-accent-200/30 blur-3xl" />
        </div>

        <div className="container-page relative py-12 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Left: Text + booking widget */}
            <div className="animate-fade-up">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-700">
                <span className="flex h-2 w-2">
                  <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                Now serving 25+ cities across India
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
                Your ride,
                <br />
                <span className="text-gradient-brand">in minutes.</span>
              </h1>

              <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-600">
                Book a bike, auto, or cab with a tap. Fast pickup, transparent fares,
                and live tracking — every single time.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" onClick={handleBook} rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Book a Ride
                </Button>
                <Button size="lg" variant="outline" to="/captain">
                  Drive & Earn
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-8 flex gap-8">
                <div>
                  <p className="text-2xl font-extrabold text-ink-900">2M+</p>
                  <p className="text-sm text-ink-500">Happy riders</p>
                </div>
                <div className="border-l border-ink-200 pl-8">
                  <p className="text-2xl font-extrabold text-ink-900">5 min</p>
                  <p className="text-sm text-ink-500">Avg. pickup</p>
                </div>
                <div className="border-l border-ink-200 pl-8">
                  <p className="text-2xl font-extrabold text-ink-900">4.9★</p>
                  <p className="text-sm text-ink-500">Captain rating</p>
                </div>
              </div>
            </div>

            {/* Right: Booking widget + illustration */}
            <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
              <div className="absolute -top-8 right-0 hidden lg:block">
                <HeroIllustration className="h-64 w-64 animate-float" />
              </div>

              <div className="relative rounded-3xl border border-ink-100 bg-white p-6 shadow-float sm:p-8">
                <h2 className="mb-5 text-lg font-bold text-ink-900">Book your ride</h2>

                <div className="space-y-4">
                  <LocationInput
                    label="Pickup location"
                    value={pickup}
                    onChange={setPickupLocal}
                    placeholder="Where are you now?"
                    icon="pickup"
                    error={errors.pickup}
                    id="hero-pickup"
                  />

                  <LocationInput
                    label="Destination"
                    value={destination}
                    onChange={setDestinationLocal}
                    placeholder="Where to?"
                    icon="destination"
                    error={errors.destination}
                    id="hero-destination"
                  />

                  <div>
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
                  </div>

                  {/* Ride type quick select */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-ink-700">
                      Ride type
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {rideOptions.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setPickupLocal(pickup || 'Koramangala 5th Block');
                            setDestinationLocal(destination || 'MG Road Metro Station');
                          }}
                          className="flex flex-col items-center gap-1 rounded-xl border-2 border-ink-200 py-3 text-ink-600 transition-all hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                        >
                          <RideTypeIcon type={opt.id} className="h-7 w-7" />
                          <span className="text-xs font-semibold">{opt.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button fullWidth size="lg" onClick={handleBook} rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Book Ride
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ride Services */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">
              Our Services
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
              A ride for every journey
            </h2>
            <p className="mt-4 text-lg text-ink-500">
              Whether you're zipping through traffic or heading out with the whole group,
              we've got the right ride for you.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {rideOptions.map((opt, i) => (
              <ServiceCard key={opt.id} option={opt} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — varied bento layout */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-accent-600">
              Why MyRide
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
              Built for your everyday commute
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`group relative overflow-hidden rounded-3xl border border-ink-100 bg-ink-50/50 p-7 transition-all hover:shadow-card ${f.span}`}
              >
                <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${f.color}`}>
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.description}</p>
                <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br from-brand-100 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">
              How It Works
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
              Four taps to your destination
            </h2>
          </div>

          <div className="relative grid gap-8 md:grid-cols-4">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 md:block" />

            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-card ring-4 ring-brand-50">
                  <step.icon className="h-7 w-7 text-brand-600" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers preview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-accent-600">
                Save More
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">
                Offers you'll love
              </h2>
            </div>
            <Button variant="ghost" size="sm" to="/offers" rightIcon={<ChevronRight className="h-4 w-4" />}>
              View all
            </Button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offers.slice(0, 3).map((offer) => {
              const gradients = {
                brand: 'from-brand-600 to-brand-800',
                accent: 'from-accent-500 to-accent-700',
                ink: 'from-ink-800 to-ink-950',
              };
              return (
                <div
                  key={offer.id}
                  className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradients[offer.color]} p-6 text-white shadow-card`}
                >
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
                  <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/5" />
                  <div className="relative">
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                      <Tag className="h-3.5 w-3.5" /> {offer.discount}
                    </div>
                    <h3 className="text-xl font-bold">{offer.title}</h3>
                    <p className="mt-1.5 text-sm text-white/80">{offer.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="rounded-lg border-2 border-dashed border-white/40 px-3 py-1.5 font-mono text-sm font-bold tracking-wider">
                        {offer.code}
                      </div>
                      <span className="text-xs text-white/70">Exp {offer.expiry.slice(5)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Captain / Earn section */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl gradient-ink p-8 text-white sm:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-accent-500/15 blur-3xl" />

            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-brand-400">
                  Earn With Us
                </span>
                <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                  Become a Captain.
                  <br />
                  <span className="text-gradient-brand">Drive on your terms.</span>
                </h2>
                <p className="mt-4 max-w-md text-lg text-ink-300">
                  Turn your vehicle into a steady income. Flexible hours, weekly payouts,
                  and the freedom to choose your rides.
                </p>

                <div className="mt-6 flex flex-wrap gap-6">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <TrendingUp className="h-5 w-5 text-brand-400" />
                    </div>
                    <div>
                      <p className="text-lg font-bold">₹40k+</p>
                      <p className="text-sm text-ink-400">Avg. monthly earnings</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <Clock className="h-5 w-5 text-brand-400" />
                    </div>
                    <div>
                      <p className="text-lg font-bold">Flexible</p>
                      <p className="text-sm text-ink-400">Your own hours</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button variant="accent" size="lg" to="/captain" rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Start Earning
                  </Button>
                </div>
              </div>

              {/* Captain illustration */}
              <div className="relative hidden justify-center lg:flex">
                <svg viewBox="0 0 300 300" className="h-72 w-72">
                  <circle cx="150" cy="150" r="130" fill="rgba(255,255,255,0.05)" />
                  <circle cx="150" cy="150" r="130" fill="none" stroke="rgba(31,170,130,0.3)" strokeWidth="2" strokeDasharray="6 6" />
                  {/* Helmet */}
                  <g transform="translate(100, 80)">
                    <path d="M50 10 C25 10 15 30 15 55 C15 70 20 80 25 85 L75 85 C80 80 85 70 85 55 C85 30 75 10 50 10 Z" fill="#1faa82" />
                    <path d="M15 55 C15 65 18 72 22 75 L78 75 C82 72 85 65 85 55" fill="#0f6c54" />
                    <path d="M50 10 C40 10 35 15 32 22 L68 22 C65 15 60 10 50 10 Z" fill="#42c49a" />
                    <rect x="30" y="40" width="40" height="20" rx="4" fill="#0c4638" opacity="0.6" />
                    <path d="M15 85 L85 85 L80 95 L20 95 Z" fill="#ff9d2e" />
                  </g>
                  {/* Stars */}
                  <g fill="#ff9d2e" opacity="0.7">
                    <circle cx="50" cy="50" r="3" />
                    <circle cx="250" cy="80" r="4" />
                    <circle cx="240" cy="220" r="3" />
                    <circle cx="60" cy="230" r="2.5" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
