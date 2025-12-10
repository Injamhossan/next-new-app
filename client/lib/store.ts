import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  token: string;
}

interface CartItem {
  product: string;
  name: string;
  price: number;
  image: string;
  qty: number;
  stock: number;
}

interface AppState {
  user: User | null;
  cart: CartItem[];
  login: (user: User) => void;
  logout: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  updateCart: (items: CartItem[]) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      cart: [],
      login: (user) => set({ user }),
      logout: () => set({ user: null, cart: [] }),
      addToCart: (item) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((i) => i.product === item.product);

        if (existingItem) {
          set({
            cart: currentCart.map((i) =>
              i.product === item.product ? { ...i, qty: i.qty + item.qty } : i
            ),
          });
        } else {
          set({ cart: [...currentCart, item] });
        }
      },
      removeFromCart: (id) =>
        set({ cart: get().cart.filter((i) => i.product !== id) }),
      clearCart: () => set({ cart: [] }),
      updateCart: (items) => set({ cart: items }),
    }),
    {
      name: 'nextfutura-storage',
    }
  )
);
