import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "./products";

export type CartItem = {
  slug: string;
  variant: string;
  quantity: number;
};

type CartCtx = {
  items: CartItem[];
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (slug: string, variant: string, qty?: number) => void;
  remove: (slug: string, variant: string) => void;
  updateQty: (slug: string, variant: string, qty: number) => void;
  clear: () => void;
  subtotal: number;
  count: number;
  detailed: Array<CartItem & { product: Product }>;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("bf_cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("bf_cart", JSON.stringify(items));
  }, [items, hydrated]);

  const add: CartCtx["add"] = (slug, variant, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.slug === slug && i.variant === variant);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { slug, variant, quantity: qty }];
    });
    setOpen(true);
  };

  const remove: CartCtx["remove"] = (slug, variant) =>
    setItems((p) => p.filter((i) => !(i.slug === slug && i.variant === variant)));

  const updateQty: CartCtx["updateQty"] = (slug, variant, qty) =>
    setItems((p) =>
      p
        .map((i) => (i.slug === slug && i.variant === variant ? { ...i, quantity: qty } : i))
        .filter((i) => i.quantity > 0),
    );

  const clear = () => setItems([]);

  const detailed = useMemo(
    () =>
      items
        .map((i) => {
          const product = products.find((p) => p.slug === i.slug);
          return product ? { ...i, product } : null;
        })
        .filter(Boolean) as Array<CartItem & { product: Product }>,
    [items],
  );

  const subtotal = detailed.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <Ctx.Provider value={{ items, open, setOpen, add, remove, updateQty, clear, subtotal, count, detailed }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};
