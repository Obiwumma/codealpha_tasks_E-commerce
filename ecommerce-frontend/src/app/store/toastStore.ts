import { create } from 'zustand';

export interface Toast {
  id: number;
  title: string;
  description?: string;
  tone?: 'success' | 'error' | 'info';
  image?: string;
}

interface ToastState {
  toasts: Toast[];
  push: (toast: Omit<Toast, 'id'>) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  push: (toast) => {
    const id = nextId++;
    set({ toasts: [...get().toasts.slice(-2), { ...toast, id }] });
    setTimeout(() => get().dismiss(id), 3800);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

/** Convenience helper usable from any client event handler. */
export const toast = (t: Omit<Toast, 'id'>) => useToastStore.getState().push(t);
