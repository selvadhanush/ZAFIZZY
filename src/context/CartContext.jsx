import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  addCartItem,
  getCartCount,
  removeCartItem,
  updateCartQty,
} from '../utils/cartHelpers';

const CART_STORAGE_KEY = 'zafizzy_cart_v1';

const CartContext = createContext(null);

function loadStoredCart() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.key === 'string' &&
        typeof item.productId === 'string' &&
        typeof item.name === 'string' &&
        typeof item.variantId === 'string' &&
        typeof item.variantLabel === 'string' &&
        typeof item.basePriceInr === 'number' &&
        Number.isFinite(item.basePriceInr) &&
        typeof item.qty === 'number' &&
        item.qty >= 1
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadStoredCart);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('order'); // 'order' | 'inquiry'
  const [inquiryTopic, setInquiryTopic] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage restrictions.
    }
  }, [items]);

  const addItem = useCallback((product, variant, qty = 1) => {
    setItems((prev) => addCartItem(prev, product, variant, qty));
  }, []);

  const orderItemNow = useCallback((product, variant, qty = 1) => {
    setItems((prev) => addCartItem(prev, product, variant, qty));
    setDrawerMode('order');
    setDrawerOpen(true);
  }, []);

  const updateQty = useCallback((key, qty) => {
    setItems((prev) => updateCartQty(prev, key, qty));
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => removeCartItem(prev, key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => {
    setDrawerMode('order');
    setDrawerOpen(true);
  }, []);

  const openInquiry = useCallback((topic = '') => {
    setInquiryTopic(typeof topic === 'string' ? topic : '');
    setDrawerMode((prevMode) => (items.length > 0 && !topic ? 'order' : 'inquiry'));
    setDrawerOpen(true);
  }, [items.length]);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const itemCount = useMemo(() => getCartCount(items), [items]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      drawerOpen,
      drawerMode,
      inquiryTopic,
      setDrawerMode,
      addItem,
      orderItemNow,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      openInquiry,
      closeDrawer,
    }),
    [
      items,
      itemCount,
      drawerOpen,
      drawerMode,
      inquiryTopic,
      addItem,
      orderItemNow,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      openInquiry,
      closeDrawer,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
