import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_RECENTLY_VIEWED_IDS,
  DEMO_ORDERS,
  INITIAL_CART_ITEMS,
  INITIAL_WISHLIST_IDS,
  PRODUCTS,
  PROMO_CODES,
} from '../data/catalog';
import { CartItem, OrderRecord, Product } from '../types/store';

const STORAGE_KEYS = {
  cart: 'jewel_demo_cart_v1',
  wishlist: 'jewel_demo_wishlist_v1',
  recent: 'jewel_demo_recent_v1',
  orders: 'jewel_demo_orders_v1',
  newsletter: 'jewel_demo_newsletter_v1',
};

function buildInitialCart(): CartItem[] {
  return INITIAL_CART_ITEMS.map((seed) => {
    const product = PRODUCTS.find((p) => p.id === seed.productId);
    if (!product) return null;
    return {
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      finish: seed.finish,
      size: product.sizes?.[0],
      qty: seed.qty,
    } as CartItem;
  }).filter((item): item is CartItem => item !== null);
}

function normalizeCartItems(items: CartItem[]): CartItem[] {
  return items.map((item) => {
    const fresh = PRODUCTS.find((p) => p.id === item.productId);
    return fresh ? { ...item, image: fresh.image } : item;
  });
}

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useStore() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    normalizeCartItems(safeLoad(STORAGE_KEYS.cart, buildInitialCart()))
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeLoad(STORAGE_KEYS.wishlist, INITIAL_WISHLIST_IDS)
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    safeLoad(STORAGE_KEYS.recent, DEFAULT_RECENTLY_VIEWED_IDS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeLoad(STORAGE_KEYS.orders, DEMO_ORDERS).map((order) => ({
      ...order,
      items: normalizeCartItems(order.items),
    }))
  );
  const [promoCode, setPromoCode] = useState<string>('');
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentIds));
    } catch {
      // ignore storage errors
    }
  }, [recentIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product: Product, options?: { finish?: string; size?: string; qty?: number }) => {
      const chosenFinish = options?.finish || product.finishes[0]?.name || '18K Gold Plated';
      const chosenSize = options?.size || product.sizes?.[0];
      const qtyToAdd = options?.qty ?? 1;

      setCart((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.productId === product.id &&
            i.finish === chosenFinish &&
            (i.size ?? '') === (chosenSize ?? '')
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + qtyToAdd };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            finish: chosenFinish,
            size: chosenSize,
            qty: qtyToAdd,
          },
        ];
      });
      showToast(`Added ${product.name} to your bag`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      const next = [...prev];
      next[index] = { ...target, qty: nextQty };
      return next;
    });
  }, []);

  const removeCartItem = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    setGiftWrap(false);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved ${product.name} to wishlist`);
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 4);
    });
  }, []);

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const promoResult = useMemo(() => {
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) return { valid: false, discount: 0, label: '' };
    const rule = PROMO_CODES[normalized];
    if (!rule) return { valid: false, discount: 0, label: 'Invalid promo code' };
    if (subtotal < rule.minOrder) {
      return {
        valid: false,
        discount: 0,
        label: `Minimum order ₹${rule.minOrder.toLocaleString('en-IN')} required`,
      };
    }
    const discount =
      rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : rule.value;
    return { valid: true, discount: Math.min(discount, subtotal), label: rule.label };
  }, [promoCode, subtotal]);

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [recentIds]
  );

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [wishlistIds]
  );

  return {
    cart,
    cartCount,
    subtotal,
    promoCode,
    setPromoCode,
    promoResult,
    giftWrap,
    setGiftWrap,
    wishlistIds,
    wishlistProducts,
    recentlyViewedProducts,
    orders,
    toastMessage,
    showToast,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    toggleWishlist,
    recordRecentlyViewed,
    addOrder,
  };
}
