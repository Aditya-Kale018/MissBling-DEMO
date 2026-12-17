import { FormEvent, useState } from 'react';
import { Gift, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { CartItem } from '../types/store';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  subtotal: number;
  promoCode: string;
  promoResult: { valid: boolean; discount: number; label: string };
  giftWrap: boolean;
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyPromo: (code: string) => void;
  onToggleGiftWrap: (enabled: boolean) => void;
  onProceedToCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 999;
const GIFT_WRAP_FEE = 99;

export function CartDrawer({
  open,
  items,
  subtotal,
  promoCode,
  promoResult,
  giftWrap,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onToggleGiftWrap,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode);

  if (!open) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const giftFee = giftWrap && items.length > 0 ? GIFT_WRAP_FEE : 0;
  const estimatedTotal = Math.max(0, subtotal - promoResult.discount + shippingFee + giftFee);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    onApplyPromo(promoInput.trim().toUpperCase());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface h-full flex flex-col border-l border-outline-variant shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-card">
          <div>
            <h2 className="font-headline text-[22px] font-semibold text-on-surface">
              Your Shopping Bag
            </h2>
            <p className="font-body text-[12px] text-on-surface-muted tabular-nums">
              {items.reduce((sum, i) => sum + i.qty, 0)} item(s)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-surface-container/70 border-b border-outline-variant">
            <p className="font-body text-[12px] text-on-surface mb-1.5">
              {remainingForFreeShipping === 0 ? (
                <span>You have unlocked Free Insured Express Shipping across India.</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong>{' '}
                  more for Free Express Shipping
                </span>
              )}
            </p>
            <div className="w-full h-1.5 bg-outline-variant rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-bronze transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3">
              <ShoppingBag className="w-10 h-10 text-on-surface-muted" strokeWidth={1.5} />
              <p className="font-headline text-[22px] text-on-surface">Your bag is empty</p>
              <p className="font-body text-[13px] text-on-surface-muted max-w-xs">
                Explore our Seoul-inspired 18K gold-plated earrings, solitaire rings, and hair claws.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded bg-primary text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {items.map((item, idx) => (
                <div
                  key={`${item.productId}-${item.finish}-${item.size ?? ''}`}
                  className="flex items-start gap-4 p-3 rounded-md bg-surface-card border border-outline-variant"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-18 h-18 object-cover rounded shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-title text-[14px] font-semibold text-on-surface truncate">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${item.name}`}
                        className="text-on-surface-muted hover:text-error p-0.5 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                      {item.finish}
                      {item.size ? ` · ${item.size}` : ''}
                    </p>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded border border-outline flex items-center justify-center hover:bg-surface-container transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-body text-[13px] font-medium tabular-nums min-w-[16px] text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(idx, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded border border-outline flex items-center justify-center hover:bg-surface-container transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-body text-[14px] font-semibold text-on-surface tabular-nums">
                        {formatINR(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Gift Wrap Option */}
              <label className="flex items-start gap-3 p-3.5 rounded-md bg-surface-card border border-outline-variant cursor-pointer hover:border-accent transition-colors">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => onToggleGiftWrap(e.target.checked)}
                  className="mt-0.5 rounded border-outline text-primary focus:ring-accent"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-title text-[13px] font-semibold text-on-surface inline-flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-accent-bronze" />
                      <span>Signature Linen Gift Box &amp; Note</span>
                    </span>
                    <span className="font-body text-[13px] font-medium text-on-surface tabular-nums">
                      +{formatINR(GIFT_WRAP_FEE)}
                    </span>
                  </div>
                  <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                    Keepsake velvet pouch, ribbon box &amp; handwritten card
                  </p>
                </div>
              </label>

              {/* Promo Code */}
              <div className="p-3.5 rounded-md bg-surface-card border border-outline-variant">
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try SEOUL10)"
                      aria-label="Promo code"
                      className="w-full pl-8 pr-3 py-2 rounded bg-surface border border-outline text-[12px] font-mono uppercase text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-surface-container border border-outline font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface hover:border-accent transition-colors"
                  >
                    Apply
                  </button>
                </form>
                <div className="flex items-center gap-2 mt-2 text-[11px] text-on-surface-muted">
                  <span>Available:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('SEOUL10');
                      onApplyPromo('SEOUL10');
                    }}
                    className="font-mono underline hover:text-on-surface"
                  >
                    SEOUL10
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('BLING500');
                      onApplyPromo('BLING500');
                    }}
                    className="font-mono underline hover:text-on-surface"
                  >
                    BLING500
                  </button>
                </div>
                {promoCode && promoResult.label && (
                  <p
                    className={`font-body text-[12px] mt-1.5 ${
                      promoResult.valid ? 'text-success' : 'text-error'
                    }`}
                  >
                    {promoResult.valid
                      ? `${promoCode} applied — ${promoResult.label} (-${formatINR(promoResult.discount)})`
                      : promoResult.label}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="p-6 border-t border-outline-variant bg-surface-card flex flex-col gap-3">
            <div className="flex flex-col gap-1.5 text-[13px]">
              <div className="flex items-center justify-between text-on-surface-muted">
                <span>Subtotal (Inclusive of taxes)</span>
                <span className="tabular-nums text-on-surface">{formatINR(subtotal)}</span>
              </div>
              {promoResult.valid && (
                <div className="flex items-center justify-between text-success">
                  <span>Promo ({promoCode})</span>
                  <span className="tabular-nums">-{formatINR(promoResult.discount)}</span>
                </div>
              )}
              {giftFee > 0 && (
                <div className="flex items-center justify-between text-on-surface-muted">
                  <span>Signature Gift Box</span>
                  <span className="tabular-nums text-on-surface">{formatINR(giftFee)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-on-surface-muted">
                <span>Express Pan-India Shipping</span>
                <span className="tabular-nums text-on-surface">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
              <span className="font-title text-[15px] font-semibold text-on-surface">Total</span>
              <span className="font-title text-[18px] font-semibold text-on-surface tabular-nums">
                {formatINR(estimatedTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 rounded bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider text-center hover:bg-accent hover:text-on-accent transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
