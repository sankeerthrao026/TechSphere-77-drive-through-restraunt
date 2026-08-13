import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const STORAGE_KEY = 'sizzledrive_cart_v1';
const THEME_KEY = 'sizzledrive_theme_v1';

export function CartProvider({ children }) {
  // Load saved cart state from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load theme preference from localStorage (default dark mode for sleek kiosk look)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currentStep, setCurrentStep] = useState('menu'); // 'menu' | 'cart' | 'checkout' | 'success'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPickupSlot, setSelectedPickupSlot] = useState('asap');
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [completedOrder, setCompletedOrder] = useState(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  // Sync theme to localStorage & HTML root attribute
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.error("Failed to set theme", e);
    }
  }, [theme]);

  // Toggle dark/light mode
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  /**
   * Add Item to Cart with Customizations
   */
  const addToCart = (customizedItem) => {
    const {
      item,
      quantity = 1,
      selectedSize,
      selectedToppings = [],
      selectedSpice,
      notes = ''
    } = customizedItem;

    // Calculate dynamic base price including modifiers
    let basePrice = item.price;
    if (selectedSize && selectedSize.price) {
      basePrice += selectedSize.price;
    }
    selectedToppings.forEach(t => {
      basePrice += t.price;
    });

    const itemTotalPrice = basePrice * quantity;

    // Generate unique cart item key
    const cartItemId = `${item.id}-${selectedSize?.id || 'reg'}-${selectedSpice?.id || 'none'}-${selectedToppings.map(t=>t.id).sort().join('-')}-${notes}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(ci => ci.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        const existing = updated[existingIndex];
        const newQty = existing.quantity + quantity;
        updated[existingIndex] = {
          ...existing,
          quantity: newQty,
          itemTotalPrice: existing.unitPrice * newQty
        };
        return updated;
      }

      return [
        ...prevCart,
        {
          cartItemId,
          item,
          quantity,
          unitPrice: basePrice,
          selectedSize,
          selectedToppings,
          selectedSpice,
          notes,
          itemTotalPrice
        }
      ];
    });
  };

  /**
   * Update Quantity of specific Cart Item
   */
  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(ci => {
      if (ci.cartItemId === cartItemId) {
        return {
          ...ci,
          quantity: newQty,
          itemTotalPrice: ci.unitPrice * newQty
        };
      }
      return ci;
    }));
  };

  /**
   * Remove item from cart
   */
  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(ci => ci.cartItemId !== cartItemId));
  };

  /**
   * Clear Cart
   */
  const clearCart = () => {
    setCart([]);
    setPromoCode('');
    setDiscountAmount(0);
  };

  /**
   * Apply Promo Discount Code
   */
  const applyPromoCode = (code) => {
    const formatted = code.trim().toUpperCase();
    if (formatted === 'SIZZLE10') {
      setPromoCode('SIZZLE10');
      setDiscountAmount(0.10); // 10% off
      return { success: true, message: '10% Drive-Thru Discount Applied!' };
    } else if (formatted === 'DRIVETHROUGH') {
      setPromoCode('DRIVETHROUGH');
      setDiscountAmount(0.15); // 15% off
      return { success: true, message: '15% VIP Drive-Thru Discount Applied!' };
    }
    return { success: false, message: 'Invalid Promo Code. Try SIZZLE10' };
  };

  // Cart Calculations
  const subtotal = cart.reduce((acc, ci) => acc + ci.itemTotalPrice, 0);
  const discount = subtotal * discountAmount;
  const tax = (subtotal - discount) * 0.08; // 8% sales tax
  const driveThruFee = 0.00; // Free Drive-Thru ordering
  const grandTotal = Math.max(0, subtotal - discount + tax);
  const totalItemCount = cart.reduce((acc, ci) => acc + ci.quantity, 0);

  /**
   * Finalize Checkout Order
   */
  const finalizeOrder = (orderData) => {
    const ticketNumber = Math.floor(1000 + Math.random() * 9000);
    const completed = {
      ticketNumber,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      cartItems: [...cart],
      pickupSlot: selectedPickupSlot,
      subtotal,
      discount,
      tax,
      grandTotal,
      customer: orderData
    };
    setCompletedOrder(completed);
    clearCart();
    setCurrentStep('success');
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      subtotal,
      discount,
      tax,
      driveThruFee,
      grandTotal,
      totalItemCount,
      theme,
      toggleTheme,
      currentStep,
      setCurrentStep,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      selectedPickupSlot,
      setSelectedPickupSlot,
      promoCode,
      applyPromoCode,
      finalizeOrder,
      completedOrder
    }}>
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
