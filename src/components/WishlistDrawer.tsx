import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onMoveToBag: (product: Product) => void;
  onRemove: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onMoveToBag,
  onRemove,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-primary/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface h-full flex flex-col border-l border-outline-variant shadow-2xl">
        <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-card">
          <div>
            <h2 className="font-headline text-[22px] font-semibold text-on-surface">
              Saved Wishlist
            </h2>
            <p className="font-body text-[12px] text-on-surface-muted tabular-nums">
              {products.length} saved piece(s)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {products.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12 gap-3">
              <Heart className="w-10 h-10 text-on-surface-muted" strokeWidth={1.5} />
              <p className="font-headline text-[22px] text-on-surface">No saved pieces yet</p>
              <p className="font-body text-[13px] text-on-surface-muted max-w-xs">
                Tap the heart icon on any Jewel Demo piece to curate your personal edit.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex items-start gap-4 p-3 rounded-md bg-surface-card border border-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="shrink-0"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-18 h-18 object-cover rounded"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="font-title text-[14px] font-semibold text-on-surface hover:text-accent-bronze truncate text-left"
                    >
                      {product.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="text-on-surface-muted hover:text-error p-0.5 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-body text-[13px] font-semibold text-on-surface-muted tabular-nums mt-0.5">
                    {formatINR(product.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onMoveToBag(product)}
                    className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary font-label text-[11px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
