'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '@/types';

const STORAGE_KEY = 'buynow_cart_v1';

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
  hydrated: boolean;
  toast: string | null;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore corrupt localStorage data
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = (product: Product, quantity = 1) => {
    if (product.status !== 'IN_STOCK') {
      setToast(`Sản phẩm "${product.name}" hiện đã hết hàng.`);
      return;
    }
    const safeQty = Math.max(1, Math.min(99, quantity));
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.product.id === product.id);
      if (idx === -1) return [...prev, { product, quantity: safeQty }];
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        product,
        quantity: Math.min(99, next[idx].quantity + safeQty),
      };
      return next;
    });
    setToast(`Đã thêm "${product.name}" vào giỏ hàng.`);
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((it) =>
        it.product.id === productId ? { ...it, quantity: Math.min(99, quantity) } : it
      )
    );
  };

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((it) => it.product.id !== productId));
    setToast('Đã xóa sản phẩm khỏi giỏ hàng.');
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const totalQuantity = items.reduce((sum, it) => sum + it.quantity, 0);
    const totalAmount = items.reduce((sum, it) => sum + it.product.price * it.quantity, 0);
    return {
      items,
      totalQuantity,
      totalAmount,
      hydrated,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast: () => setToast(null),
    };
  }, [items, hydrated, toast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
