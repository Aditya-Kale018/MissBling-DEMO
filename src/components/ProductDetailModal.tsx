import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Sparkles, Truck, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, options: { finish: string; size?: string; qty: number }) => void;
  onBuyNow: (product: Product, options: { finish: string; size?: string; qty: number }) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedFinish, setSelectedFinish] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [qty, setQty] = useState<number>(1);
  const [pincode, setPincode] = useState<string>('400050');
  const [pincodeMessage, setPincodeMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!product) return;
    setSelectedFinish(product.finishes[0]?.name || '18K Gold Plated');
    setSelectedSize(product.sizes?.[0]);
    setQty(1);
    setPincodeMessage(null);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;

  const checkPincode = () => {
    const clean = pincode.replace(/\D/g, '');
    if (clean.length !== 6) {
      setPincodeMessage('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    const metroPrefixes = ['400', '110', '560', '500', '600', '411', '700'];
    const isMetro = metroPrefixes.some((p) => clean.startsWith(p));
    setPincodeMessage(
      isMetro
        ? `Express delivery available to ${clean} — arrives in 1–2 business days.`
        : `Standard insured delivery available to ${clean} — arrives in 3–4 business days.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/55 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-surface rounded-md border border-outline-variant overflow-hidden shadow-2xl my-auto max-h-[92vh] flex flex-col lg:grid lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-surface-card/90 border border-outline-variant flex items-center justify-center text-on-surface hover:border-accent transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Column */}
        <div className="lg:col-span-6 bg-surface-container flex flex-col">
          <div className="aspect-square w-full overflow-hidden">
            <SafeImage
              src={product.image}
              alt={product.alt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden lg:flex items-center justify-between px-5 py-3 border-t border-outline-variant bg-surface-card text-[12px] text-on-surface-muted">
            <span>{product.material}</span>
            <span className="tabular-nums">{product.weight}</span>
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="lg:col-span-6 p-5 sm:p-7 overflow-y-auto flex flex-col gap-5 bg-surface">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-on-surface-muted">
              <span className="font-label uppercase tracking-wider">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-on-surface">
                {product.rating.toFixed(1)} ★ ({product.reviewCount} reviews)
              </span>
              {product.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-accent-bronze font-medium">{product.badge}</span>
                </>
              )}
            </div>
            <h2
              id="pdp-title"
              className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface mt-1.5"
            >
              {product.name}
            </h2>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="font-title text-[22px] font-semibold text-on-surface tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-body text-[14px] text-on-surface-muted line-through tabular-nums">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              {savings > 0 && (
                <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-success">
                  Save {formatINR(savings)}
                </span>
              )}
            </div>
            <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
              Inclusive of all taxes · Free Pan-India delivery above ₹999
            </p>
          </div>

          <p className="font-body text-[14px] leading-[22px] text-on-surface/90 text-pretty">
            {product.shortDescription}
          </p>

          {/* Finish Selection */}
          <div>
            <p className="font-label text-[12px] font-semibold uppercase tracking-wider text-on-surface mb-2">
              Finish: <span className="font-normal text-on-surface-muted">{selectedFinish}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.finishes.map((finish) => {
                const active = selectedFinish === finish.name;
                return (
                  <button
                    key={finish.name}
                    type="button"
                    onClick={() => setSelectedFinish(finish.name)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded border text-[12px] font-medium transition-colors ${
                      active
                        ? 'border-primary bg-surface-container text-on-surface'
                        : 'border-outline bg-surface-card text-on-surface-muted hover:border-accent'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-outline"
                      style={{ backgroundColor: finish.swatchHex }}
                    />
                    <span>{finish.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selection if applicable */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="font-label text-[12px] font-semibold uppercase tracking-wider text-on-surface mb-2">
                Size / Length
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded border text-[12px] font-medium transition-colors ${
                        active
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Primary Actions */}
          <div className="flex flex-col gap-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-outline rounded bg-surface-card">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center font-body text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, { finish: selectedFinish, size: selectedSize, qty });
                  onClose();
                }}
                className="flex-1 h-11 px-5 rounded bg-primary text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
              >
                Add to Bag — {formatINR(product.price * qty)}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-11 h-11 rounded border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'border-accent bg-blush-tint/50 text-accent-bronze'
                    : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                }`}
              >
                <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onBuyNow(product, { finish: selectedFinish, size: selectedSize, qty });
              }}
              className="w-full h-11 rounded border border-primary text-on-surface font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-surface-container transition-colors"
            >
              Buy Now with Express Checkout
            </button>
          </div>

          {/* Pincode Delivery Check */}
          <div className="p-3.5 rounded bg-surface-container/70 border border-outline-variant">
            <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface mb-2 flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-accent-bronze" />
              <span>Check Pincode Delivery</span>
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit pincode"
                aria-label="Delivery pincode"
                className="flex-1 px-3 py-1.5 rounded bg-surface-card border border-outline text-[13px] font-mono text-on-surface focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                onClick={checkPincode}
                className="px-4 py-1.5 rounded bg-primary text-on-primary font-label text-[11px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
              >
                Check
              </button>
            </div>
            {pincodeMessage && (
              <p className="font-body text-[12px] text-success mt-2">{pincodeMessage}</p>
            )}
          </div>

          {/* Craftsmanship & Anti-Tarnish Specs */}
          <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
            <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-accent-bronze" />
              <span>Craftsmanship &amp; Care</span>
            </p>
            <ul className="flex flex-col gap-1.5">
              {product.craftDetails.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 font-body text-[13px] text-on-surface-muted"
                >
                  <Check className="w-3.5 h-3.5 text-success shrink-0 mt-1" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-1.5 font-body text-[12px] text-on-surface-muted pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-accent-bronze shrink-0" />
              <span>6-month anti-tarnish plating warranty &amp; 7-day easy exchange</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
