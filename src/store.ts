import { create } from "zustand";
import { persist } from "zustand/middleware";
import { adjust, type Cart } from "./catalog";
interface Store {
  cart: Cart;
  saved: string[];
  change: (id: string, n: number) => void;
  toggle: (id: string) => void;
  clear: () => void;
}
export const useShop = create<Store>()(
  persist(
    (set) => ({
      cart: {},
      saved: [],
      change: (id, n) => set((s) => ({ cart: adjust(s.cart, id, n) })),
      toggle: (id) =>
        set((s) => ({
          saved: s.saved.includes(id)
            ? s.saved.filter((x) => x !== id)
            : [...s.saved, id],
        })),
      clear: () => set({ cart: {} }),
    }),
    { name: "aurora-shop-v1" },
  ),
);
