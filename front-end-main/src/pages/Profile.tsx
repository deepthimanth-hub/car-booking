import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Route,
  Settings,
  LogOut,
  Edit3,
  Plus,
  Home,
  Briefcase,
  Star,
  ChevronRight,
  Smartphone,
  Banknote,
  Wallet,
  Bell,
  Shield,
  Globe,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { savedLocations, paymentMethods } from '@/data/mockData';

const locationIcons = { home: Home, work: Briefcase, star: Star, map: MapPin };
const paymentIcons = { upi: Smartphone, card: CreditCard, cash: Banknote, wallet: Wallet };

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  if (!user) {
    return (
      <Layout>
        <div className="container-page py-20 text-center">
          <h2 className="text-2xl font-bold text-ink-900">Please log in</h2>
          <p className="mt-2 text-ink-500">You need to be logged in to view your profile.</p>
          <Button className="mt-6" to="/login">Login</Button>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    toast('Profile updated successfully', 'success');
    setEditOpen(false);
  };

  const handleLogout = () => {
    logout();
    toast('You have been logged out', 'info');
    navigate('/');
  };

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-extrabold text-ink-900">My Profile</h1>

          {/* Profile header card */}
          <div className="mt-6 relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
            <div className="absolute right-0 top-0 h-32 w-32 -translate-y-8 translate-x-8 rounded-full bg-brand-100 opacity-50 blur-2xl" />
            <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl gradient-brand text-3xl font-extrabold text-white shadow-soft">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-extrabold text-ink-900">{user.name}</h2>
                <div className="mt-2 space-y-1 text-sm text-ink-500">
                  <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-ink-400" /> {user.email}</p>
                  <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-ink-400" /> {user.phone}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" leftIcon={<Edit3 className="h-4 w-4" />} onClick={() => setEditOpen(true)}>
                Edit
              </Button>
            </div>
          </div>

          {/* Saved locations */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                <MapPin className="h-5 w-5 text-brand-500" /> Saved Locations
              </h3>
              <button className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {savedLocations.map((loc) => {
                const Icon = locationIcons[loc.icon];
                return (
                  <div key={loc.id} className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft transition-all hover:shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-ink-800">{loc.label}</p>
                      <p className="truncate text-sm text-ink-400">{loc.address}</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-ink-300" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payment methods */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                <CreditCard className="h-5 w-5 text-brand-500" /> Payment Methods
              </h3>
              <button className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
            <div className="space-y-2">
              {paymentMethods.map((pm) => {
                const Icon = paymentIcons[pm.type];
                return (
                  <div key={pm.id} className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-100 text-ink-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-ink-800">{pm.label}</p>
                      <p className="text-sm text-ink-400">{pm.detail}</p>
                    </div>
                    {pm.isDefault && (
                      <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">Default</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="mt-6 rounded-2xl border border-ink-100 bg-white p-2 shadow-soft">
            <Link to="/rides" className="flex items-center gap-3 rounded-xl p-3.5 transition-colors hover:bg-ink-50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-ink-600"><Route className="h-5 w-5" /></div>
              <span className="flex-1 font-semibold text-ink-800">Ride History</span>
              <ChevronRight className="h-5 w-5 text-ink-300" />
            </Link>
            <Link to="/offers" className="flex items-center gap-3 rounded-xl p-3.5 transition-colors hover:bg-ink-50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100 text-accent-600"><Star className="h-5 w-5" /></div>
              <span className="flex-1 font-semibold text-ink-800">Offers & Promos</span>
              <ChevronRight className="h-5 w-5 text-ink-300" />
            </Link>
          </div>

          {/* Account settings */}
          <div className="mt-6">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-ink-900">
              <Settings className="h-5 w-5 text-brand-500" /> Account Settings
            </h3>
            <div className="rounded-2xl border border-ink-100 bg-white p-2 shadow-soft">
              {[
                { icon: Bell, label: 'Notifications', desc: 'Manage your push and email alerts' },
                { icon: Shield, label: 'Privacy & Security', desc: 'Password, SOS contacts, data' },
                { icon: Globe, label: 'Language', desc: 'English (India)' },
                { icon: User, label: 'Account Information', desc: 'Verify your identity' },
              ].map((item) => (
                <button key={item.label} className="flex w-full items-center gap-3 rounded-xl p-3.5 text-left transition-colors hover:bg-ink-50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-ink-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-ink-800">{item.label}</p>
                    <p className="text-xs text-ink-400">{item.desc}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-ink-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="mt-6">
            <Button variant="danger" fullWidth size="lg" leftIcon={<LogOut className="h-5 w-5" />} onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Edit modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <div className="space-y-4">
          <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} leftIcon={<User className="h-5 w-5" />} />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} leftIcon={<Mail className="h-5 w-5" />} />
          <Input label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} leftIcon={<Phone className="h-5 w-5" />} />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" fullWidth onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button fullWidth onClick={handleSave}>Save Changes</Button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
