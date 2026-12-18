import { useMemo, useState } from 'react';
import { Heart, Menu, PackageSearch, Search, ShoppingBag, User, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { Product, ProductCategory } from '../types/store';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  wishlistCount: number;
  cartCount: number;
  onSelectCategory: (category: ProductCategory | 'All', sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'newest') => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenTracking: () => void;
  onOpenAccount: () => void;
  onSelectProduct: (product: Product) => void;
}

export function Navbar({
  wishlistCount,
  cartCount,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenTracking,
  onOpenAccount,
  onSelectProduct,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 3);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleNavScroll = (sectionId: string, cat?: ProductCategory | 'All', sort?: 'featured' | 'newest') => {
    if (cat) onSelectCategory(cat, sort);
    setMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary py-2 px-4 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.16em] text-accent">
          Korean Luxury Jewellery · Free Shipping Across India · Express Dispatch
        </p>
      </div>

      {/* Sticky Glassmorphic Navigation Bar */}
      <header className="sticky top-0 z-40 bg-surface/92 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Mobile menu button + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a
              href="#top"
              className="font-headline text-[22px] sm:text-[28px] font-semibold tracking-wider text-on-surface uppercase whitespace-nowrap shrink-0"
            >
              JEWEL DEMO
            </a>
          </div>

          {/* Center Navigation (Concise 5-Link Contract) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            <button
              type="button"
              onClick={() => handleNavScroll('categories')}
              className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface hover:text-accent-bronze border-b-2 border-transparent hover:border-accent py-1 transition-colors whitespace-nowrap shrink-0"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('bestsellers', 'All', 'featured')}
              className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface hover:text-accent-bronze border-b-2 border-transparent hover:border-accent py-1 transition-colors whitespace-nowrap shrink-0"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('lookbook')}
              className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface hover:text-accent-bronze border-b-2 border-transparent hover:border-accent py-1 transition-colors whitespace-nowrap shrink-0"
            >
              Lookbook
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('atelier')}
              className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface hover:text-accent-bronze border-b-2 border-transparent hover:border-accent py-1 transition-colors whitespace-nowrap shrink-0"
            >
              Atelier
            </button>
            <button
              type="button"
              onClick={onOpenTracking}
              className="font-label text-[12px] font-medium uppercase tracking-wider text-on-surface hover:text-accent-bronze border-b-2 border-transparent hover:border-accent py-1 transition-colors whitespace-nowrap shrink-0"
            >
              Track Order
            </button>
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="My Orders and Account"
              title="My Orders & Store Overview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Open wishlist"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full bg-accent text-on-accent font-label text-[10px] font-semibold tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded-full bg-primary text-on-primary font-label text-[10px] font-semibold tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface px-4 py-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleNavScroll('categories')}
              className="text-left py-2.5 px-2 font-label text-sm uppercase tracking-wider text-on-surface hover:bg-surface-container rounded"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('bestsellers', 'All', 'featured')}
              className="text-left py-2.5 px-2 font-label text-sm uppercase tracking-wider text-on-surface hover:bg-surface-container rounded"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('lookbook')}
              className="text-left py-2.5 px-2 font-label text-sm uppercase tracking-wider text-on-surface hover:bg-surface-container rounded"
            >
              Lookbook
            </button>
            <button
              type="button"
              onClick={() => handleNavScroll('atelier')}
              className="text-left py-2.5 px-2 font-label text-sm uppercase tracking-wider text-on-surface hover:bg-surface-container rounded"
            >
              Atelier
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracking();
              }}
              className="flex items-center gap-2 text-left py-2.5 px-2 font-label text-sm uppercase tracking-wider text-accent-bronze hover:bg-surface-container rounded"
            >
              <PackageSearch className="w-4 h-4" />
              <span>Track Order</span>
            </button>
          </div>
        )}

        {/* Expandable Live Search Bar */}
        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-card">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-4">
              <div className="relative flex items-center max-w-2xl mx-auto">
                <Search className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search chandbalis, solitaire rings, layered chains, hair claws..."
                  className="w-full pl-10 pr-10 py-2.5 rounded bg-surface border border-outline text-sm text-on-surface placeholder:text-on-surface-muted focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="absolute right-3 text-on-surface-muted hover:text-on-surface p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {searchResults.length === 0 ? (
                <p className="max-w-2xl mx-auto mt-3 text-sm text-on-surface-muted text-center py-3">
                  No jewellery pieces found for &ldquo;{query}&rdquo;. Try searching &ldquo;pearl&rdquo;, &ldquo;gold&rdquo;, or &ldquo;ring&rdquo;.
                </p>
              ) : (
                <div className="max-w-2xl mx-auto mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        onSelectProduct(item);
                      }}
                      className="flex items-center gap-3 p-2 rounded bg-surface hover:bg-surface-container transition-colors text-left"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-title text-[13px] font-semibold text-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-[12px] text-on-surface-muted tabular-nums">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
