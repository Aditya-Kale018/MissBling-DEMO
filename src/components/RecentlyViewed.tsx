import { formatINR } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface RecentlyViewedProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function RecentlyViewed({ products, onSelectProduct }: RecentlyViewedProps) {
  if (products.length === 0) return null;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 pb-14">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-headline text-[24px] leading-[30px] sm:text-[28px] sm:leading-[34px] font-semibold text-on-surface">
          Recently Viewed
        </h2>
        <span className="font-body text-[13px] text-on-surface-muted">
          Picked up where you left off
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {products.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectProduct(item)}
            className="flex items-center gap-3 p-3 rounded-md bg-surface-card border border-outline-variant hover:border-accent transition-colors text-left"
          >
            <SafeImage
              src={item.image}
              alt={item.alt}
              fallbackLabel={item.name}
              className="w-16 h-16 object-cover rounded shrink-0"
            />
            <div className="min-w-0">
              <p className="font-title text-[13px] font-semibold text-on-surface truncate">
                {item.name}
              </p>
              <p className="font-body text-[13px] text-on-surface-muted tabular-nums">
                {formatINR(item.price)}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
