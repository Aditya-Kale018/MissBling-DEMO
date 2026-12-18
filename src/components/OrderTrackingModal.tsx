import { FormEvent, useEffect, useState } from 'react';
import { Check, Package, RotateCcw, ShieldCheck, Truck, X } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { OrderRecord, OrderStage } from '../types/store';
import { SafeImage } from './SafeImage';

export type AccountTab = 'track' | 'orders' | 'policy';

interface OrderTrackingModalProps {
  open: boolean;
  initialTab: AccountTab;
  initialOrderId?: string;
  orders: OrderRecord[];
  onClose: () => void;
}

const STAGES: OrderStage[] = ['Confirmed', 'Atelier Packed', 'In Transit', 'Out for Delivery', 'Delivered'];

export function OrderTrackingModal({
  open,
  initialTab,
  initialOrderId,
  orders,
  onClose,
}: OrderTrackingModalProps) {
  const [tab, setTab] = useState<AccountTab>(initialTab);
  const [lookupId, setLookupId] = useState<string>(initialOrderId || orders[0]?.orderId || 'JD-2026-8419');
  const [activeOrderId, setActiveOrderId] = useState<string>(
    initialOrderId || orders[0]?.orderId || 'JD-2026-8419'
  );

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    if (initialOrderId) {
      setLookupId(initialOrderId);
      setActiveOrderId(initialOrderId);
    } else if (orders[0]?.orderId) {
      setLookupId(orders[0].orderId);
      setActiveOrderId(orders[0].orderId);
    }
  }, [open, initialTab, initialOrderId, orders]);

  if (!open) return null;

  const matchedOrder = orders.find(
    (o) => o.orderId.toUpperCase() === activeOrderId.trim().toUpperCase()
  );

  const stageIndex = matchedOrder ? STAGES.indexOf(matchedOrder.stage) : 0;

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    setActiveOrderId(lookupId.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/55 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tracking and Client Care"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-surface rounded-md border border-outline-variant shadow-2xl my-auto max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header & Segmented Tabs */}
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-card flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-surface-container rounded-lg">
            <button
              type="button"
              onClick={() => setTab('track')}
              className={`px-3.5 py-1.5 rounded-md font-label text-[12px] font-medium transition-colors whitespace-nowrap ${
                tab === 'track'
                  ? 'bg-surface-card text-on-surface shadow-sm'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`px-3.5 py-1.5 rounded-md font-label text-[12px] font-medium transition-colors whitespace-nowrap ${
                tab === 'orders'
                  ? 'bg-surface-card text-on-surface shadow-sm'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              My Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('policy')}
              className={`px-3.5 py-1.5 rounded-md font-label text-[12px] font-medium transition-colors whitespace-nowrap ${
                tab === 'policy'
                  ? 'bg-surface-card text-on-surface shadow-sm'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              Shipping &amp; Returns
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'track' && (
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="font-headline text-[26px] font-semibold text-on-surface">
                  Live Order Tracking
                </h2>
                <p className="font-body text-[13px] text-on-surface-muted mt-1">
                  Enter your Jewel Demo order ID to view real-time studio and courier milestones.
                </p>
              </div>

              <form onSubmit={handleLookup} className="flex gap-2">
                <input
                  type="text"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="e.g. JD-2026-8419"
                  aria-label="Order ID"
                  className="flex-1 px-3.5 py-2.5 rounded bg-surface-card border border-outline font-mono text-[13px] uppercase text-on-surface focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-primary text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
                >
                  Track
                </button>
              </form>

              {matchedOrder ? (
                <div className="p-5 rounded-md bg-surface-card border border-outline-variant flex flex-col gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline-variant">
                    <div>
                      <p className="font-mono text-[13px] font-medium text-on-surface">
                        Order #{matchedOrder.orderId}
                      </p>
                      <p className="font-body text-[13px] text-on-surface-muted mt-0.5">
                        {matchedOrder.estimatedDelivery} · {matchedOrder.city}, {matchedOrder.pincode}
                      </p>
                    </div>
                    <span className="font-label text-[12px] font-semibold uppercase tracking-wider text-success">
                      Status: {matchedOrder.stage}
                    </span>
                  </div>

                  {/* Stepper Timeline */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {STAGES.map((stage, idx) => {
                      const completed = idx <= stageIndex;
                      return (
                        <div key={stage} className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ${
                                completed
                                  ? 'bg-success text-on-success'
                                  : 'bg-surface-container border border-outline text-on-surface-muted'
                              }`}
                            >
                              {completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                            </span>
                            <div
                              className={`hidden sm:block flex-1 h-0.5 ${
                                idx < STAGES.length - 1
                                  ? idx < stageIndex
                                    ? 'bg-success'
                                    : 'bg-outline-variant'
                                  : 'bg-transparent'
                              }`}
                            />
                          </div>
                          <span
                            className={`font-label text-[11px] font-medium ${
                              completed ? 'text-on-surface' : 'text-on-surface-muted'
                            }`}
                          >
                            {stage}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Items */}
                  <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                    {matchedOrder.items.map((item) => (
                      <div
                        key={`${item.productId}-${item.finish}`}
                        className="flex items-center justify-between gap-3 text-[13px]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <SafeImage
                            src={item.image}
                            alt={item.name}
                            className="w-11 h-11 rounded object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-on-surface truncate">{item.name}</p>
                            <p className="text-[12px] text-on-surface-muted">
                              {item.finish} × {item.qty}
                            </p>
                          </div>
                        </div>
                        <span className="tabular-nums font-medium text-on-surface">
                          {formatINR(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-md bg-surface-card border border-outline-variant text-center">
                  <Package className="w-8 h-8 text-on-surface-muted mx-auto mb-2" />
                  <p className="font-title text-[15px] font-semibold text-on-surface">
                    Order not found
                  </p>
                  <p className="font-body text-[13px] text-on-surface-muted mt-1">
                    Try <span className="font-mono">{orders[0]?.orderId || 'JD-2026-8419'}</span>{' '}
                    or switch to My Orders to select a recent order.
                  </p>
                </div>
              )}
            </div>
          )}

          {tab === 'orders' && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-headline text-[26px] font-semibold text-on-surface">
                    My Orders &amp; Store Summary
                  </h2>
                  <p className="font-body text-[13px] text-on-surface-muted mt-1">
                    Your recent purchases and current Jewel Demo studio catalog count.
                  </p>
                </div>
                <p className="font-body text-[12px] text-on-surface-muted tabular-nums">
                  {PRODUCTS.length} curated designs live
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="p-4 rounded-md bg-surface-card border border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[12px]">
                        <span className="font-mono font-semibold text-on-surface">
                          #{order.orderId}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-success font-medium">{order.stage}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-on-surface-muted">{order.paymentMethod}</span>
                      </div>
                      <p className="font-body text-[13px] text-on-surface mt-1">
                        {order.items.map((i) => `${i.name} (×${i.qty})`).join(', ')}
                      </p>
                      <p className="font-body text-[12px] text-on-surface-muted mt-0.5">
                        Delivering to {order.customerName}, {order.city} — {order.pincode}
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="font-title text-[15px] font-semibold text-on-surface tabular-nums">
                        {formatINR(order.total)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setLookupId(order.orderId);
                          setActiveOrderId(order.orderId);
                          setTab('track');
                        }}
                        className="px-3.5 py-1.5 rounded border border-primary text-on-surface font-label text-[11px] font-semibold uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors"
                      >
                        Track Milestones
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'policy' && (
            <div className="flex flex-col gap-5">
              <h2 className="font-headline text-[26px] font-semibold text-on-surface">
                Shipping, Returns &amp; Anti-Tarnish Warranty
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-md bg-surface-card border border-outline-variant">
                  <Truck className="w-5 h-5 text-accent-bronze mb-2" />
                  <h3 className="font-title text-[14px] font-semibold text-on-surface">
                    Express India Dispatch
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-muted mt-1">
                    Free insured shipping on orders ₹999+. Dispatched within 24 hours from our Mumbai
                    studio.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-surface-card border border-outline-variant">
                  <RotateCcw className="w-5 h-5 text-accent-bronze mb-2" />
                  <h3 className="font-title text-[14px] font-semibold text-on-surface">
                    7-Day Easy Exchanges
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-muted mt-1">
                    Unused pieces in original sealed pouches qualify for doorstep reverse pickup and
                    instant store credit or exchange.
                  </p>
                </div>
                <div className="p-4 rounded-md bg-surface-card border border-outline-variant">
                  <ShieldCheck className="w-5 h-5 text-accent-bronze mb-2" />
                  <h3 className="font-title text-[14px] font-semibold text-on-surface">
                    6-Month Plating Cover
                  </h3>
                  <p className="font-body text-[13px] text-on-surface-muted mt-1">
                    All 18K gold-plated pieces are covered against premature tarnishing under normal
                    everyday wear.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
