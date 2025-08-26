// store/cart.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CartItem, Product } from "@/lib/api";

type CartState = {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (productId: number) => void;
  setQty: (productId: number, qty: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (p, qty = 1) =>
        set((s) => {
          const i = s.items.findIndex((it) => it.product.id === p.id);
          if (i >= 0) {
            const items = [...s.items];
            items[i] = { ...items[i], qty: items[i].qty + qty };
            return { items };
          }
          return { items: [...s.items, { product: p, qty }] };
        }),
      remove: (productId) =>
        set((s) => ({ items: s.items.filter((it) => it.product.id !== productId) })),
      setQty: (productId, qty) =>
        set((s) => ({
          items: s.items.map((it) =>
            it.product.id === productId ? { ...it, qty: Math.max(1, qty) } : it
          ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ items: s.items }), // faqat itemlarni saqlaymiz
    }
  )
);
