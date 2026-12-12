import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  /** Unique line key: one product can sit in the bag in several sizes. */
  key: string;
  id: number;
  title: string;
  price: string;
  imageUrl: string;
  size: string;
  quantity: number;
  /** Stock available when the item was added; caps the quantity. */
  maxStock: number;
}

type NewCartItem = Omit<CartItem, 'key' | 'quantity'>;

interface CartState {
  items: CartItem[];
  /** Returns how many units were actually added (0 if stock is exhausted). */
  addItem: (item: NewCartItem, quantity?: number) => number;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

export const lineKey = (id: number, size: string) => `${id}-${size}`;

/** Units of one product across every size already in the bag. */
const unitsOfProduct = (items: CartItem[], id: number) =>
  items.filter((i) => i.id === id).reduce((sum, i) => sum + i.quantity, 0);

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (newItem, quantity = 1) => {
        const { items } = get();
        const key = lineKey(newItem.id, newItem.size);
        const room = Math.max(0, newItem.maxStock - unitsOfProduct(items, newItem.id));
        const toAdd = Math.min(quantity, room);
        if (toAdd <= 0) return 0;

        const existing = items.find((i) => i.key === key);
        set({
          items: existing
            ? items.map((i) =>
                i.key === key ? { ...i, quantity: i.quantity + toAdd, maxStock: newItem.maxStock } : i,
              )
            : [...items, { ...newItem, key, quantity: toAdd }],
        });
        return toAdd;
      },

      updateQuantity: (key, quantity) =>
        set((state) => {
          const line = state.items.find((i) => i.key === key);
          if (!line) return state;
          if (quantity <= 0) return { items: state.items.filter((i) => i.key !== key) };
          const others = unitsOfProduct(state.items, line.id) - line.quantity;
          const capped = Math.min(quantity, Math.max(1, line.maxStock - others));
          return {
            items: state.items.map((i) => (i.key === key ? { ...i, quantity: capped } : i)),
          };
        }),

      removeItem: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'ecommerce-cart-storage',
      version: 2,
      // Older carts had no size/key; keep the user's items rather than wiping them.
      migrate: (persisted, version) => {
        const state = persisted as { items?: Partial<CartItem>[] };
        if (version < 2 && Array.isArray(state?.items)) {
          return {
            items: state.items.map((i) => ({
              id: Number(i.id),
              title: String(i.title ?? ''),
              price: String(i.price ?? '0'),
              imageUrl: String(i.imageUrl ?? ''),
              size: 'M',
              key: lineKey(Number(i.id), 'M'),
              quantity: Number(i.quantity) || 1,
              maxStock: 99,
            })),
          } as CartState;
        }
        return persisted as CartState;
      },
    },
  ),
);

export const cartCount = (items: CartItem[]) => items.reduce((sum, i) => sum + i.quantity, 0);
export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);
