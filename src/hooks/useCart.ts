import { useEffect, useMemo, useState } from "react";

export interface CartItem {
  id: string;
  qty: number;
}

const KEY = "shibei.cart.v1";

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartItem =>
        x && typeof x.id === "string" && typeof x.qty === "number" && x.qty > 0
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* 忽略持久化失败 */
    }
  }, [items]);

  const add = (id: string, qty = 1) =>
    setItems((prev) => {
      const hit = prev.find((i) => i.id === id);
      if (hit) {
        return prev.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
      }
      return [...prev, { id, qty }];
    });

  const setQty = (id: string, qty: number) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 99) } : i))
    );

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);

  return { items, add, setQty, remove, clear, count };
}
