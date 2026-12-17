import { useMemo, useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { Product, ProductCategory } from '../types/store';
import { SafeImage } from './SafeImage';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

interface ProductGridProps {
  activeCategory: ProductCategory | 'All';
  sortOption: SortOption;
  wishlistIds: string[];
  onChangeCategory: (category: ProductCategory | 'All') => void;
  onChangeSort: (sort: SortOption) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, finish: string) => void;
  onSelectProduct: (product: Product) => void;
}

const FILTER_TABS: (ProductCategory | 'All')[] = [
  'All',
  'Earrings',
  'Rings',
  'Neck Pieces',
  'Hair Accessories',
];

export function ProductGrid({
  activeCategory,
  sortOption,
  wishlistIds,
  onChangeCategory,
  onChangeSort,
  onToggleWishlist,
  onQuickAdd,
  onSelectProduct,
}: ProductGridProps) {
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, string>>({});

  const visibleProducts = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? PRODUCTS.filter((p) => p.isTrendingGrid)
        : PRODUCTS.filter((p) => p.category === activeCategory);

    return [...base].sort((a, b) => {
      if (sortOption === 'price-asc') return a.price - b.price;
      if (sortOption === 'price-desc') return b.price - a.price;
      if (sortOption === 'newest') return b.newestRank - a.newestRank;
      return 0;
    });
  }, [activeCategory, sortOption]);

  const getSelectedFinish = (product: Product) =>
    selectedFinishes[product.id] || product.finishes[0]?.name || '18K Gold Plated';

  return (
    <section
      id="bestsellers"
      className="bg-surface-container/60 border-y border-outline-variant py-14"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9 pb-5 border-b border-outline-variant">
          <div>
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-bronze">
              02 · Collection Index
            </span>
            <h2 className="font-headline text-[30px] leading-[36px] sm:text-[42px] sm:leading-[48px] font-medium text-on-surface mt-1.5">
              Trending &amp; Bestsellers
            </h2>
          </div>

          {/* Category Filter Bar & Sort Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-surface-card border border-outline-variant rounded-md"
              role="tablist"
              aria-label="Filter products by category"
            >
              {FILTER_TABS.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeCategory(cat)}
                    className={`px-3.5 py-1.5 rounded font-label text-[12px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-muted hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <select
              aria-label="Sort products"
              value={sortOption}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              className="px-3.5 py-2 rounded bg-surface-card border border-outline font-body text-[13px] text-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {visibleProducts.map((product) => {
            const isLiked = wishlistIds.includes(product.id);
            const activeFinish = getSelectedFinish(product);

            return (
              <article
                key={product.id}
                className="group bg-surface-card border border-outline-variant rounded-md overflow-hidden flex flex-col transition-all duration-150 hover:border-accent hover:-translate-y-0.5"
              >
                <div className="relative aspect-square bg-surface-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="block w-full h-full text-left"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.alt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  {product.badge && (
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded font-label text-[11px] font-medium uppercase tracking-wider pointer-events-none ${
                        product.badge === 'Bestseller' || product.badge === 'Seoul Drop'
                          ? 'bg-blush-tint border border-outline-variant text-on-blush-tint'
                          : 'bg-surface-container border border-accent text-on-surface'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isLiked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
                    }
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-card/92 border border-outline-variant flex items-center justify-center transition-colors ${
                      isLiked ? 'text-accent-bronze border-accent' : 'text-on-surface hover:border-accent'
                    }`}
                  >
                    <Heart
                      className="w-[17px] h-[17px]"
                      strokeWidth={1.75}
                      fill={isLiked ? 'currentColor' : 'none'}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(product, activeFinish)}
                    className="absolute inset-x-3 bottom-3 py-2.5 px-3 rounded bg-primary/95 text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-150 hover:bg-accent hover:text-on-accent inline-flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Quick Add — {formatINR(product.price)}</span>
                  </button>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11px] font-medium text-on-surface-muted uppercase tracking-wider">
                        {product.category}
                      </span>
                      <span className="font-body text-[12px] text-on-surface tabular-nums">
                        {product.rating.toFixed(1)} ★ ({product.reviewCount})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block mt-1 text-left font-title text-[15px] leading-[22px] font-semibold text-on-surface hover:text-accent-bronze transition-colors"
                    >
                      {product.name}
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-baseline gap-2">
                      <p className="font-body text-[15px] font-semibold text-on-surface tabular-nums">
                        {formatINR(product.price)}
                      </p>
                      {product.originalPrice && (
                        <p className="font-body text-[12px] text-on-surface-muted line-through tabular-nums">
                          {formatINR(product.originalPrice)}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5" aria-label="Available finishes">
                      {product.finishes.map((finish) => {
                        const isSelected = activeFinish === finish.name;
                        return (
                          <button
                            key={finish.name}
                            type="button"
                            title={finish.name}
                            aria-label={`Select ${finish.name} finish`}
                            onClick={() =>
                              setSelectedFinishes((prev) => ({
                                ...prev,
                                [product.id]: finish.name,
                              }))
                            }
                            style={{
                              backgroundColor: finish.swatchHex,
                              borderColor: isSelected ? '#1C1917' : finish.borderHex || '#D8CFC2',
                            }}
                            className={`w-4 h-4 rounded-full border transition-transform ${
                              isSelected ? 'scale-110 ring-1 ring-primary ring-offset-1' : ''
                            }`}
                          />
                        );
                      })}
                    </div>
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
