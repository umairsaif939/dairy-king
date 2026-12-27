import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, CheckCircle2, ShoppingBag, Database } from 'lucide-react';
import { CartItem, isSupabaseConfigured, OrderResult, submitDairyOrder } from '../lib/supabase';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [area, setArea] = useState('Johar Town, Lahore');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'JazzCash' | 'EasyPaisa'>('Cash on Delivery');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<OrderResult | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 1500 ? 0 : 100;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setError('Please enter your name, phone number, and delivery address.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitDairyOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryAddress: deliveryAddress.trim(),
        area,
        paymentMethod,
        notes: notes.trim(),
        items,
        subtotal,
        deliveryFee,
        total,
      });
      setReceipt(result);
      onClearCart();
    } catch {
      setError('Could not place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setReceipt(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={resetAndClose}
        className="fixed inset-0 bg-[#2E1A0F]/55 backdrop-blur-xs"
      />

      {/* Slide-over Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-[#FFFDF2] text-[#2E1A0F] h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2E1A0F]/10 flex items-center justify-between bg-[#FFD426]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#0A3D91]" />
            <h2 className="font-display font-bold text-2xl text-[#0A3D91]">
              My Dairy Tray
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close tray"
            className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Supabase Status Banner */}
        <div className="px-6 py-2 bg-[#0A3D91] text-white text-xs font-semibold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#FFD426]" />
            {isSupabaseConfigured
              ? 'Connected to Supabase Live Orders'
              : 'Supabase Ready (Local Demo Mode)'}
          </span>
          <span className="text-[#FFD426]">Free delivery Rs 1,500+</span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {receipt ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#18B87A]/15 text-[#18B87A] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-3xl text-[#0A3D91]">
                Order Confirmed!
              </h3>
              <p className="text-sm text-[#2E1A0F]/75">
                Thank you, <span className="font-bold">{customerName}</span>! Your fresh Dairy King order is being prepared at 122-J Johar Town.
              </p>
              <div className="bg-[#FFD426]/30 border-2 border-[#FFD426] rounded-2xl p-4 space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#2E1A0F]/70">
                  Order Reference
                </div>
                <div className="font-display font-bold text-2xl text-[#0A3D91]">
                  {receipt.orderCode}
                </div>
                <div className="text-xs font-semibold text-[#2E1A0F]/70">
                  Saved via {receipt.source === 'supabase' ? 'Supabase Database' : 'Local Session'}
                </div>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#0A3D91] text-[#FFD426] font-bold py-3.5 rounded-full hover:bg-[#1758C7] transition cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="text-5xl">🥛</div>
              <h3 className="font-display font-bold text-2xl">Your tray is empty</h3>
              <p className="text-sm text-[#2E1A0F]/65">
                Add fresh milk, yogurt, kheer, almond milk, or desi ghee to place an order.
              </p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-[#2E1A0F]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate">{item.product.name}</div>
                        <div className="text-xs text-[#2E1A0F]/60">
                          Rs {item.product.price.toLocaleString()} • {item.product.unit}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center bg-[#FFFDF2] border border-[#2E1A0F]/15 rounded-full px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#FFD426]/40 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-extrabold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#FFD426]/40 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id)}
                        aria-label="Remove item"
                        className="text-[#E03A2F]/70 hover:text-[#E03A2F] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="bg-white rounded-2xl p-4 border border-[#2E1A0F]/10 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#2E1A0F]/70">Subtotal</span>
                  <span className="font-bold">Rs {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#2E1A0F]/70">Lahore Delivery</span>
                  <span className="font-bold">
                    {deliveryFee === 0 ? 'FREE' : `Rs ${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#2E1A0F]/10 flex justify-between text-base font-extrabold text-[#0A3D91]">
                  <span>Total</span>
                  <span>Rs {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3">
                <h4 className="font-display font-bold text-lg text-[#0A3D91]">
                  Delivery Details
                </h4>
                <input
                  type="text"
                  placeholder="Your Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2E1A0F]/15 text-sm focus:outline-none focus:border-[#0A3D91]"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (e.g. 0300-1234567) *"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2E1A0F]/15 text-sm focus:outline-none focus:border-[#0A3D91]"
                />
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2E1A0F]/15 text-sm focus:outline-none focus:border-[#0A3D91]"
                >
                  <option value="Johar Town, Lahore">Johar Town, Lahore</option>
                  <option value="Model Town, Lahore">Model Town, Lahore</option>
                  <option value="Wapda Town, Lahore">Wapda Town, Lahore</option>
                  <option value="DHA Lahore">DHA Lahore</option>
                  <option value="Gulberg, Lahore">Gulberg, Lahore</option>
                  <option value="Bahria Town, Lahore">Bahria Town, Lahore</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="House / Street / Landmark Address *"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2E1A0F]/15 text-sm focus:outline-none focus:border-[#0A3D91]"
                />
                <div className="grid grid-cols-3 gap-2">
                  {(['Cash on Delivery', 'JazzCash', 'EasyPaisa'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#0A3D91] text-[#FFD426] border-[#0A3D91]'
                          : 'bg-white text-[#2E1A0F] border-[#2E1A0F]/15'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Delivery notes (optional, e.g. morning batch)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#2E1A0F]/15 text-sm focus:outline-none focus:border-[#0A3D91]"
                />

                {error && (
                  <div className="text-xs font-bold text-[#E03A2F] bg-[#E03A2F]/10 px-3 py-2 rounded-lg">
                    {error}
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Submit */}
        {items.length > 0 && !receipt && (
          <div className="p-5 border-t border-[#2E1A0F]/10 bg-white">
            <button
              type="submit"
              form="checkout-form"
              disabled={submitting}
              className="w-full bg-[#0A3D91] text-[#FFD426] font-display font-bold text-lg py-3.5 rounded-full shadow-lg hover:bg-[#1758C7] active:scale-[0.98] transition cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Placing Order...' : `Place Order • Rs ${total.toLocaleString()}`}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
