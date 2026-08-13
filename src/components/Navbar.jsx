import React from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const {
    totalItemCount,
    grandTotal,
    theme,
    toggleTheme,
    currentStep,
    setCurrentStep,
    searchQuery,
    setSearchQuery
  } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 dark:bg-slate-950/95 backdrop-blur-lg border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Drive-Thru Badge */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setCurrentStep('menu')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-amber-500 to-yellow-400 flex items-center justify-center text-xl shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-slate-100 flex items-center gap-2">
              SizzleDrive <span className="text-red-500 font-mono text-sm">EXPRESS</span>
            </span>
            <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Drive-Thru Kiosk 24/7
            </span>
          </div>
        </div>

        {/* Live Search Bar Input (Bonus Feature: Food Search) */}
        {currentStep === 'menu' && (
          <div className="hidden md:flex items-center relative max-w-sm w-full">
            <span className="absolute left-3 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, fries, drinks, shakes..."
              className="w-full pl-9 pr-8 py-2 bg-slate-800/90 text-slate-100 placeholder-slate-400 text-xs font-mono rounded-xl border border-slate-700 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Right Actions: Theme Toggle & Persistent Cart Badge */}
        <div className="flex items-center gap-3">
          
          {/* Dark / Light Mode Switcher (Bonus Feature) */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors text-sm"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Persistent Floating Cart Button */}
          <button
            onClick={() => setCurrentStep(currentStep === 'cart' ? 'menu' : 'cart')}
            className={`flex items-center gap-2.5 px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all shadow-lg ${
              totalItemCount > 0
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/25 hover:scale-105'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <div className="relative">
              <span className="text-base">🛒</span>
              {totalItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow">
                  {totalItemCount}
                </span>
              )}
            </div>
            <div className="flex flex-col items-start leading-none">
              <span>{totalItemCount > 0 ? `${totalItemCount} ITEMS` : 'CART EMPTY'}</span>
              {totalItemCount > 0 && (
                <span className="text-[11px] font-black text-slate-950">
                  ${grandTotal.toFixed(2)}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
