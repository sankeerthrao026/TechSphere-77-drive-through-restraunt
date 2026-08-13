import React, { useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import ProgressStepper from './components/ProgressStepper';
import MenuCategoryNav from './components/MenuCategoryNav';
import MenuItemCard from './components/MenuItemCard';
import CustomizationModal from './components/CustomizationModal';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import { MENU_ITEMS, CATEGORIES } from './data/menuData';

function MainContent() {
  const { currentStep, selectedCategory, searchQuery, setSearchQuery } = useCart();
  const [activeCustomizationItem, setActiveCustomizationItem] = useState(null);

  // Filter items by category and search query
  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Visual Step Progress Stepper */}
      <ProgressStepper />

      {/* STEP 1: MENU & CUSTOMIZE VIEW */}
      {currentStep === 'menu' && (
        <>
          {/* Sticky Category Tabs */}
          <MenuCategoryNav />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
            
            {/* Kiosk Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-950 via-slate-900 to-amber-950 border border-red-500/20 p-6 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-xl space-y-3 z-10">
                <span className="bg-red-600 text-white font-mono text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-md inline-block">
                  ⚡ 24/7 Fast-Lane Drive-Through Kiosk
                </span>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-sans leading-tight">
                  Hot, Fresh &amp; Sizzling <br className="hidden sm:inline" />
                  <span className="text-amber-400">Order Direct to Your Window.</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  Select your favorites below, customize toppings &amp; sizes, choose your drive-thru pickup window, and roll up for instant handoff!
                </p>
              </div>

              {/* Banner Image */}
              <div className="w-full md:w-64 h-40 rounded-2xl overflow-hidden shadow-2xl border border-amber-500/30 flex-shrink-0 relative group">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                  alt="Sizzle Smash Burger"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3 text-[11px] font-mono text-amber-300 font-bold">
                  Double Smash Burger $8.99
                </div>
              </div>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food items..."
                className="w-full px-4 py-3 bg-slate-900 text-slate-100 text-xs font-mono rounded-xl border border-slate-800 focus:border-red-500 focus:outline-none"
              />
            </div>

            {/* Food Grid Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-xl font-bold font-sans text-slate-100 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block"></span>
                  {CATEGORIES.find(c => c.id === selectedCategory)?.name || 'Menu Items'}
                </h2>
                <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                  {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {filteredItems.length === 0 ? (
                <div className="py-16 text-center bg-slate-900/50 border border-dashed border-slate-800 rounded-2xl">
                  <span className="text-3xl block mb-2">🔍</span>
                  <h3 className="text-base font-bold text-slate-200">No items match your search</h3>
                  <p className="text-xs font-mono text-slate-400 mt-1 mb-4">Try searching for burgers, fries, or shakes</p>
                  <button
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 bg-red-600 text-white font-mono text-xs font-bold rounded-xl"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredItems.map(item => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      onSelect={(i) => setActiveCustomizationItem(i)}
                    />
                  ))}
                </div>
              )}
            </section>
          </main>

          {/* Item Customization Modal */}
          {activeCustomizationItem && (
            <CustomizationModal
              item={activeCustomizationItem}
              onClose={() => setActiveCustomizationItem(null)}
            />
          )}
        </>
      )}

      {/* STEP 2: CART REVIEW VIEW */}
      {currentStep === 'cart' && <CartDrawer />}

      {/* STEP 3: CHECKOUT & PICKUP WINDOW VIEW */}
      {currentStep === 'checkout' && <Checkout />}

      {/* STEP 4: ORDER CONFIRMATION & TICKET VIEW */}
      {currentStep === 'success' && <OrderConfirmation />}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs font-mono text-slate-500 mt-auto">
        SizzleDrive Express Drive-Through Ordering Kiosk · Solo Project Implementation
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainContent />
    </CartProvider>
  );
}
