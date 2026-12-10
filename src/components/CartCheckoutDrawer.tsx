import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { CartItem, Language, Order, PaymentMethod, ShippingAddress } from '../types/store';
import { ProductVisual } from './GarmentGraphic';

interface CartCheckoutDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (address: ShippingAddress, paymentMethod: PaymentMethod) => Order;
  onOpenOrders: () => void;
}

const FREE_SHIPPING_THRESHOLD = 2999;
const SHIPPING_CHARGE = 149;

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onOpenOrders,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'success'>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
  });
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const t = UI_COPY[lang];
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingFee = qualifiesFree ? 0 : SHIPPING_CHARGE;
  const total = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleClose = () => {
    if (step === 'success') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    setErrorMsg('');
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName.trim()) {
      setErrorMsg(lang === 'en' ? 'Please enter your full name.' : 'कृपया अपना पूरा नाम लिखें।');
      return;
    }
    if (!/^\d{10}$/.test(address.phone.trim())) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid 10-digit mobile number.'
          : 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।'
      );
      return;
    }
    if (!address.street.trim() || !address.city.trim()) {
      setErrorMsg(
        lang === 'en' ? 'Please enter your complete street address and city.' : 'कृपया पूरा पता और शहर लिखें।'
      );
      return;
    }
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      setErrorMsg(
        lang === 'en' ? 'Please enter a valid 6-digit PIN code.' : 'कृपया 6 अंकों का सही पिन कोड लिखें।'
      );
      return;
    }

    setErrorMsg('');
    const created = onPlaceOrder(address, paymentMethod);
    setConfirmedOrder(created);
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.yourBag}
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label={t.backToBag}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg hover:bg-[#F2EFE9]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#121316]">
              {step === 'bag' && `${t.yourBag} (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && t.checkoutTitle}
              {step === 'success' && t.orderSuccessTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#525660] hover:bg-[#F2EFE9] hover:text-[#121316]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFECE5] text-[#121316]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#121316]">
                    {t.emptyBagTitle}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#525660]">{t.emptyBagDesc}</p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 min-h-[42px] cursor-pointer rounded-lg bg-[#121316] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Free Shipping Progress */}
                  <div className="rounded-xl border border-black/10 bg-white p-3.5">
                    <p className="text-xs font-medium text-[#121316]">
                      {qualifiesFree
                        ? t.freeShippingUnlocked
                        : t.freeShippingRemaining.replace(
                            '{amount}',
                            remainingForFree.toLocaleString('en-IN')
                          )}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE5]">
                      <div
                        className="h-full rounded-full bg-[#047857] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-black/10">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-4 py-4">
                        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg border border-black/10 bg-[#F2EFE9]">
                          <ProductVisual
                            imageUrl={item.imageUrl}
                            silhouette={item.silhouette}
                            colorHex={item.colorHex}
                            alt={lang === 'en' ? item.name : item.nameHi}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-semibold text-[#121316]">
                                {lang === 'en' ? item.name : item.nameHi}
                              </h3>
                              <p className="mt-0.5 text-xs text-[#525660]">
                                {lang === 'en' ? item.colorName : item.colorNameHi} · {item.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label="Remove item"
                              className="cursor-pointer p-1 text-[#767A85] hover:text-[#DC2626]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-lg border border-black/15 bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#F2EFE9]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center hover:bg-[#F2EFE9]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-bold text-[#121316] tabular-nums">
                              ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-[#121316]">{t.deliveryDetails}</h3>
                <div className="mt-3 space-y-3">
                  <input
                    type="text"
                    placeholder={t.fullName}
                    value={address.fullName}
                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder={t.phoneNumber}
                    value={address.phone}
                    onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder={t.streetAddress}
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder={t.city}
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder={t.pincode}
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      className="min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm tabular-nums focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#121316]">{t.paymentMethod}</h3>
                <div className="mt-2.5 space-y-2">
                  {(
                    [
                      { id: 'UPI', label: t.upiLabel },
                      { id: 'Card', label: t.cardLabel },
                      { id: 'COD', label: t.codLabel },
                    ] as Array<{ id: PaymentMethod; label: string }>
                  ).map((method) => (
                    <label
                      key={method.id}
                      className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        paymentMethod === method.id
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#121316]'
                          : 'border-black/15 bg-white text-[#454852]'
                      }`}
                    >
                      <span>{method.label}</span>
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="accent-[#1D4ED8]"
                      />
                    </label>
                  ))}
                </div>
                {paymentMethod === 'COD' && (
                  <p className="mt-2 rounded-lg bg-[#FEF3C7] px-3 py-2 text-xs text-[#92400E]">
                    {t.codNote.replace('{total}', total.toLocaleString('en-IN'))}
                  </p>
                )}
              </div>

              {errorMsg && (
                <p className="rounded-lg bg-[#FEE2E2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                  {errorMsg}
                </p>
              )}
            </form>
          )}

          {step === 'success' && confirmedOrder && (
            <div className="py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D1FAE5] text-[#047857]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#121316]">
                {lang === 'en'
                  ? `Order #${confirmedOrder.orderNumber} Confirmed`
                  : `ऑर्डर #${confirmedOrder.orderNumber} कन्फर्म`}
              </h3>
              <p className="mt-2 text-sm text-[#525660]">{t.orderSuccessDesc}</p>

              <div className="mt-6 space-y-3 rounded-xl border border-black/10 bg-white p-4 text-sm">
                <div className="flex justify-between text-xs text-[#525660]">
                  <span>{confirmedOrder.shippingAddress.fullName}</span>
                  <span>{confirmedOrder.paymentMethod}</span>
                </div>
                <p className="text-xs text-[#525660]">
                  {confirmedOrder.shippingAddress.street}, {confirmedOrder.shippingAddress.city} —{' '}
                  {confirmedOrder.shippingAddress.pincode}
                </p>
                <div className="border-t border-black/10 pt-3">
                  {confirmedOrder.items.map((item) => (
                    <div key={item.key} className="flex justify-between py-1 text-xs">
                      <span>
                        {lang === 'en' ? item.name : item.nameHi} ({item.size}) × {item.quantity}
                      </span>
                      <span className="font-semibold tabular-nums">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between border-t border-black/10 pt-3 font-bold text-[#121316]">
                  <span>{t.total}</span>
                  <span className="tabular-nums">
                    ₹{confirmedOrder.total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onOpenOrders();
                }}
                className="mt-6 min-h-[44px] w-full cursor-pointer rounded-lg bg-[#121316] py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                {t.trackOrder}
              </button>
            </div>
          )}
        </div>

        {/* Footer Totals & CTA */}
        {items.length > 0 && step !== 'success' && (
          <div className="border-t border-black/10 bg-white px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#525660]">
                <span>{t.subtotal}</span>
                <span className="font-medium text-[#121316] tabular-nums">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#525660]">
                <span>{t.shipping}</span>
                <span className="font-medium text-[#047857] tabular-nums">
                  {shippingFee === 0 ? t.free : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-2.5 text-base font-bold text-[#121316]">
                <span>{t.total}</span>
                <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 min-h-[44px] w-full cursor-pointer rounded-lg bg-[#1D4ED8] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
              >
                {t.proceedCheckout}
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 min-h-[44px] w-full cursor-pointer rounded-lg bg-[#047857] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
              >
                {t.placeOrder} · ₹{total.toLocaleString('en-IN')}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
