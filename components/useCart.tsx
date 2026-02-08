import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (product: Omit<CartItem, 'quantity'>) => Promise<void>;
  updateQty: (id: string, newQty: number) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
  totalItems: number;
}

const API_URL = 'http://192.168.1.12:8000/cart';
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setItems(data);
    } catch (e) {
      console.error("Fetch error:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateQty = async (id: string, newQty: number) => {
    if (newQty < 1) return deleteItem(id);
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty }),
      });
      if (res.ok) await refresh();
    } catch (e) {
      Alert.alert("Error", "Update failed");
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setItems(prev => prev.filter(item => item.id !== id));
      }
    } catch (e) {
      Alert.alert("Error", "Delete failed");
    }
  };

  const addToCart = async (product: Omit<CartItem, 'quantity'>) => {
    const existing = items.find(item => item.name === product.name);
    
    if (existing) {
      await updateQty(existing.id, existing.quantity + 1);
      return;
    }

    // Strip ID to let json-server generate a unique one for the cart
    const { id, ...dataWithoutId } = product;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...dataWithoutId, quantity: 1 }),
      });
      if (res.ok) await refresh();
    } catch (e) {
      console.error("POST error", e);
    }
  };

  useEffect(() => { refresh(); }, [refresh]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, updateQty, deleteItem, refresh, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};