import { useState } from 'react';
import {
  Search,
  ChevronDown,
  MessageSquare,
  Mail,
  Phone,
  Bike,
  CreditCard,
  UserCog,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import { faqs } from '@/data/mockData';
import { useToast } from '@/context/ToastContext';

const categories = [
  { id: 'all', label: 'All', icon: HelpCircle },
  { id: 'Ride Issues', label: 'Ride Issues', icon: Bike },
  { id: 'Payment Issues', label: 'Payment', icon: CreditCard },
  { id: 'Account Issues', label: 'Account', icon: UserCog },
];

const supportChannels = [
  { icon: MessageSquare, label: 'Live Chat', desc: 'Chat with our support team', action: 'Start Chat' },
  { icon: Mail, label: 'Email Us', desc: 'support@myride.app', action: 'Send Email' },
  { icon: Phone, label: 'Call Us', desc: '1800-123-4567 (24/7)', action: 'Call Now' },
];

export default function Help() {
  const { toast } = useToast();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const filteredFaqs = faqs.filter((f) => {
    const matchesCat = activeCategory === 'all' || f.category === activeCategory;
    const matchesQuery =
      !query ||
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">How can we help?</h1>
          <p className="mt-3 text-lg text-ink-500">
            Find answers, contact support, or report an issue — we're here for you 24/7.
          </p>
        </div>

        {/* Search bar */}
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-ink-200 bg-white px-4 shadow-soft transition-all focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
            <Search className="h-5 w-5 text-ink-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for help..."
              className="h-14 w-full bg-transparent text-base text-ink-900 placeholder:text-ink-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Support channels */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          {supportChannels.map((ch) => (
            <div key={ch.label} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition-all hover:shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ch.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-3 font-bold text-ink-900">{ch.label}</h3>
              <p className="text-sm text-ink-500">{ch.desc}</p>
              <button
                onClick={() => toast(`${ch.action} — connecting you now...`, 'info')}
                className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                {ch.action} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Category filter */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-ink-900 text-white shadow-soft'
                    : 'border-2 border-ink-100 bg-white text-ink-500 hover:border-ink-200'
                }`}
              >
                <cat.icon className="h-4 w-4" /> {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ accordion */}
          <div className="mt-6 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-2xl border border-ink-100 bg-white p-8 text-center">
                <p className="text-ink-500">No results found. Try a different search or contact support.</p>
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.question;
                return (
                  <div key={faq.question} className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.question)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div className="flex-1">
                        <span className="mb-1 block text-xs font-semibold uppercase text-brand-600">{faq.category}</span>
                        <span className="font-bold text-ink-900">{faq.question}</span>
                      </div>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-ink-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="animate-fade-in border-t border-ink-100 px-5 py-4 text-sm leading-relaxed text-ink-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Still need help */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="rounded-3xl gradient-brand-soft p-8 text-center">
            <h3 className="text-xl font-bold text-ink-900">Still need help?</h3>
            <p className="mt-2 text-ink-600">Our support team is available around the clock to assist you.</p>
            <Button className="mt-5" size="lg" onClick={() => toast('Opening live chat...', 'info')} leftIcon={<MessageSquare className="h-5 w-5" />}>
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
