import { create } from 'zustand';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isSpicy?: boolean;
}

interface StoreState {
  cart: { item: MenuItem; quantity: number }[];
  favorites: string[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleFavorite: (id: string) => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  favorites: [],
  
  addToCart: (item) => {
    const cart = get().cart;
    const existingItem = cart.find((cartItem) => cartItem.item.id === item.id);
    
    if (existingItem) {
      set({
        cart: cart.map((cartItem) =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        ),
      });
    } else {
      set({ cart: [...cart, { item, quantity: 1 }] });
    }
  },
  
  removeFromCart: (id) => {
    set({ cart: get().cart.filter((cartItem) => cartItem.item.id !== id) });
  },
  
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(id);
      return;
    }
    set({
      cart: get().cart.map((cartItem) =>
        cartItem.item.id === id ? { ...cartItem, quantity } : cartItem
      ),
    });
  },
  
  toggleFavorite: (id) => {
    const favorites = get().favorites;
    if (favorites.includes(id)) {
      set({ favorites: favorites.filter((favId) => favId !== id) });
    } else {
      set({ favorites: [...favorites, id] });
    }
  },
  
  getCartTotal: () => {
    return get().cart.reduce(
      (total, cartItem) => total + cartItem.item.price * cartItem.quantity,
      0
    );
  },
  
  getCartCount: () => {
    return get().cart.reduce((count, cartItem) => count + cartItem.quantity, 0);
  },
}));
