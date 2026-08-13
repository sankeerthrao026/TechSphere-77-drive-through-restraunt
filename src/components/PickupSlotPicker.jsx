import React from 'react';
import { PICKUP_SLOTS } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function PickupSlotPicker() {
  const { selectedPickupSlot, setSelectedPickupSlot } = useCart();

  return (
    <div className="w-full bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
        <span>🚗</span>
        <span>Select Drive-Thru Pickup Lane & Time Window:</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PICKUP_SLOTS.map(slot => {
          const isSelected = selectedPickupSlot === slot.id;
          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => setSelectedPickupSlot(slot.id)}
              className={`p-3.5 rounded-xl border font-mono text-left transition-all ${
                isSelected
                  ? 'bg-red-600/20 border-red-500 text-white shadow-md ring-1 ring-red-500'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <div className="text-xs font-bold flex items-center justify-between text-slate-100 mb-1">
                <span>{slot.window}</span>
                <span className="text-emerald-400 text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {slot.estimate}
                </span>
              </div>
              <div className="text-[11px] text-slate-400">{slot.label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
