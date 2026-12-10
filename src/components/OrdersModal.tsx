import React from 'react';
import { PackageCheck, X } from 'lucide-react';
import { ORDER_STATUS_LABELS, UI_COPY } from '../data/i18n';
import { Language, Order, OrderStatus } from '../types/store';

interface OrdersModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

const STAGES: OrderStatus[] = ['Confirmed', 'Packed', 'Shipped', 'Delivered'];

export const OrdersModal: React.FC<OrdersModalProps> = ({ lang, isOpen, onClose, orders }) => {
  if (!isOpen) return null;

  const t = UI_COPY[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.ordersTitle}
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-6 py-4">
          <h2 className="font-display text-xl font-bold text-[#121316]">{t.ordersTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#525660] hover:bg-[#F2EFE9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-black/10 bg-white py-14 text-center">
              <PackageCheck className="mx-auto h-10 w-10 text-[#525660]" />
              <h3 className="mt-3 font-display text-lg font-bold text-[#121316]">
                {t.noOrdersTitle}
              </h3>
              <p className="mt-1 text-sm text-[#525660]">{t.noOrdersDesc}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => {
                const currentIdx = STAGES.indexOf(order.status);
                return (
                  <div
                    key={order.id}
                    className="rounded-xl border border-black/10 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
                      <div>
                        <p className="text-sm font-bold text-[#121316] tabular-nums">
                          #{order.orderNumber}
                        </p>
                        <p className="text-xs text-[#525660]">
                          {new Date(order.createdAt).toLocaleString(
                            lang === 'en' ? 'en-IN' : 'hi-IN',
                            { dateStyle: 'medium', timeStyle: 'short' }
                          )}{' '}
                          · {order.paymentMethod}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#047857]">
                        {ORDER_STATUS_LABELS[order.status][lang]}
                      </span>
                    </div>

                    {/* 4-Stage Progress Bar */}
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {STAGES.map((stage, idx) => (
                        <div key={stage}>
                          <div
                            className={`h-1.5 rounded-full ${
                              idx <= currentIdx ? 'bg-[#1D4ED8]' : 'bg-[#EFECE5]'
                            }`}
                          />
                          <span className="mt-1 block text-[11px] font-medium text-[#525660]">
                            {stage}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 space-y-1.5 border-t border-black/[0.06] pt-3 text-xs">
                      {order.items.map((item) => (
                        <div key={item.key} className="flex justify-between text-[#3F424A]">
                          <span>
                            {lang === 'en' ? item.name : item.nameHi} · {item.size} ×{' '}
                            {item.quantity}
                          </span>
                          <span className="font-semibold tabular-nums">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-3 text-xs">
                      <span className="text-[#525660]">
                        {order.shippingAddress.fullName} · {order.shippingAddress.city} (
                        {order.shippingAddress.pincode})
                      </span>
                      <span className="text-sm font-bold text-[#121316] tabular-nums">
                        ₹{order.total.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
