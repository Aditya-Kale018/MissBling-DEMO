import { FormEvent, useState } from 'react';
import { MessageCircle, Package, ShieldCheck, Truck } from 'lucide-react';
import { ProductCategory } from '../types/store';
import {
  GooglePayLogo,
  MastercardLogo,
  PhonePeLogo,
  RuPayLogo,
  UpiMark,
  VisaLogo,
} from './PaymentLogos';

interface TrustAndFooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenTracking: () => void;
  onOpenAccount: () => void;
  onOpenPolicy: () => void;
}

export function TrustAndFooter({
  onSelectCategory,
  onOpenTracking,
  onOpenAccount,
  onOpenPolicy,
}: TrustAndFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    try {
      window.localStorage.setItem('jewel_demo_newsletter_v1', email.trim());
    } catch {
      // ignore
    }
    setSubscribed(true);
    setEmail('');
  };

  const handleFooterCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 8. Trust & Service Strip */}
      <section id="trust-strip" className="border-t border-outline-variant bg-surface-card py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-3.5">
            <Truck className="w-6 h-6 text-accent-bronze shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <h3 className="font-title text-[15px] font-semibold text-on-surface">
                Pan-India Delivery
              </h3>
              <p className="font-body text-[13px] text-on-surface-muted mt-0.5">
                Express insured dispatch to 25,000+ pincodes
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-accent-bronze shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <h3 className="font-title text-[15px] font-semibold text-on-surface">
                Secure Payments
              </h3>
              <p className="font-body text-[13px] text-on-surface-muted mt-0.5">
                UPI, Credit/Debit Cards, Net Banking &amp; COD
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Package className="w-6 h-6 text-accent-bronze shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <h3 className="font-title text-[15px] font-semibold text-on-surface">
                Live Order Tracking
              </h3>
              <p className="font-body text-[13px] text-on-surface-muted mt-0.5">
                Real-time courier milestones from studio to door
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <MessageCircle className="w-6 h-6 text-success shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <h3 className="font-title text-[15px] font-semibold text-on-surface">
                WhatsApp Order Updates
              </h3>
              <p className="font-body text-[13px] text-on-surface-muted mt-0.5">
                Instant styling &amp; dispatch alerts on WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer in Deep Espresso Charcoal */}
      <footer className="bg-primary text-on-primary pt-14 pb-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-on-primary/15">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-headline text-[28px] font-semibold tracking-wider uppercase text-on-primary">
              JEWEL DEMO
            </span>
            <p className="font-body text-[13px] leading-[20px] text-on-primary/75 max-w-sm">
              Modern Indian demi-fine jewellery crafted for effortless luxury. Sign up for private
              early access to festive drops.
            </p>
            {subscribed ? (
              <div className="p-3 rounded bg-on-primary/10 border border-accent/60 text-[13px] text-on-primary">
                Welcome to the private list. Use code{' '}
                <span className="font-mono font-medium text-accent">SEOUL10</span> for 10% off.
              </div>
            ) : (
              <form className="flex gap-2 mt-1" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Newsletter email"
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded bg-on-primary/10 border border-on-primary/25 text-[13px] text-on-primary placeholder:text-on-primary/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-accent text-on-accent font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-surface-card transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5 items-start">
            <h3 className="font-label text-[12px] font-semibold uppercase tracking-wider text-accent mb-1">
              Shop
            </h3>
            {(['Earrings', 'Rings', 'Neck Pieces', 'Hair Accessories'] as ProductCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFooterCategory(cat)}
                  className="font-body text-[13px] text-on-primary/80 hover:text-on-primary transition-colors text-left"
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2.5 items-start">
            <h3 className="font-label text-[12px] font-semibold uppercase tracking-wider text-accent mb-1">
              Client Care
            </h3>
            <button
              type="button"
              onClick={onOpenTracking}
              className="font-body text-[13px] text-on-primary/80 hover:text-on-primary transition-colors text-left"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={onOpenPolicy}
              className="font-body text-[13px] text-on-primary/80 hover:text-on-primary transition-colors text-left"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              className="font-body text-[13px] text-accent hover:text-on-primary transition-colors text-left"
            >
              My Orders &amp; Store Summary →
            </button>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-label text-[12px] font-semibold uppercase tracking-wider text-accent mb-1">
              Studio &amp; Social
            </h3>
            <p className="font-body text-[13px] text-on-primary/80">concierge@jeweldemo.in</p>
            <p className="font-body text-[13px] text-on-primary/80">Bandra West, Mumbai 400050</p>
            <p className="font-body text-[13px] text-on-primary/80">Instagram: @jeweldemo</p>
          </div>
        </div>

        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12px] text-on-primary/65">
            © 2026 Jewel Demo Jewellery Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2 font-label text-[11px] text-on-primary/85">
            <span className="inline-flex items-center px-2.5 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <UpiMark className="h-3.5 w-auto text-on-primary" />
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <GooglePayLogo className="w-4 h-4" />
              <span>GPay</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <PhonePeLogo className="w-4 h-4" />
              <span>PhonePe</span>
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <VisaLogo className="h-3.5 w-auto text-on-primary" />
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <MastercardLogo className="h-4 w-auto" />
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded border border-on-primary/25 bg-on-primary/5">
              <RuPayLogo className="h-3.5 w-auto text-on-primary" />
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
