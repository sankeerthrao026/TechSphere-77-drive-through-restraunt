import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import PickupSlotPicker from './PickupSlotPicker';

export default function Checkout() {
  const {
    cart,
    subtotal,
    discount,
    tax,
    grandTotal,
    setCurrentStep,
    finalizeOrder
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('window'); // 'window' | 'applepay' | 'card'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName || !phone) return;

    finalizeOrder({
      customerName,
      phone,
      vehicle: vehicle || 'Standard Vehicle',
      paymentMethod
    });
  };

  return (
    <div className="max-w-4xl mx-auto w-full p-4 sm:p-6 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 shadow-2xl flex flex-col gap-6 my-4 animate-fade-in">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 font-sans">
            Drive-Thru Checkout
          </h2>
          <p className="text-xs font-mono text-slate-400">
            Confirm your drive-thru vehicle info and pickup window
          </p>
        </div>

        <button
          onClick={() => setCurrentStep('cart')}
          className="text-xs font-mono text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700"
        >
          ← Back to Cart
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Form: Vehicle & Customer Info (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Pickup Window Selection */}
          <PickupSlotPicker />

          {/* Customer & Vehicle Information */}
          <div className="p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
              Vehicle & Contact Info (for Kiosk Recognition):
            </h3>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Alex Johnson"
                className="w-full px-3.5 py-2.5 bg-slate-900 text-slate-100 text-xs font-mono rounded-xl border border-slate-700 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                Mobile Number (for SMS Order Ticket & Updates) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. (555) 019-2834"
                className="w-full px-3.5 py-2.5 bg-slate-900 text-slate-100 text-xs font-mono rounded-xl border border-slate-700 focus:border-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                Vehicle Color & Model (Helps Drive-Thru Attendant)
              </label>
              <input
                type="text"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="e.g. Silver Honda Civic, License # 7XYZ89"
                className="w-full px-3.5 py-2.5 bg-slate-900 text-slate-100 text-xs font-mono rounded-xl border border-slate-700 focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
              Payment Option:
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('window')}
                className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'window'
                    ? 'bg-red-600/20 border-red-500 text-white font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <span>💵 Cash/Card</span>
                <span className="text-[10px] text-slate-400">Pay at Window</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('applepay')}
                className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'applepay'
                    ? 'bg-red-600/20 border-red-500 text-white font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <span>📱 Apple Pay</span>
                <span className="text-[10px] text-slate-400">Touch & Go</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border font-mono text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-red-600/20 border-red-500 text-white font-bold'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <span>💳 Credit Card</span>
                <span className="text-[10px] text-slate-400">Pre-Pay Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Summary & Place Order Button (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          
          <div className="p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-3 font-mono text-xs">
            <h3 className="font-bold uppercase tracking-wider text-amber-400 pb-2 border-b border-slate-800">
              Order Summary ({cart.length} items):
            </h3>

            <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
              {cart.map(ci => (
                <div key={ci.cartItemId} className="flex justify-between items-start text-slate-300">
                  <span>{ci.quantity}x {ci.item.name}</span>
                  <span className="font-bold">${ci.itemTotalPrice.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-1.5 text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount:</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Tax (8%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Drive-Thru Fee:</span>
                <span>$0.00</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-3 flex justify-between text-sm font-extrabold text-white">
              <span>AMOUNT DUE:</span>
              <span className="text-amber-400 text-base">${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-extrabold text-sm shadow-2xl shadow-red-600/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
          >
            <span>PLACE DRIVE-THRU ORDER</span>
            <span>⚡</span>
          </button>
        </div>
      </form>
    </div>
  );
}
