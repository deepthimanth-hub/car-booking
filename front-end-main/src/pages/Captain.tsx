import { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Shield,
  Wallet,
  ArrowRight,
  CheckCircle2,
  Bike,
  Car,
  Navigation,
  Star,
  Users,
  HeadphonesIcon,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useToast } from '@/context/ToastContext';

const benefits = [
  { icon: TrendingUp, title: 'Earn ₹40k+ monthly', desc: 'Top captains earn over ₹40,000 per month with consistent riding.' },
  { icon: Clock, title: 'Flexible hours', desc: 'Work when you want. No minimum hours, no schedules to follow.' },
  { icon: Wallet, title: 'Weekly payouts', desc: 'Get paid every week directly to your bank account or UPI.' },
  { icon: Shield, title: 'Insurance coverage', desc: 'Accidental insurance and medical support on every trip.' },
  { icon: Star, title: 'Incentives & bonuses', desc: 'Earn extra with streak bonuses, referrals, and peak-hour incentives.' },
  { icon: HeadphonesIcon, title: '24/7 Captain support', desc: 'Dedicated helpline and in-app support whenever you need help.' },
];

const steps = [
  { icon: Bike, title: 'Register', desc: 'Sign up with your vehicle and license details online.' },
  { icon: Shield, title: 'Get verified', desc: 'Quick document verification within 24 hours.' },
  { icon: Navigation, title: 'Start riding', desc: 'Accept rides and start earning from day one.' },
];

export default function Captain() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast('Application submitted! We will contact you soon.', 'success');
      setName('');
      setPhone('');
      setCity('');
      setVehicle('');
    }, 800);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden gradient-ink py-16 text-white lg:py-24">
        <div className="absolute inset-0">
          <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute right-10 top-40 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
        </div>

        <div className="container-page relative">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-300">
                <Bike className="h-4 w-4" /> Become a Captain
              </div>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                Drive your vehicle.
                <br />
                <span className="text-gradient-brand">Earn on your terms.</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-ink-300">
                Turn your bike, auto, or cab into a steady income. Join 200,000+ captains
                who choose when and where to ride.
              </p>

              <div className="mt-8 flex flex-wrap gap-6">
                <div>
                  <p className="text-3xl font-extrabold">₹40k+</p>
                  <p className="text-sm text-ink-400">Monthly earnings</p>
                </div>
                <div className="border-l border-white/10 pl-6">
                  <p className="text-3xl font-extrabold">2M+</p>
                  <p className="text-sm text-ink-400">Riders waiting</p>
                </div>
                <div className="border-l border-white/10 pl-6">
                  <p className="text-3xl font-extrabold">0%</p>
                  <p className="text-sm text-ink-400">Signup fees</p>
                </div>
              </div>

              <div className="mt-8">
                <Button variant="accent" size="lg" to="#register" rightIcon={<ArrowRight className="h-5 w-5" />}>
                  Start Earning Today
                </Button>
              </div>
            </div>

            {/* Captain illustration */}
            <div className="relative hidden justify-center lg:flex">
              <svg viewBox="0 0 400 400" className="h-96 w-96 animate-float">
                <circle cx="200" cy="200" r="170" fill="rgba(255,255,255,0.04)" />
                <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(31,170,130,0.25)" strokeWidth="2" strokeDasharray="8 6" />
                {/* Helmet */}
                <g transform="translate(130, 100)">
                  <path d="M70 15 C35 15 20 45 20 80 C20 100 28 115 35 122 L105 122 C112 115 120 100 120 80 C120 45 105 15 70 15 Z" fill="#1faa82" />
                  <path d="M20 80 C20 95 25 105 30 110 L110 110 C115 105 120 95 120 80" fill="#0f6c54" />
                  <path d="M70 15 C55 15 48 22 44 32 L96 32 C92 22 85 15 70 15 Z" fill="#42c49a" />
                  <rect x="40" y="55" width="60" height="28" rx="6" fill="#0c4638" opacity="0.7" />
                  <path d="M20 122 L120 122 L113 135 L27 135 Z" fill="#ff9d2e" />
                </g>
                {/* Earnings card */}
                <g transform="translate(250, 200)">
                  <rect x="0" y="0" width="120" height="70" rx="18" fill="white" opacity="0.95" />
                  <circle cx="25" cy="35" r="14" fill="#1faa82" />
                  <text x="25" y="39" textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">₹</text>
                  <rect x="48" y="20" width="55" height="10" rx="5" fill="#1f2330" />
                  <rect x="48" y="38" width="40" height="7" rx="3.5" fill="#aeb6c6" />
                  <rect x="48" y="52" width="50" height="7" rx="3.5" fill="#d4d8e1" />
                </g>
                {/* Stars */}
                <g fill="#ff9d2e" opacity="0.7">
                  <circle cx="60" cy="60" r="3" />
                  <circle cx="340" cy="80" r="4" />
                  <circle cx="330" cy="320" r="3" />
                  <circle cx="70" cy="330" r="2.5" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Why join us</span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">Benefits that matter</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all hover:shadow-card">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <b.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-accent-600">Get started</span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink-900 sm:text-4xl">Three steps to start earning</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="relative text-center">
                <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-card ring-4 ring-brand-50">
                  <step.icon className="h-7 w-7 text-brand-600" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-soft">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration form */}
      <section id="register" className="py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-xl">
            <div className="rounded-3xl border border-ink-100 bg-white p-8 shadow-card">
              <div className="text-center">
                <h2 className="text-2xl font-extrabold text-ink-900">Register as a Captain</h2>
                <p className="mt-2 text-ink-500">Fill in your details and we'll get you started within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <Input
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 90000 12345"
                  required
                />
                <Input
                  label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bengaluru"
                  required
                />
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-ink-700">Vehicle Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Bike', 'Auto', 'Cab'].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVehicle(v)}
                        className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-semibold transition-all ${
                          vehicle === v
                            ? 'border-brand-500 bg-brand-50 text-brand-700'
                            : 'border-ink-200 text-ink-500 hover:border-brand-300'
                        }`}
                      >
                        {v === 'Bike' && <Bike className="h-4 w-4" />}
                        {v === 'Auto' && <Navigation className="h-4 w-4" />}
                        {v === 'Cab' && <Car className="h-4 w-4" />}
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <Button type="submit" fullWidth size="lg" loading={loading} rightIcon={!loading ? <ArrowRight className="h-5 w-5" /> : undefined}>
                  {loading ? 'Submitting...' : 'Submit Application'}
                </Button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-4 text-xs text-ink-400">
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-success-500" /> No signup fee</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-success-500" /> Quick approval</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4 text-brand-500" /> 200k+ captains</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
