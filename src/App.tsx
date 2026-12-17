import { useState } from 'react';
import { BrandStory } from './components/BrandStory';
import { CartDrawer } from './components/CartDrawer';
import { CategoryShowcase } from './components/CategoryShowcase';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { LookbookLightboxModal } from './components/LookbookLightboxModal';
import { LookbookPortfolio } from './components/LookbookPortfolio';
import { Navbar } from './components/Navbar';
import { AccountTab, OrderTrackingModal } from './components/OrderTrackingModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductGrid, SortOption } from './components/ProductGrid';
import { RecentlyViewed } from './components/RecentlyViewed';
import { ReviewsSection } from './components/ReviewsSection';
import { TrustAndFooter } from './components/TrustAndFooter';
import { WhatsAppConcierge } from './components/WhatsAppConcierge';
import { WishlistDrawer } from './components/WishlistDrawer';
import { LOOKBOOK_PLATES } from './data/catalog';
import { useStore } from './hooks/useStore';
import { LookbookPlate, Product, ProductCategory } from './types/store';

export default function App() {
  const store = useStore();

  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPlate, setSelectedPlate] = useState<LookbookPlate | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackingState, setTrackingState] = useState<{
    open: boolean;
    tab: AccountTab;
    orderId?: string;
  }>({ open: false, tab: 'track' });

  const handleSelectProduct = (product: Product) => {
    store.recordRecentlyViewed(product.id);
    setSelectedProduct(product);
  };

  const handleSelectCategory = (cat: ProductCategory | 'All', sort?: SortOption) => {
    setActiveCategory(cat);
    if (sort) setSortOption(sort);
  };

  const handleCategoryScroll = (cat: ProductCategory | 'All', sort?: SortOption) => {
    handleSelectCategory(cat, sort);
    document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        wishlistCount={store.wishlistIds.length}
        cartCount={store.cartCount}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenTracking={() => setTrackingState({ open: true, tab: 'track' })}
        onOpenAccount={() => setTrackingState({ open: true, tab: 'orders' })}
        onSelectProduct={handleSelectProduct}
      />

      <main id="top" className="flex-1">
        <HeroSection
          onShopNewArrivals={() => handleCategoryScroll('All', 'newest')}
          onExploreLookbook={() =>
            document.getElementById('lookbook')?.scrollIntoView({ behavior: 'smooth' })
          }
          onSelectProduct={handleSelectProduct}
        />

        <CategoryShowcase
          onSelectCategory={(cat) => handleCategoryScroll(cat)}
          onViewAll={() => handleCategoryScroll('All', 'featured')}
        />

        <ProductGrid
          activeCategory={activeCategory}
          sortOption={sortOption}
          wishlistIds={store.wishlistIds}
          onChangeCategory={setActiveCategory}
          onChangeSort={setSortOption}
          onToggleWishlist={store.toggleWishlist}
          onQuickAdd={(product, finish) => {
            store.addToCart(product, { finish, qty: 1 });
            setCartOpen(true);
          }}
          onSelectProduct={handleSelectProduct}
        />

        <LookbookPortfolio onSelectPlate={setSelectedPlate} />

        <BrandStory
          onSelectProduct={handleSelectProduct}
          onOpenLookbook={() => setSelectedPlate(LOOKBOOK_PLATES[0])}
        />

        <ReviewsSection onSelectProduct={handleSelectProduct} />

        <InstagramSection
          onSelectProduct={handleSelectProduct}
          onNotify={store.showToast}
        />

        <RecentlyViewed
          products={store.recentlyViewedProducts}
          onSelectProduct={handleSelectProduct}
        />

        <TrustAndFooter
          onSelectCategory={(cat) => handleSelectCategory(cat)}
          onOpenTracking={() => setTrackingState({ open: true, tab: 'track' })}
          onOpenAccount={() => setTrackingState({ open: true, tab: 'orders' })}
          onOpenPolicy={() => setTrackingState({ open: true, tab: 'policy' })}
        />
      </main>

      <WhatsAppConcierge
        onOpenTracking={() => setTrackingState({ open: true, tab: 'track' })}
      />

      {/* Interactive Modals & Slide-Over Drawers */}
      <LookbookLightboxModal
        plate={selectedPlate}
        onClose={() => setSelectedPlate(null)}
        onChangePlate={setSelectedPlate}
        onSelectProduct={handleSelectProduct}
        onQuickAdd={(product) => {
          store.addToCart(product, { qty: 1 });
          setSelectedPlate(null);
          setCartOpen(true);
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? store.wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, options) => {
          store.addToCart(product, options);
          setCartOpen(true);
        }}
        onBuyNow={(product, options) => {
          store.addToCart(product, options);
          setSelectedProduct(null);
          setCheckoutOpen(true);
        }}
        onToggleWishlist={store.toggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={store.cart}
        subtotal={store.subtotal}
        promoCode={store.promoCode}
        promoResult={store.promoResult}
        giftWrap={store.giftWrap}
        onClose={() => setCartOpen(false)}
        onUpdateQty={store.updateCartQty}
        onRemoveItem={store.removeCartItem}
        onApplyPromo={store.setPromoCode}
        onToggleGiftWrap={store.setGiftWrap}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={store.wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onMoveToBag={(product) => {
          store.addToCart(product, { qty: 1 });
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onRemove={store.toggleWishlist}
        onSelectProduct={handleSelectProduct}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={store.cart}
        subtotal={store.subtotal}
        discount={store.promoResult.discount}
        promoCode={store.promoCode}
        giftWrap={store.giftWrap}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={(order) => {
          store.addOrder(order);
          store.clearCart();
        }}
        onTrackOrder={(orderId) =>
          setTrackingState({ open: true, tab: 'track', orderId })
        }
      />

      <OrderTrackingModal
        open={trackingState.open}
        initialTab={trackingState.tab}
        initialOrderId={trackingState.orderId}
        orders={store.orders}
        onClose={() => setTrackingState((s) => ({ ...s, open: false }))}
      />

      {/* Feedback Toast */}
      {store.toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded bg-primary text-on-primary border border-accent/40 shadow-xl font-body text-[13px] whitespace-nowrap"
        >
          {store.toastMessage}
        </div>
      )}
    </div>
  );
}
