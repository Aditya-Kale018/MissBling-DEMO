import { CUSTOMER_REVIEWS, PRODUCTS } from '../data/catalog';
import { Product } from '../types/store';
import { SafeImage } from './SafeImage';

interface ReviewsSectionProps {
  onSelectProduct: (product: Product) => void;
}

export function ReviewsSection({ onSelectProduct }: ReviewsSectionProps) {
  return (
    <section className="bg-surface-container/50 border-y border-outline-variant py-14">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 pb-5 border-b border-outline-variant">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
              05 · Collector Archive
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface mt-1.5">
              Worn &amp; Loved Across India
            </h2>
          </div>
          <p className="font-body text-[13px] text-on-surface-muted tabular-nums">
            4.9 ★ average across 1,400+ photo reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {CUSTOMER_REVIEWS.map((review) => {
            const linkedProduct = PRODUCTS.find((p) => p.id === review.productId);
            return (
              <article
                key={review.id}
                className="bg-surface-card border border-outline-variant rounded-md overflow-hidden flex flex-col h-full"
              >
                <div className="aspect-square overflow-hidden bg-surface-container">
                  <SafeImage
                    src={review.image}
                    alt={review.alt}
                    fallbackLabel={review.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-label text-[11px] font-medium text-on-surface tracking-wider">
                      ★★★★★ · VERIFIED BUYER
                    </p>
                    <p className="font-body text-[14px] leading-[22px] text-on-surface mt-2 text-pretty">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant/70">
                    <p className="font-label text-[12px] font-medium text-on-surface-muted">
                      {review.author} — {review.city}
                    </p>
                    {linkedProduct && (
                      <button
                        type="button"
                        onClick={() => onSelectProduct(linkedProduct)}
                        className="font-label text-[11px] font-semibold uppercase tracking-wider text-accent-bronze hover:text-on-surface transition-colors whitespace-nowrap shrink-0"
                      >
                        Shop Piece →
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
