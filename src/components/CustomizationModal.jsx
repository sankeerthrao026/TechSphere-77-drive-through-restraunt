import React, { useState } from 'react';
import { MODIFIERS } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function CustomizationModal({ item, onClose }) {
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(MODIFIERS.sizes[0]);
  const [selectedSpice, setSelectedSpice] = useState(MODIFIERS.spiceLevels[0]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [notes, setNotes] = useState('');

  if (!item) return null;

  // Compute live price per item including size and toppings
  const calculateUnitPrice = () => {
    let price = item.price;
    if (selectedSize && selectedSize.price) price += selectedSize.price;
    selectedToppings.forEach(t => { price += t.price; });
    return price;
  };

  const unitPrice = calculateUnitPrice();
  const totalPrice = unitPrice * quantity;

  const toggleTopping = (topping) => {
    if (selectedToppings.some(t => t.id === topping.id)) {
      setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      item,
      quantity,
      selectedSize,
      selectedSpice: item.availableCustomizations?.includes('spiceLevels') ? selectedSpice : null,
      selectedToppings,
      notes
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Banner */}
        <div className="relative h-48 w-full bg-slate-950 flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          {/* Close Modal Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-950/80 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 font-mono text-sm shadow-md"
          >
            ✕
          </button>

          <div className="absolute bottom-3 left-4 right-4">
            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-red-600/30 text-red-400 border border-red-500/30">
              Customize Your Order
            </span>
            <h2 className="text-xl font-extrabold text-white mt-1 leading-tight">
              {item.name}
            </h2>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 text-slate-200">
          
          {/* 1. Size Selection */}
          {item.availableCustomizations?.includes('sizes') && (
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-2">
                1. Select Size:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {MODIFIERS.sizes.map(sizeOption => {
                  const isSelected = selectedSize.id === sizeOption.id;
                  return (
                    <button
                      key={sizeOption.id}
                      type="button"
                      onClick={() => setSelectedSize(sizeOption)}
                      className={`p-3 rounded-xl border font-mono text-xs text-left transition-all ${
                        isSelected
                          ? 'bg-red-600/20 border-red-500 text-white font-bold ring-1 ring-red-500'
                          : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-semibold">{sizeOption.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Spice Level Selection */}
          {item.availableCustomizations?.includes('spiceLevels') && (
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-2">
                2. Spice Level:
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {MODIFIERS.spiceLevels.map(spice => {
                  const isSelected = selectedSpice.id === spice.id;
                  return (
                    <button
                      key={spice.id}
                      type="button"
                      onClick={() => setSelectedSpice(spice)}
                      className={`p-2.5 rounded-xl border font-mono text-xs text-center transition-all ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold ring-1 ring-amber-500'
                          : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      {spice.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. Extra Toppings */}
          {item.availableCustomizations?.includes('toppings') && (
            <div>
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-2">
                3. Extra Toppings & Extras:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MODIFIERS.toppings.map(topping => {
                  const isChecked = selectedToppings.some(t => t.id === topping.id);
                  return (
                    <button
                      key={topping.id}
                      type="button"
                      onClick={() => toggleTopping(topping)}
                      className={`p-2.5 rounded-xl border font-mono text-xs flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-red-600/20 border-red-500 text-white font-bold'
                          : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <span>{topping.name}</span>
                      <span className="text-amber-400 font-semibold">+${topping.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. Special Kitchen Notes */}
          <div>
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
              Kitchen Instructions (Optional):
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Extra crispy fries, sauce on the side..."
              className="w-full px-3.5 py-2.5 bg-slate-800 text-slate-100 text-xs font-mono rounded-xl border border-slate-700 focus:border-red-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer Actions: Quantity Selector & Add to Cart */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          
          {/* Quantity Counter */}
          <div className="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-xl p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-slate-700 text-white font-bold flex items-center justify-center hover:bg-slate-600"
            >
              -
            </button>
            <span className="font-mono font-bold text-sm text-white px-2">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-lg bg-slate-700 text-white font-bold flex items-center justify-center hover:bg-slate-600"
            >
              +
            </button>
          </div>

          {/* Dynamic Price Add Button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 px-5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-sm shadow-lg shadow-red-600/30 flex items-center justify-between transition-all hover:scale-[1.02]"
          >
            <span>ADD TO DRIVE-THRU CART</span>
            <span className="text-amber-300 font-extrabold">${totalPrice.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
