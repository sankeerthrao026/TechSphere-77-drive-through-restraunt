import React from 'react';
import { CATEGORIES } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function MenuCategoryNav() {
  const { selectedCategory, setSelectedCategory } = useCart();

  return (
    <div className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-3 px-4 sticky top-28 z-20">
      <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map(cat => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-600/30 scale-105'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
