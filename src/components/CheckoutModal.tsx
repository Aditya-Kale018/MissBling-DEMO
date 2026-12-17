import { FormEvent, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  QrCode,
  ShieldCheck,
  Truck,
  Wallet,
  X,
} from 'lucide-react';
import { formatINR } from '../data/catalog';
import { CartItem, OrderRecord, PaymentMethod } from '../types/store';
import {
  BhimLogo,
  GooglePayLogo,
  MastercardLogo,
  PaytmLogo,
  PhonePeLogo,
  RuPayLogo,
  UpiMark,
  UpiQrMatrix,
  VisaLogo,
} from './PaymentLogos';
import { SafeImage } from './SafeImage';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string;
  giftWrap: boolean;
  onClose: () => void;
  onOrderComplete: (order: OrderRecord) => void;
  onTrackOrder: (orderId: string) => void;
}

const INDIAN_STATES = [
  'Maharashtra',
  'Delhi',
  'Karnataka',
  'Telangana',
  'Tamil Nadu',
  'West Bengal',
  'Gujarat',
  'Rajasthan',
  'Uttar Pradesh',
  'Kerala',
  'Punjab',
  'Haryana',
];

const NET_BANKING_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India',
  'Axis Bank',
  'Kotak Mahindra Bank',
];

export function CheckoutModal({
  open,
  items,
  subtotal,
  discount,
  promoCode,
  giftWrap,
  onClose,
  onOrderComplete,
  onTrackOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('Ananya Sharma');
  const [phone, setPhone] = useState('+91 98204 51290');
  const [email, setEmail] = useState('ananya.sharma@example.in');
  const [address, setAddress] = useState('402, Sea Breeze Apartments, Pali Hill, Bandra West');
  const [city, setCity] = useState('Mumbai');
  const [state, setState] = useState('Maharashtra');
  const [pincode, setPincode] = useState('400050');
  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'sameday'>('express');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [giftMessage, setGiftMessage] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [upiQrVerified, setUpiQrVerified] = useState(false);
  const [cardNumber, setCardNumber] = useState('4532 8810 4421 8842');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('412');
  const [cardName, setCardName] = useState('ANANYA SHARMA');
  const [bankName, setBankName] = useState('HDFC Bank');

  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const detectedNetwork = cardNumber.startsWith('5')
    ? 'mastercard'
    : cardNumber.startsWith('6')
    ? 'rupay'
    : 'visa';

  const applyUpiSuffix = (suffix: string) => {
    const base = upiId.split('@')[0] || 'ananya';
    setUpiId(`${base}${suffix}`);
    setUpiQrVerified(false);
  };

  const baseShipping = subtotal >= 999 ? 0 : 79;
  const shippingFee = deliveryMethod === 'sameday' ? 149 : baseShipping;
  const codFee = paymentMethod === 'COD' ? 49 : 0;
  const giftFee = giftWrap ? 99 : 0;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee + codFee + giftFee);

  const handlePincodeChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 6);
    setPincode(digits);
    if (digits.startsWith('400')) {
      setCity('Mumbai');
      setState('Maharashtra');
    } else if (digits.startsWith('110')) {
      setCity('New Delhi');
      setState('Delhi');
    } else if (digits.startsWith('560')) {
      setCity('Bengaluru');
      setState('Karnataka');
    } else if (digits.startsWith('500')) {
      setCity('Hyderabad');
      setState('Telangana');
    } else if (digits.startsWith('600')) {
      setCity('Chennai');
      setState('Tamil Nadu');
    }
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim() || !address.trim() || !city.trim()) {
      setError('Please complete your name, delivery address, and city.');
      return;
    }
    const cleanPin = pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setError('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    if (paymentMethod === 'UPI' && !upiId.includes('@')) {
      setError('Please enter a valid UPI ID (for example, name@okicici).');
      return;
    }
    if (paymentMethod === 'CARD' && cardNumber.trim().length < 12) {
      setError('Please enter a valid demo card number.');
      return;
    }

    setProcessing(true);

    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const orderId = `MB-2026-${randomNum}`;
      let paymentDetail = 'Cash / UPI on Delivery';
      if (paymentMethod === 'UPI') paymentDetail = `${upiApp} (${upiId})`;
      if (paymentMethod === 'CARD') paymentDetail = `Card ending ${cardNumber.slice(-4)}`;
      if (paymentMethod === 'NETBANKING') paymentDetail = bankName;

      const order: OrderRecord = {
        orderId,
        createdAt: new Date().toISOString(),
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        state,
        pincode: cleanPin,
        deliveryMethod,
        paymentMethod,
        paymentDetail,
        items: [...items],
        subtotal,
        discount,
        shippingFee: shippingFee + giftFee,
        codFee,
        giftWrap,
        giftMessage: giftWrap && giftMessage.trim() ? giftMessage.trim() : undefined,
        total: grandTotal,
        stage: 'Confirmed',
        estimatedDelivery:
          deliveryMethod === 'sameday'
            ? 'Arriving tomorrow by 6:00 PM'
            : 'Arriving in 2–3 business days',
        whatsappUpdates,
      };

      setProcessing(false);
      setConfirmedOrder(order);
      onOrderComplete(order);
    }, 850);
  };

  const handleResetAndClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/60 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="relative w-full max-w-5xl bg-surface rounded-md border border-outline-variant shadow-2xl my-auto max-h-[94vh] flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-outline-variant bg-surface-card flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-headline text-[22px] font-semibold tracking-wider uppercase text-on-surface">
              MISS BLING
            </span>
            <span className="text-on-surface-muted" aria-hidden="true">
              ·
            </span>
            <span className="font-label text-[12px] uppercase tracking-wider text-on-surface-muted inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-success" />
              <span>Express Checkout</span>
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmed Receipt Screen */}
        {confirmedOrder ? (
          <div className="p-6 sm:p-10 overflow-y-auto">
            <div className="max-w-2xl mx-auto bg-surface-card border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-10 h-10 text-success shrink-0 mt-0.5" strokeWidth={1.75} />
                <div>
                  <p className="font-label text-[11px] font-semibold uppercase tracking-widest text-success">
                    Order #{confirmedOrder.orderId} Confirmed — Preparing Shipment
                  </p>
                  <h2 className="font-headline text-[28px] leading-[34px] font-semibold text-on-surface mt-1">
                    Thank you, {confirmedOrder.customerName.split(' ')[0]}.
                  </h2>
                  <p className="font-body text-[14px] text-on-surface-muted mt-1">
                    Your Korean demi-fine pieces are being prepared at our Mumbai atelier.{' '}
                    {confirmedOrder.estimatedDelivery}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded bg-surface border border-outline-variant text-[13px]">
                <div>
                  <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
                    Delivering To
                  </p>
                  <p className="font-medium text-on-surface mt-1">{confirmedOrder.customerName}</p>
                  <p className="text-on-surface-muted">{confirmedOrder.address}</p>
                  <p className="text-on-surface-muted">
                    {confirmedOrder.city}, {confirmedOrder.state} — {confirmedOrder.pincode}
                  </p>
                  <p className="text-on-surface-muted mt-1">{confirmedOrder.phone}</p>
                </div>
                <div>
                  <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
                    Payment &amp; Dispatch
                  </p>
                  <p className="font-medium text-on-surface mt-1">
                    {confirmedOrder.paymentMethod} · {confirmedOrder.paymentDetail}
                  </p>
                  <p className="text-on-surface-muted mt-1">
                    {confirmedOrder.deliveryMethod === 'sameday'
                      ? 'Priority Next-Day Air'
                      : 'Insured Express Courier'}
                  </p>
                  {confirmedOrder.whatsappUpdates && (
                    <p className="text-success mt-1">WhatsApp tracking alerts active</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
                  Receipt Summary
                </p>
                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.finish}`}
                    className="flex items-center justify-between gap-3 py-2 border-b border-outline-variant/70 text-[13px]"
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
                    <span className="font-medium tabular-nums text-on-surface shrink-0">
                      {formatINR(item.price * item.qty)}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2 font-title text-[16px] font-semibold text-on-surface">
                  <span>Total {confirmedOrder.paymentMethod === 'COD' ? 'Payable on Delivery' : 'Paid'}</span>
                  <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const id = confirmedOrder.orderId;
                    setConfirmedOrder(null);
                    onClose();
                    onTrackOrder(id);
                  }}
                  className="flex-1 min-w-[180px] py-3 px-5 rounded bg-primary text-on-primary font-label text-[12px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors"
                >
                  Track This Order Live
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="py-3 px-6 rounded border border-outline text-on-surface font-label text-[12px] font-semibold uppercase tracking-wider hover:border-primary transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Checkout Form + Order Summary */
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Form Column */}
            <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col gap-7 border-b lg:border-b-0 lg:border-r border-outline-variant">
              {/* 1. Contact & Shipping */}
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                    1. Shipping Address
                  </h2>
                  <span className="font-body text-[12px] text-on-surface-muted">
                    25,000+ Indian pincodes
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      Mobile Number (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                    Email for Receipt &amp; Care Guide
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                    Street Address, Apartment / Landmark
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      Pincode
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] font-mono text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      State
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                    >
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {giftWrap && (
                  <div>
                    <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                      Handwritten Gift Card Message (Optional)
                    </label>
                    <input
                      type="text"
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Write a personal note for the recipient..."
                      className="w-full px-3.5 py-2.5 rounded bg-surface-card border border-outline text-[14px] text-on-surface focus:border-accent focus:outline-none"
                    />
                  </div>
                )}

                <label className="inline-flex items-center gap-2 text-[13px] text-on-surface cursor-pointer">
                  <input
                    type="checkbox"
                    checked={whatsappUpdates}
                    onChange={(e) => setWhatsappUpdates(e.target.checked)}
                    className="rounded border-outline text-primary focus:ring-accent"
                  />
                  <span>Send live courier milestones on WhatsApp</span>
                </label>
              </section>

              {/* 2. Delivery Method */}
              <section className="flex flex-col gap-3">
                <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                  2. Delivery Speed
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('express')}
                    className={`p-3.5 rounded-md border text-left transition-colors ${
                      deliveryMethod === 'express'
                        ? 'border-primary bg-surface-card'
                        : 'border-outline bg-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-[13px] font-semibold text-on-surface inline-flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-accent-bronze" />
                        <span>Insured Express</span>
                      </span>
                      <span className="font-body text-[13px] font-semibold tabular-nums text-on-surface">
                        {baseShipping === 0 ? 'Free' : formatINR(baseShipping)}
                      </span>
                    </div>
                    <p className="font-body text-[12px] text-on-surface-muted mt-1">
                      2–3 business days · Tamper-proof velvet box
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('sameday')}
                    className={`p-3.5 rounded-md border text-left transition-colors ${
                      deliveryMethod === 'sameday'
                        ? 'border-primary bg-surface-card'
                        : 'border-outline bg-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title text-[13px] font-semibold text-on-surface">
                        Priority Next-Day Air
                      </span>
                      <span className="font-body text-[13px] font-semibold tabular-nums text-on-surface">
                        ₹149
                      </span>
                    </div>
                    <p className="font-body text-[12px] text-on-surface-muted mt-1">
                      Guaranteed next-day in Mumbai, Delhi &amp; Bengaluru
                    </p>
                  </button>
                </div>
              </section>

              {/* 3. Payment Method (Simulated Demo) */}
              <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                      3. Payment Method
                    </h2>
                    <p className="font-body text-[12px] text-on-surface-muted">
                      256-bit encrypted checkout · Simulated demo transaction
                    </p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-on-surface-muted">
                    <UpiMark className="h-3.5 w-auto text-on-surface" />
                    <VisaLogo className="h-3 w-auto text-on-surface" />
                    <MastercardLogo className="h-3.5 w-auto" />
                    <RuPayLogo className="h-3.5 w-auto text-on-surface" />
                  </div>
                </div>

                {/* Method Selector Tiles */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`relative px-3 py-3 rounded-md border text-left flex flex-col justify-between gap-2 transition-all ${
                      paymentMethod === 'UPI'
                        ? 'border-primary bg-primary text-on-primary shadow-sm'
                        : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <UpiMark className="h-3.5 w-auto" />
                      {paymentMethod === 'UPI' && (
                        <span className="w-4 h-4 rounded-full bg-accent text-on-accent flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-title text-[12px] font-semibold whitespace-nowrap">
                        UPI Apps &amp; QR
                      </p>
                      <p
                        className={`text-[10px] ${
                          paymentMethod === 'UPI' ? 'text-on-primary/75' : 'text-on-surface-muted'
                        }`}
                      >
                        Instant · Zero Fee
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('CARD')}
                    className={`relative px-3 py-3 rounded-md border text-left flex flex-col justify-between gap-2 transition-all ${
                      paymentMethod === 'CARD'
                        ? 'border-primary bg-primary text-on-primary shadow-sm'
                        : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <CreditCard className="w-4 h-4" />
                      {paymentMethod === 'CARD' && (
                        <span className="w-4 h-4 rounded-full bg-accent text-on-accent flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-title text-[12px] font-semibold whitespace-nowrap">
                        Credit / Debit
                      </p>
                      <p
                        className={`text-[10px] ${
                          paymentMethod === 'CARD' ? 'text-on-primary/75' : 'text-on-surface-muted'
                        }`}
                      >
                        Visa, MC, RuPay
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('NETBANKING')}
                    className={`relative px-3 py-3 rounded-md border text-left flex flex-col justify-between gap-2 transition-all ${
                      paymentMethod === 'NETBANKING'
                        ? 'border-primary bg-primary text-on-primary shadow-sm'
                        : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Building2 className="w-4 h-4" />
                      {paymentMethod === 'NETBANKING' && (
                        <span className="w-4 h-4 rounded-full bg-accent text-on-accent flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-title text-[12px] font-semibold whitespace-nowrap">
                        Net Banking
                      </p>
                      <p
                        className={`text-[10px] ${
                          paymentMethod === 'NETBANKING'
                            ? 'text-on-primary/75'
                            : 'text-on-surface-muted'
                        }`}
                      >
                        All Major Banks
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`relative px-3 py-3 rounded-md border text-left flex flex-col justify-between gap-2 transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-primary bg-primary text-on-primary shadow-sm'
                        : 'border-outline bg-surface-card text-on-surface hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Wallet className="w-4 h-4" />
                      {paymentMethod === 'COD' && (
                        <span className="w-4 h-4 rounded-full bg-accent text-on-accent flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-title text-[12px] font-semibold whitespace-nowrap">
                        Pay on Delivery
                      </p>
                      <p
                        className={`text-[10px] ${
                          paymentMethod === 'COD' ? 'text-on-primary/75' : 'text-on-surface-muted'
                        }`}
                      >
                        Cash or UPI (+₹49)
                      </p>
                    </div>
                  </button>
                </div>

                {/* UPI Studio Panel */}
                {paymentMethod === 'UPI' && (
                  <div className="rounded-md bg-surface-card border border-outline-variant overflow-hidden">
                    <div className="px-4 py-3 bg-surface-container/70 border-b border-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <UpiMark className="h-4 w-auto text-on-surface" />
                        <span className="font-body text-[12px] text-on-surface-muted">
                          Select your preferred UPI app or scan QR
                        </span>
                      </div>
                      <span className="font-label text-[11px] font-semibold text-success">
                        Instant Approval
                      </span>
                    </div>

                    <div className="p-4 flex flex-col gap-4">
                      {/* UPI App Logo Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          {
                            name: 'Google Pay',
                            handle: '@okhdfcbank',
                            logo: <GooglePayLogo className="w-6 h-6 shrink-0" />,
                          },
                          {
                            name: 'PhonePe',
                            handle: '@ybl',
                            logo: <PhonePeLogo className="w-6 h-6 shrink-0" />,
                          },
                          {
                            name: 'Paytm',
                            handle: '@paytm',
                            logo: <PaytmLogo className="h-6 w-auto shrink-0" />,
                          },
                          {
                            name: 'BHIM UPI',
                            handle: '@upi',
                            logo: <BhimLogo className="w-6 h-6 shrink-0" />,
                          },
                        ].map((app) => {
                          const active = upiApp === app.name;
                          return (
                            <button
                              key={app.name}
                              type="button"
                              onClick={() => {
                                setUpiApp(app.name);
                                applyUpiSuffix(app.handle);
                              }}
                              className={`relative p-2.5 rounded-md border flex flex-col items-center justify-center gap-1.5 transition-all ${
                                active
                                  ? 'border-accent bg-blush-tint/35 ring-1 ring-accent'
                                  : 'border-outline-variant bg-surface hover:border-accent'
                              }`}
                            >
                              {active && (
                                <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-primary text-on-primary flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                                </span>
                              )}
                              {app.logo}
                              <span className="font-title text-[11px] font-semibold text-on-surface whitespace-nowrap">
                                {app.name}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* QR Code + UPI ID Split */}
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2 border-t border-outline-variant/80">
                        <div className="sm:col-span-5 flex flex-col items-center text-center p-3 rounded-md bg-surface border border-outline-variant">
                          <div className="relative p-2 bg-white rounded border border-outline-variant shadow-xs">
                            <UpiQrMatrix className="w-24 h-24" />
                          </div>
                          <p className="font-mono text-[11px] text-on-surface mt-2">
                            missbling@hdfcbank
                          </p>
                          <button
                            type="button"
                            onClick={() => setUpiQrVerified(true)}
                            className={`mt-1.5 inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                              upiQrVerified
                                ? 'bg-success/15 text-success'
                                : 'bg-surface-container text-on-surface hover:bg-accent/25'
                            }`}
                          >
                            <QrCode className="w-3 h-3" />
                            <span>
                              {upiQrVerified
                                ? `QR Verified (${formatINR(grandTotal)})`
                                : `Simulate Scan · ${formatINR(grandTotal)}`}
                            </span>
                          </button>
                        </div>

                        <div className="sm:col-span-7 flex flex-col gap-2.5">
                          <div>
                            <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                              Or Pay via {upiApp} ID
                            </label>
                            <input
                              type="text"
                              value={upiId}
                              onChange={(e) => {
                                setUpiId(e.target.value);
                                setUpiQrVerified(false);
                              }}
                              placeholder="yourname@okicici"
                              className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline text-[14px] font-mono text-on-surface focus:border-accent focus:outline-none"
                            />
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-body text-[11px] text-on-surface-muted">
                              Quick fill:
                            </span>
                            {['@okhdfcbank', '@okicici', '@ybl', '@paytm'].map((suffix) => (
                              <button
                                key={suffix}
                                type="button"
                                onClick={() => applyUpiSuffix(suffix)}
                                className="px-2 py-0.5 rounded bg-surface-container border border-outline-variant font-mono text-[11px] text-on-surface hover:border-accent transition-colors"
                              >
                                {suffix}
                              </button>
                            ))}
                          </div>
                          <p className="font-body text-[11px] text-on-surface-muted">
                            Approve the collect request in your {upiApp} app after clicking Complete
                            Order.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Payment Studio with Live Espresso & Gold Virtual Card */}
                {paymentMethod === 'CARD' && (
                  <div className="p-4 rounded-md bg-surface-card border border-outline-variant flex flex-col gap-4">
                    {/* Live Virtual Card Preview */}
                    <div className="rounded-md bg-gradient-to-br from-primary via-[#292421] to-[#3B3126] text-on-primary p-5 border border-accent/35 shadow-md flex flex-col justify-between min-h-[148px]">
                      <div className="flex items-center justify-between">
                        <span className="font-headline text-[16px] tracking-widest uppercase text-accent">
                          MISS BLING PRIVÉ
                        </span>
                        <div className="flex items-center gap-2">
                          {detectedNetwork === 'visa' && <VisaLogo className="h-4 w-auto text-on-primary" />}
                          {detectedNetwork === 'mastercard' && <MastercardLogo className="h-5 w-auto" />}
                          {detectedNetwork === 'rupay' && <RuPayLogo className="h-4 w-auto text-on-primary" />}
                        </div>
                      </div>
                      <p className="font-mono text-[16px] sm:text-[18px] tracking-[0.16em] text-on-primary/95 my-3 tabular-nums">
                        {cardNumber || '4532 8810 4421 8842'}
                      </p>
                      <div className="flex items-end justify-between text-[11px]">
                        <div>
                          <span className="block text-[9px] uppercase tracking-widest text-on-primary/60">
                            Cardholder
                          </span>
                          <span className="font-label uppercase tracking-wider text-on-primary">
                            {cardName || 'ANANYA SHARMA'}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-[9px] uppercase tracking-widest text-on-primary/60">
                            Valid Thru
                          </span>
                          <span className="font-mono text-on-primary tabular-nums">
                            {cardExpiry || '08/29'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
                          Card Number
                        </label>
                        <div className="flex items-center gap-2 text-on-surface-muted">
                          <VisaLogo className="h-3 w-auto" />
                          <MastercardLogo className="h-3.5 w-auto" />
                          <RuPayLogo className="h-3 w-auto" />
                        </div>
                      </div>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        placeholder="4532 1100 4421 8842"
                        className="w-full px-3.5 py-2.5 rounded bg-surface border border-outline text-[14px] font-mono text-on-surface focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-1">
                        <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                          Expiry
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          placeholder="MM/YY"
                          className="w-full px-3 py-2.5 rounded bg-surface border border-outline text-[14px] font-mono text-on-surface focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          className="w-full px-3 py-2.5 rounded bg-surface border border-outline text-[14px] font-mono text-on-surface focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="block font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted mb-1">
                          Name
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          className="w-full px-3 py-2.5 rounded bg-surface border border-outline text-[13px] text-on-surface focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Visual Net Banking Selector */}
                {paymentMethod === 'NETBANKING' && (
                  <div className="p-4 rounded-md bg-surface-card border border-outline-variant flex flex-col gap-3">
                    <p className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-muted">
                      Popular Indian Banks
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {NET_BANKING_BANKS.map((bank) => {
                        const active = bankName === bank;
                        return (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setBankName(bank)}
                            className={`px-3 py-2.5 rounded border text-left text-[12px] font-medium transition-colors flex items-center justify-between gap-2 ${
                              active
                                ? 'border-primary bg-surface-container text-on-surface'
                                : 'border-outline-variant bg-surface text-on-surface-muted hover:border-accent'
                            }`}
                          >
                            <span className="truncate">{bank}</span>
                            {active && <Check className="w-3.5 h-3.5 text-success shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Cash / UPI on Delivery */}
                {paymentMethod === 'COD' && (
                  <div className="p-4 rounded-md bg-surface-card border border-outline-variant flex items-start justify-between gap-4 text-[13px] text-on-surface">
                    <div>
                      <p className="font-semibold">Cash or UPI QR on Delivery (+₹49 handling fee)</p>
                      <p className="text-on-surface-muted mt-1">
                        Pay {formatINR(grandTotal)} in cash or scan the courier&apos;s UPI QR when
                        your Miss Bling parcel arrives at {pincode || 'your address'}.
                      </p>
                    </div>
                    <UpiMark className="h-4 w-auto text-on-surface shrink-0 mt-0.5" />
                  </div>
                )}
              </section>

              {error && (
                <div className="p-3 rounded bg-error/10 border border-error/40 text-error text-[13px]">
                  {error}
                </div>
              )}
            </div>

            {/* Right Sticky Summary Column */}
            <div className="lg:col-span-5 bg-surface-container/60 p-5 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-[22px] font-semibold text-on-surface">
                  Order Summary
                </h2>

                <div className="flex flex-col gap-3 max-h-[260px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.finish}-${item.size ?? ''}`}
                      className="flex items-center gap-3 p-2.5 rounded bg-surface-card border border-outline-variant"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-title text-[13px] font-semibold text-on-surface truncate">
                          {item.name}
                        </p>
                        <p className="font-body text-[12px] text-on-surface-muted">
                          {item.finish} · Qty {item.qty}
                        </p>
                      </div>
                      <span className="font-body text-[13px] font-semibold tabular-nums text-on-surface shrink-0">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-outline-variant pt-4 flex flex-col gap-2 text-[13px]">
                  <div className="flex items-center justify-between text-on-surface-muted">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-on-surface">{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-success">
                      <span>Promo ({promoCode})</span>
                      <span className="tabular-nums">-{formatINR(discount)}</span>
                    </div>
                  )}
                  {giftWrap && (
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span>Signature Gift Box</span>
                      <span className="tabular-nums text-on-surface">{formatINR(giftFee)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-on-surface-muted">
                    <span>Delivery</span>
                    <span className="tabular-nums text-on-surface">
                      {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                    </span>
                  </div>
                  {codFee > 0 && (
                    <div className="flex items-center justify-between text-on-surface-muted">
                      <span>COD Verification Fee</span>
                      <span className="tabular-nums text-on-surface">{formatINR(codFee)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-3 border-t border-outline-variant font-title text-[17px] font-semibold text-on-surface">
                    <span>Total Payable</span>
                    <span className="tabular-nums">{formatINR(grandTotal)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={processing || items.length === 0}
                  className="w-full py-3.5 px-6 rounded bg-primary text-on-primary font-label text-[13px] font-semibold uppercase tracking-wider hover:bg-accent hover:text-on-accent transition-colors disabled:opacity-60"
                >
                  {processing
                    ? 'Verifying Demo Payment...'
                    : paymentMethod === 'COD'
                    ? `Confirm COD Order — ${formatINR(grandTotal)}`
                    : `Complete Order — ${formatINR(grandTotal)}`}
                </button>
                <p className="flex items-center justify-center gap-1.5 font-body text-[12px] text-on-surface-muted text-center">
                  <ShieldCheck className="w-4 h-4 text-accent-bronze shrink-0" />
                  <span>Demo storefront checkout — no real payment is charged</span>
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
