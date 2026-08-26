import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tag, Copy, Check, Clock, ArrowRight, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import Button from '@/components/ui/Button';
import { offers } from '@/data/mockData';
import { useToast } from '@/context/ToastContext';

const colorMap = {
  brand: { gradient: 'from-brand-600 to-brand-800', bg: 'bg-brand-50', text: 'text-brand-700', border: 'border-brand-200' },
  accent: { gradient: 'from-accent-500 to-accent-700', bg: 'bg-accent-50', text: 'text-accent-700', border: 'border-accent-200' },
  ink: { gradient: 'from-ink-800 to-ink-950', bg: 'bg-ink-100', text: 'text-ink-700', border: 'border-ink-200' },
};

export default function Offers() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    toast(`Code "${code}" copied!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleApply = (code: string) => {
    toast(`Promo "${code}" will be applied at checkout`, 'info');
    navigate('/book');
  };

  return (
    <Layout>
      <div className="container-page py-8 lg:py-12">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-50 px-4 py-1.5 text-sm font-bold text-accent-700">
            <Sparkles className="h-4 w-4" /> Exclusive Deals
          </div>
          <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">Save on every ride</h1>
          <p className="mt-3 text-lg text-ink-500">
            Apply a promo code at checkout and ride for less. New offers added every week.
          </p>
        </div>

        {/* Featured offer — large banner */}
        <div className="mb-6">
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${colorMap[offers[0].color].gradient} p-8 text-white shadow-card sm:p-12`}>
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 -left-8 h-56 w-56 rounded-full bg-white/5" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                  <Tag className="h-3.5 w-3.5" /> {offers[0].discount}
                </div>
                <h2 className="text-3xl font-extrabold sm:text-4xl">{offers[0].title}</h2>
                <p className="mt-2 max-w-md text-white/80">{offers[0].description}</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
                  <Clock className="h-4 w-4" /> Expires {offers[0].expiry}
                </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={() => handleCopy(offers[0].code)}
                  className="flex items-center gap-2 rounded-xl border-2 border-dashed border-white/40 bg-white/10 px-6 py-3 font-mono text-lg font-bold tracking-wider backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  {offers[0].code}
                  {copiedCode === offers[0].code ? (
                    <Check className="h-5 w-5 text-brand-300" />
                  ) : (
                    <Copy className="h-5 w-5 text-white/60" />
                  )}
                </button>
                <Button variant="accent" size="md" onClick={() => handleApply(offers[0].code)} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of remaining offers */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offers.slice(1).map((offer) => {
            const c = colorMap[offer.color];
            return (
              <div
                key={offer.id}
                className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-float"
              >
                <div className={`absolute right-0 top-0 h-24 w-24 -translate-y-6 translate-x-6 rounded-full ${c.bg} opacity-60 blur-2xl transition-opacity group-hover:opacity-100`} />
                <div className="relative">
                  <div className={`mb-4 inline-flex items-center gap-1.5 rounded-full ${c.bg} px-3 py-1 text-xs font-bold ${c.text}`}>
                    <Tag className="h-3.5 w-3.5" /> {offer.discount}
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{offer.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-500">{offer.description}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs text-ink-400">
                    <Clock className="h-3.5 w-3.5" /> Expires {offer.expiry}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-4">
                    <button
                      onClick={() => handleCopy(offer.code)}
                      className="flex items-center gap-1.5 rounded-lg border-2 border-dashed border-ink-200 px-3 py-1.5 font-mono text-sm font-bold text-ink-600 transition-all hover:border-brand-300 hover:text-brand-600"
                    >
                      {offer.code}
                      {copiedCode === offer.code ? (
                        <Check className="h-3.5 w-3.5 text-success-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-ink-300" />
                      )}
                    </button>
                    <Button variant="outline" size="sm" onClick={() => handleApply(offer.code)}>
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
