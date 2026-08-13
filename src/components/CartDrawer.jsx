import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    discount,
    tax,
    grandTotal,
    setCurrentStep,
    promoCode,
    applyPromoCode
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoMessage, setPromoMessage] = useState(null);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!inputCode) return;
    const result = applyPromoCode(inputCode);
    setPromoMessage(result);
  };

  return (
    <div className="max-w-4xl mx-auto w-full p-4 sm:p-6 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 shadow-2xl flex flex-col gap-6 my-4 animate-fade-in">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🛒</span>
          <div>
            <h2 className="text-xl font-black text-slate-100 font-sans">
              Drive-Thru Order Review
            </h2>
            <p className="text-xs font-mono text-slate-400">
              {cart.length} unique customized {cart.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-xs font-mono text-red-400 hover:text-red-300 hover:underline px-3 py-1.5 rounded-lg bg-red-600/10 border border-red-500/20"
            >
              Clear Cart
            </button>
          )}

          <button
            onClick={() => setCurrentStep('menu')}
            className="text-xs font-mono text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700"
          >
            + Add More Food
          </button>
        </div>
      </div>

      {/* Cart Empty View */}
      {cart.length === 0 ? (
        <div className="py-16 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-3xl mb-3">
            🍟
          </div>
          <h3 className="text-lg font-bold text-slate-200 mb-1">Your cart is currently empty!</h3>
          <p className="text-xs text-slate-400 max-w-sm mb-6 font-mono">
            Browse our flame-grilled burgers, crispy sides, and hand-spun shakes to start your drive-thru order.
          </p>
          <button
            onClick={() => setCurrentStep('menu')}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs shadow-lg shadow-red-600/30"
          >
            BROWSE MENU NOW
          </button>
        </div>
      ) : (
        /* Cart Items List & Summary */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Items List (8 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {cart.map((ci) => (
              <div 
                key={ci.cartItemId}
                className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex gap-3 items-start relative group"
              >
                {/* Item Thumbnail */}
                <img
                  src={ci.item.image}
                  alt={ci.item.name}
                  className="w-16 h-16 rounded-lg object-cover bg-slate-900 flex-shrink-0"
                />

                {/* Item Details & Modifiers */}
                <div className="flex-1 min-w-0 pr-8">
                  <h4 className="font-extrabold text-slate-100 text-sm leading-snug">
                    {ci.item.name}
                  </h4>
                  
                  <div className="flex flex-wrap gap-1 my-1">
                    {ci.selectedSize && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                        Size: {ci.selectedSize.name}
                      </span>
                    )}
                    {ci.selectedSpice && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-800/60">
                        {ci.selectedSpice.name}
                      </span>
                    )}
                  </div>

                  {ci.selectedToppings?.length > 0 && (
                    <div className="text-[11px] font-mono text-slate-400">
                      Extras: {ci.selectedToppings.map(t => t.name).join(', ')}
                    </div>
                  )}

                  {ci.notes && (
                    <div className="text-[11px] font-mono text-slate-400 italic mt-0.5">
                      Note: "{ci.notes}"
                    </div>
                  )}

                  <div className="text-xs font-mono font-bold text-amber-400 mt-1">
                    ${ci.unitPrice.toFixed(2)} each
                  </div>
                </div>

                {/* Remove Item Button */}
                <button
                  onClick={() => removeFromCart(ci.cartItemId)}
                  className="absolute top-3 right-3 text-slate-500 hover:text-red-400 text-xs font-mono p-1"
                  title="Remove item"
                >
                  ✕
                </button>

                {/* Quantity Selector & Item Total */}
                <div className="flex flex-col items-end justify-between self-stretch">
                  <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg p-0.5">
                    <button
                      onClick={() => updateQuantity(ci.cartItemId, ci.quantity - 1)}
                      className="w-6 h-6 rounded text-slate-300 hover:bg-slate-800 font-bold flex items-center justify-center text-xs"
                    >
                      -
                    </button>
                    <span className="font-mono text-xs font-bold text-white px-1.5">{ci.quantity}</span>
                    <button
                      onClick={() => updateQuantity(ci.cartItemId, ci.quantity + 1)}
                      className="w-6 h-6 rounded text-slate-300 hover:bg-slate-800 font-bold flex items-center justify-center text-xs"
                    >
                      +
                    </button>
                  </div>

                  <span className="font-mono font-black text-sm text-slate-100">
                    ${ci.itemTotalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Calculations & Promo (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Promo Code Box */}
            <form onSubmit={handleApplyPromo} className="p-4 bg-slate-950/90 border border-slate-800 rounded-xl flex flex-col gap-2">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                Promo Code:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="Try: SIZZLE10"
                  className="flex-1 px-3 py-2 bg-slate-900 text-xs font-mono text-white rounded-lg border border-slate-700 uppercase focus:border-red-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold rounded-lg border border-slate-700"
                >
                  APPLY
                </button>
              </div>
              {promoMessage && (
                <div className={`text-[11px] font-mono mt-1 ${promoMessage.success ? 'text-emerald-400' : 'text-red-400'}`}>
                  {promoMessage.message}
                </div>
              )}
            </form>

            {/* Price Calculations */}
            <div className="p-4 bg-slate-950/90 border border-slate-800 rounded-xl space-y-2.5 font-mono text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Food Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Drive-Thru Promo ({promoCode}):</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Sales Tax (8%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-emerald-400">
                <span>Drive-Thru Convenience Fee:</span>
                <span>FREE ($0.00)</span>
              </div>

              <div className="border-t border-slate-800 pt-3 flex justify-between text-sm font-extrabold text-white">
                <span>GRAND TOTAL:</span>
                <span className="text-amber-400 text-base">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={() => setCurrentStep('checkout')}
              className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-extrabold text-sm shadow-xl shadow-red-600/30 flex items-center justify-between transition-all hover:scale-[1.02]"
            >
              <span>CHOOSE PICKUP WINDOW</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
