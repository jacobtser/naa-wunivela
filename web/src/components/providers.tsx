"use client";

import Lenis from "lenis";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Info } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/data";
import { CartDrawer } from "./cart-drawer";
import { QuickView } from "./quick-view";

type Toast = { id: number; text: string; tone: "ok" | "info" };

interface UI {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  quick: Product | null;
  openQuick: (p: Product) => void;
  closeQuick: () => void;
  toast: (text: string, tone?: Toast["tone"]) => void;
  /** Animate a product image flying into the bag button. */
  fly: (from: HTMLElement | null, src: string) => void;
  lenis: () => Lenis | null;
}

const Ctx = createContext<UI | null>(null);
export const useUI = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useUI outside provider");
  return v;
};

export function Providers({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling, off for people who ask for less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.1,
      anchors: { offset: -88 },
      autoRaf: true,
      // let the chat assistant and Tawk scroll on their own
      prevent: (node) => !!node.closest?.("#ai-assistant-widget, iframe"),
    });
    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Stop the page scrolling under an open drawer or dialog.
  useEffect(() => {
    const locked = cartOpen || !!quick;
    const l = lenisRef.current;
    if (locked) {
      l?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      l?.start();
      document.documentElement.style.overflow = "";
    }
  }, [cartOpen, quick]);

  const toast = useCallback((text: string, tone: Toast["tone"] = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const fly = useCallback((from: HTMLElement | null, src: string) => {
    const target = document.getElementById("bag-button");
    if (!from || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = from.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    const size = Math.min(a.width, a.height, 180);
    Object.assign(img.style, {
      position: "fixed",
      left: `${a.left + a.width / 2 - size / 2}px`,
      top: `${a.top + a.height / 2 - size / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      objectFit: "cover",
      borderRadius: "999px",
      zIndex: "200",
      pointerEvents: "none",
      boxShadow: "0 20px 50px -10px rgba(36,22,13,.45)",
    } as CSSStyleDeclaration);
    document.body.appendChild(img);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = img.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 120}px) scale(.55)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4 },
      ],
      { duration: 850, easing: "cubic-bezier(.5,0,.2,1)" },
    );
    anim.onfinish = () => {
      img.remove();
      target.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.25) rotate(-8deg)" }, { transform: "scale(1)" }],
        { duration: 450, easing: "cubic-bezier(.34,1.56,.64,1)" },
      );
    };
  }, []);

  const value = useMemo<UI>(
    () => ({
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      quick,
      openQuick: setQuick,
      closeQuick: () => setQuick(null),
      toast,
      fly,
      lenis: () => lenisRef.current,
    }),
    [cartOpen, quick, toast, fly],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
      <QuickView />
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="pointer-events-auto flex items-center gap-3 rounded-full bg-cocoa px-5 py-3 text-sm font-semibold text-cream shadow-2xl"
            >
              {t.tone === "ok" ? <CheckCircle2 className="size-5 text-honey" /> : <Info className="size-5 text-honey" />}
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}
