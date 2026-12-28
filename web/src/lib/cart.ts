"use client";
import { useSyncExternalStore } from "react";
import { CONFIG, PRODUCTS, findProduct, type Product } from "./data";

export type CartState = Record<string, number>;
export interface CartLine {
  product: Product;
  quantity: number;
  subtotal: number;
}

const EMPTY: CartState = {};
let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function clean(raw: unknown): CartState {
  const out: CartState = {};
  if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      const p = findProduct(k);
      const q = Math.floor(Number(v));
      if (p && q > 0) out[p.id] = Math.min(99, (out[p.id] ?? 0) + q);
    }
  }
  return out;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    state = clean(JSON.parse(localStorage.getItem(CONFIG.cartKey) || "{}"));
  } catch {
    state = {};
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== CONFIG.cartKey) return;
    try {
      state = clean(JSON.parse(e.newValue || "{}"));
    } catch {
      state = {};
    }
    listeners.forEach((l) => l());
  });
}

function commit(next: CartState) {
  state = next;
  try {
    localStorage.setItem(CONFIG.cartKey, JSON.stringify(state));
  } catch {
    /* private mode: keep it in memory */
  }
  listeners.forEach((l) => l());
}

export const cart = {
  get(): CartState {
    load();
    return state;
  },
  subscribe(l: () => void) {
    load();
    listeners.add(l);
    return () => listeners.delete(l);
  },
  set(id: string, qty: number) {
    const next = { ...cart.get() };
    const q = Math.max(0, Math.min(99, Math.floor(qty)));
    if (q === 0) delete next[id];
    else next[id] = q;
    commit(next);
  },
  add(id: string, qty = 1) {
    cart.set(id, (cart.get()[id] ?? 0) + qty);
  },
  clear() {
    commit({});
  },
};

export function linesOf(s: CartState): CartLine[] {
  return PRODUCTS.filter((p) => s[p.id]).map((p) => ({
    product: p,
    quantity: s[p.id],
    subtotal: p.price * s[p.id],
  }));
}
export const countOf = (s: CartState) => Object.values(s).reduce((a, b) => a + b, 0);
export const totalOf = (s: CartState) => linesOf(s).reduce((a, l) => a + l.subtotal, 0);

export function useCart(): CartState {
  return useSyncExternalStore(cart.subscribe, cart.get, () => EMPTY);
}
