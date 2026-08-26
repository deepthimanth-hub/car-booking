import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Logo from '@/components/Logo';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name) errs.name = 'Name is required';
    else if (name.length < 2) errs.name = 'Name is too short';
    if (!email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Please enter a valid email';
    if (!phone) errs.phone = 'Phone number is required';
    else if (phone.length < 10) errs.phone = 'Please enter a valid phone number';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (!confirm) errs.confirm = 'Please confirm your password';
    else if (confirm !== password) errs.confirm = 'Passwords do not match';
    if (!agree) errs.agree = 'Please accept the terms to continue';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      register(name, email);
      toast('Account created! Welcome to MyRide.', 'success');
      navigate('/');
    }, 800);
  };

  return (
    <Layout showFooter={false}>
      <div className="flex min-h-screen">
        {/* Left side — illustration */}
        <div className="relative hidden overflow-hidden gradient-ink lg:block lg:w-1/2">
          <div className="absolute inset-0">
            <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="absolute left-0 bottom-20 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />
          </div>
          <div className="relative flex h-full flex-col justify-center px-20 text-white">
            <h2 className="text-4xl font-extrabold leading-tight">
              Join millions of
              <br />happy riders.
            </h2>
            <p className="mt-4 max-w-sm text-lg text-ink-300">
              Create your free account and start riding in minutes. No hidden fees, no surge pricing.
            </p>
            <div className="mt-8 space-y-3">
              {['Free to join, ride when you want', 'Save your favorite locations', 'Exclusive member-only offers'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-ink-200">
                  <CheckCircle2 className="h-5 w-5 text-brand-400" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side — form */}
        <div className="flex w-full flex-col justify-center px-4 py-12 sm:px-6 lg:w-1/2 lg:px-20">
          <div className="mx-auto w-full max-w-sm">
            <Link to="/" className="inline-block">
              <Logo />
            </Link>

            <h1 className="mt-8 text-3xl font-extrabold text-ink-900">Create account</h1>
            <p className="mt-2 text-ink-500">Sign up to start booking rides with MyRide.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aditya Rao"
                error={errors.name}
                leftIcon={<User className="h-5 w-5" />}
              />

              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                error={errors.email}
                leftIcon={<Mail className="h-5 w-5" />}
              />

              <Input
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 90000 12345"
                error={errors.phone}
                leftIcon={<Phone className="h-5 w-5" />}
              />

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                error={errors.password}
                leftIcon={<Lock className="h-5 w-5" />}
                rightIcon={
                  <button type="button" onClick={() => setShowPassword((p) => !p)} className="text-ink-400 hover:text-ink-700">
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                }
              />

              <Input
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter password"
                error={errors.confirm}
                leftIcon={<Lock className="h-5 w-5" />}
              />

              <div>
                <label className="flex items-start gap-2.5 text-sm text-ink-600">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-5 w-5 rounded border-2 border-ink-300 text-brand-600 focus:ring-brand-400"
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/" className="font-semibold text-brand-600">Terms of Service</Link> and{' '}
                    <Link to="/" className="font-semibold text-brand-600">Privacy Policy</Link>
                  </span>
                </label>
                {errors.agree && <p className="mt-1.5 text-xs font-medium text-error-600">{errors.agree}</p>}
              </div>

              <Button type="submit" fullWidth size="lg" loading={loading} rightIcon={!loading ? <ArrowRight className="h-5 w-5" /> : undefined}>
                {loading ? 'Creating account...' : 'Sign Up'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-500">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-brand-600 hover:text-brand-700">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
