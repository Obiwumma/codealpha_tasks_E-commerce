import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WishlistItem {
  id: number;
  title: string;
  price: string;
  imageUrl: string;
  stockQuantity: number;
}

interface WishlistState {
  items: WishlistItem[];
  toggle: (item: WishlistItem) => boolean; // returns true when added
  remove: (id: number) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (item) => {
        const exists = get().items.some((i) => i.id === item.id);
        set({
          items: exists ? get().items.filter((i) => i.id !== item.id) : [item, ...get().items],
        });
        return !exists;
      },
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
    }),
    { name: 'lockerroom-wishlist' },
  ),
);
