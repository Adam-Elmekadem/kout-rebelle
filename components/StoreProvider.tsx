"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productBySlug } from "@/lib/products";

export type BagLine = { slug: string; size: string; qty: number };

type Store = {
  bag: BagLine[];
  wishlist: string[];
  bagOpen: boolean;
  count: number;
  subtotal: number;
  toast: string | null;
  add: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  openBag: () => void;
  closeBag: () => void;
};

const StoreContext = createContext<Store | null>(null);
const BAG_KEY = "rebelle-bag-v2";
const WISH_KEY = "rebelle-wish-v2";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setBag(JSON.parse(localStorage.getItem(BAG_KEY) ?? "[]"));
      setWishlist(JSON.parse(localStorage.getItem(WISH_KEY) ?? "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  }, [bag, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((slug: string, size: string) => {
    setBag((current) => {
      const existing = current.find((l) => l.slug === slug && l.size === size);
      if (existing) return current.map((l) => (l === existing ? { ...l, qty: l.qty + 1 } : l));
      return [...current, { slug, size, qty: 1 }];
    });
    const name = productBySlug(slug)?.name ?? "Piece";
    setToast(`${name}, size ${size}, added to your bag`);
    setBagOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setBag((current) =>
      qty <= 0
        ? current.filter((l) => !(l.slug === slug && l.size === size))
        : current.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setBag((current) => current.filter((l) => !(l.slug === slug && l.size === size)));
  }, []);

  const toggleWish = useCallback((slug: string) => {
    setWishlist((current) => {
      const has = current.includes(slug);
      setToast(has ? "Removed from your wishlist" : "Saved to your wishlist");
      return has ? current.filter((s) => s !== slug) : [...current, slug];
    });
  }, []);

  const value = useMemo<Store>(() => {
    const count = bag.reduce((n, l) => n + l.qty, 0);
    const subtotal = bag.reduce((n, l) => n + (productBySlug(l.slug)?.price ?? 0) * l.qty, 0);
    return {
      bag,
      wishlist,
      bagOpen,
      count,
      subtotal,
      toast,
      add,
      setQty,
      remove,
      clear: () => setBag([]),
      toggleWish,
      openBag: () => setBagOpen(true),
      closeBag: () => setBagOpen(false),
    };
  }, [bag, wishlist, bagOpen, toast, add, setQty, remove, toggleWish]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
