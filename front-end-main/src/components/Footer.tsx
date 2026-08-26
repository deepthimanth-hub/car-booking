import { Link } from 'react-router-dom';
import { Twitter, Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '@/components/Logo';

const footerSections = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/' },
      { label: 'Careers', path: '/captain' },
      { label: 'Help', path: '/help' },
      { label: 'Contact', path: '/help' },
    ],
  },
  {
    title: 'Ride',
    links: [
      { label: 'Book a Ride', path: '/book' },
      { label: 'My Rides', path: '/rides' },
      { label: 'Offers', path: '/offers' },
      { label: 'Earn With Us', path: '/captain' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', path: '/' },
      { label: 'Privacy Policy', path: '/' },
      { label: 'Refund Policy', path: '/' },
      { label: 'Cookie Policy', path: '/' },
    ],
  },
];

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-ink-950 text-ink-300">
      {/* Decorative top gradient line */}
      <div className="h-1 gradient-brand" />
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-brand-600/10 blur-3xl" />
      <div className="absolute -left-32 top-32 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />

      <div className="container-page relative py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
              Your trusted companion for quick, affordable, and reliable rides across the city.
              Book a bike, auto, or cab in seconds.
            </p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2.5 text-sm text-ink-400">
                <Mail className="h-4 w-4 text-brand-400" /> support@myride.app
              </div>
              <div className="flex items-center gap-2.5 text-sm text-ink-400">
                <Phone className="h-4 w-4 text-brand-400" /> 1800-123-4567
              </div>
              <div className="flex items-center gap-2.5 text-sm text-ink-400">
                <MapPin className="h-4 w-4 text-brand-400" /> Bengaluru, India
              </div>
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="lg:col-span-2">
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social + app badges */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Follow Us
            </h4>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-ink-400 transition-all hover:bg-brand-600 hover:text-white"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink-500">
            © 2026 MyRide Technologies. All rights reserved.
          </p>
          <p className="text-xs text-ink-500">
            Made with care in India
          </p>
        </div>
      </div>
    </footer>
  );
}
