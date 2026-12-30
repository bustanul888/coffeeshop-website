"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";

interface StoredCartEntry {
  id: string;
  quantity: number;
}

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  entries: CartEntry[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  customerName: string;
  note: string;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  setCustomerName: (name: string) => void;
  setNote: (note: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "kuta-coffee-cart";
const MENU_BY_ID = new Map(MENU_ITEMS.map((item) => [item.id, item]));

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<StoredCartEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (entry): entry is StoredCartEntry =>
              typeof entry?.id === "string" &&
              MENU_BY_ID.has(entry.id) &&
              typeof entry?.quantity === "number" &&
              entry.quantity > 0
          );
          // Hydrate persisted cart on client mount
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setStoredItems(valid);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedItems));
    } catch {
      // ignore storage errors
    }
  }, [storedItems, hydrated]);

  const entries = useMemo<CartEntry[]>(() => {
    return storedItems
      .map((entry) => {
        const item = MENU_BY_ID.get(entry.id);
        return item ? { item, quantity: entry.quantity } : null;
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [storedItems]);

  const totalItems = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.quantity, 0),
    [entries]
  );

  const totalPrice = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.item.priceIdr * entry.quantity, 0),
    [entries]
  );

  const addItem = useCallback((itemId: string) => {
    if (!MENU_BY_ID.has(itemId)) return;
    setStoredItems((prev) => {
      const existing = prev.find((entry) => entry.id === itemId);
      if (existing) {
        return prev.map((entry) =>
          entry.id === itemId ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { id: itemId, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setStoredItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((entry) => entry.id !== itemId);
      }
      return prev.map((entry) =>
        entry.id === itemId ? { ...entry, quantity } : entry
      );
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setStoredItems((prev) => prev.filter((entry) => entry.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setStoredItems([]);
    setNote("");
  }, []);

  const getItemQuantity = useCallback(
    (itemId: string) => storedItems.find((entry) => entry.id === itemId)?.quantity ?? 0,
    [storedItems]
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  return (
    <CartContext.Provider
      value={{
        entries,
        totalItems,
        totalPrice,
        isOpen,
        customerName,
        note,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemQuantity,
        setCustomerName,
        setNote,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
