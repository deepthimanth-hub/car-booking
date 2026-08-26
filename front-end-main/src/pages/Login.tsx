import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    if (!email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Please enter a valid email';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      login(email);
      toast('Welcome back to MyRide!', 'success');
      navigate('/');
    }, 800);
  };

  return (
    <Layout showFooter={false}>
      <div className="flex min-h-screen">
        {/* Left side — form */}
        <div className="flex w-full flex-col justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-20">
          <div className="mx-auto w-full max-w-sm">
            <Link to="/" className="inline-block">
              <Logo />
            </Link>

            <h1 className="mt-8 text-3xl font-extrabold text-ink-900">Welcome back</h1>
            <p className="mt-2 text-ink-500">Log in to book rides, track trips, and manage your account.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                error={errors.email}
                leftIcon={<Mail className="h-5 w-5" />}
              />

              <div>
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  error={errors.password}
                  leftIcon={<Lock className="h-5 w-5" />}
                  rightIcon={
                    <button type="button" onClick={() => setShowPassword((p) => !p)} className="text-ink-400 hover:text-ink-700">
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  }
                />
                <div className="mt-2 flex justify-end">
                  <button type="button" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                    Forgot password?
                  </button>
                </div>
              </div>

              <Button type="submit" fullWidth size="lg" loading={loading} rightIcon={!loading ? <ArrowRight className="h-5 w-5" /> : undefined}>
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-ink-200" />
              <span className="text-xs font-semibold text-ink-400">OR</span>
              <div className="h-px flex-1 bg-ink-200" />
            </div>

            <Button variant="outline" fullWidth size="lg" onClick={() => { login('guest@myride.app'); toast('Logged in as guest', 'success'); navigate('/'); }}>
              Continue as Guest
            </Button>

            <p className="mt-8 text-center text-sm text-ink-500">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-brand-600 hover:text-brand-700">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Right side — illustration */}
        <div className="relative hidden overflow-hidden gradient-brand lg:block lg:w-1/2">
          <div className="absolute inset-0">
            <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute right-0 bottom-20 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl" />
          </div>
          <div className="relative flex h-full flex-col justify-center px-20 text-white">
            <h2 className="text-4xl font-extrabold leading-tight">
              Your ride,
              <br />in minutes.
            </h2>
            <p className="mt-4 max-w-sm text-lg text-white/80">
              Book bikes, autos, and cabs with transparent fares and live tracking — all in one app.
            </p>
            <div className="mt-8 space-y-3">
              {['Fast pickup in under 5 minutes', 'No surge pricing, ever', '24/7 captain support'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 className="h-5 w-5 text-brand-300" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
