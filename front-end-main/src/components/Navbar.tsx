import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown, User, LogOut, Settings, Bike, Car, HelpCircle, Tag, Route, Home } from 'lucide-react';
import Logo from '@/components/Logo';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Book Ride', path: '/book', icon: Bike },
  { label: 'My Rides', path: '/rides', icon: Route },
  { label: 'Offers', path: '/offers', icon: Tag },
  { label: 'Help', path: '/help', icon: HelpCircle },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between sm:h-18">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'text-brand-700'
                    : 'text-ink-600 hover:text-ink-900 hover:bg-ink-100'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <div className="relative hidden lg:block">
              <button
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 rounded-xl border-2 border-ink-200 bg-white py-1.5 pl-1.5 pr-3 transition-all hover:border-brand-300 hover:shadow-soft"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-sm font-bold text-white">
                  {user?.name.charAt(0)}
                </div>
                <span className="text-sm font-semibold text-ink-800">{user?.name.split(' ')[0]}</span>
                <ChevronDown className={`h-4 w-4 text-ink-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-float animate-scale-in">
                  <div className="border-b border-ink-100 px-4 py-3">
                    <p className="text-sm font-bold text-ink-900">{user?.name}</p>
                    <p className="text-xs text-ink-500">{user?.email}</p>
                  </div>
                  <div className="py-1.5">
                    <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50">
                      <User className="h-4 w-4 text-ink-400" /> My Profile
                    </Link>
                    <Link to="/rides" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50">
                      <Route className="h-4 w-4 text-ink-400" /> My Rides
                    </Link>
                    <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-50">
                      <Settings className="h-4 w-4 text-ink-400" /> Settings
                    </Link>
                    <button
                      onClick={() => { logout(); navigate('/'); }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-error-600 hover:bg-error-50"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Button variant="ghost" size="sm" to="/login">
                Login
              </Button>
              <Button variant="primary" size="sm" to="/register">
                Sign Up
              </Button>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink-200 bg-white text-ink-700 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div className="absolute inset-0 top-16 bg-white border-b border-ink-100 shadow-float animate-fade-in">
            <div className="container-page py-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-colors ${
                        active ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-ink-50'
                      }`}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-4 border-t border-ink-100 pt-4">
                {isAuthenticated ? (
                  <>
                    <Link to="/profile" className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
                      <User className="h-5 w-5 text-ink-400" /> My Profile
                    </Link>
                    <button
                      onClick={() => { logout(); navigate('/'); }}
                      className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-error-600 hover:bg-error-50"
                    >
                      <LogOut className="h-5 w-5" /> Logout
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" fullWidth to="/login">
                      Login
                    </Button>
                    <Button variant="primary" fullWidth to="/register">
                      Sign Up
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
