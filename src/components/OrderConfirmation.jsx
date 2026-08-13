import React from 'react';
import { useCart } from '../context/CartContext';
import { PICKUP_SLOTS } from '../data/menuData';

export default function OrderConfirmation() {
  const { completedOrder, setCurrentStep } = useCart();

  if (!completedOrder) {
    return (
      <div className="text-center py-20">
        <button onClick={() => setCurrentStep('menu')} className="px-4 py-2 bg-red-600 text-white rounded-lg">
          Return to Menu
        </button>
      </div>
    );
  }

  const {
    ticketNumber,
    timestamp,
    cartItems,
    pickupSlot,
    grandTotal,
    customer
  } = completedOrder;

  const slotInfo = PICKUP_SLOTS.find(s => s.id === pickupSlot) || PICKUP_SLOTS[0];

  return (
    <div className="max-w-2xl mx-auto w-full p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col items-center text-center gap-6 my-6 animate-fade-in">
      
      {/* Animated Check Icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 text-4xl shadow-xl shadow-emerald-500/20 animate-bounce">
        ✓
      </div>

      <div>
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
          Order Confirmed & Sent to Kitchen
        </span>
        <h2 className="text-3xl font-black text-slate-100 mt-1">
          Drive-Thru Ticket #{ticketNumber}
        </h2>
        <p className="text-xs font-mono text-slate-400 mt-1">
          Order placed at {timestamp} · {slotInfo.window}
        </p>
      </div>

      {/* Pickup Window Callout */}
      <div className="w-full bg-gradient-to-r from-red-600/20 via-amber-500/20 to-red-600/20 border border-amber-500/40 rounded-2xl p-5 text-slate-100 flex flex-col items-center gap-2">
        <span className="text-2xl">🚗</span>
        <h3 className="font-extrabold text-lg text-amber-400 font-sans">
          Proceed to {slotInfo.window} ({slotInfo.label})
        </h3>
        <p className="text-xs font-mono text-slate-300 max-w-md">
          Please pull up your vehicle ({customer.vehicle || 'Vehicle'}) to {slotInfo.window}. Our drive-thru team will scan Ticket #{ticketNumber}.
        </p>
      </div>

      {/* Item Summary Ticket */}
      <div className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-left font-mono text-xs text-slate-300 space-y-3">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3 font-bold text-slate-100">
          <span>Customer: {customer.customerName}</span>
          <span className="text-amber-400">${grandTotal.toFixed(2)} Paid</span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {cartItems.map((ci, idx) => (
            <div key={idx} className="flex justify-between">
              <div>
                <span className="text-white font-bold">{ci.quantity}x {ci.item.name}</span>
                {ci.selectedSize && <span className="text-slate-400 text-[11px] block">Size: {ci.selectedSize.name}</span>}
                {ci.selectedToppings?.length > 0 && <span className="text-slate-400 text-[11px] block">Extras: {ci.selectedToppings.map(t=>t.name).join(', ')}</span>}
              </div>
              <span className="font-bold">${ci.itemTotalPrice.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Start New Order CTA */}
      <button
        onClick={() => setCurrentStep('menu')}
        className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs shadow-xl shadow-red-600/30 transition-all hover:scale-[1.02]"
      >
        START A NEW DRIVE-THRU ORDER
      </button>
    </div>
  );
}
