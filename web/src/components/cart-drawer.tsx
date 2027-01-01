"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { cart, linesOf, totalOf, useCart } from "@/lib/cart";
import { money } from "@/lib/data";
import { useUI } from "./providers";
import { Qty } from "./qty";
import { Img } from "./ui/img";
import { RollingPrice } from "./ui/motion";

export function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const state = useCart();
  const lines = linesOf(state);
  const total = totalOf(state);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="shade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[100] bg-cocoa/40 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            data-lenis-prevent
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="fixed inset-y-2 right-2 z-[101] flex w-[min(440px,calc(100vw-16px))] flex-col overflow-hidden rounded-[28px] border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h3 className="font-display text-2xl font-extrabold">
                Your bag <span className="ml-1 align-middle text-sm font-sans font-bold text-muted">({lines.reduce((a, l) => a + l.quantity, 0)})</span>
              </h3>
              <button onClick={closeCart} aria-label="Close bag" className="grid size-10 place-items-center rounded-full hover:bg-gold/15">
                <X className="size-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <motion.div initial={{ scale: 0.6, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} className="grid size-20 place-items-center rounded-full bg-gold/15">
                    <ShoppingBag className="size-8 text-gold-deep" />
                  </motion.div>
                  <p className="font-display text-2xl font-bold">Your bag is empty</p>
                  <p className="max-w-[16rem] text-sm text-muted">Pick a jar of pure or whipped shea and it will wait for you here.</p>
                  <Link href="/products/" onClick={closeCart} className="btn-dark mt-2 !py-3">
                    Browse our products
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.product.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        className="flex gap-3 border-b border-line py-4 last:border-0 sm:gap-4"
                      >
                        <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-white sm:size-20">
                          <Img src={l.product.image} alt="" className={"size-full " + (l.product.family === "whipped" ? "object-contain p-1" : "object-cover")} />
                        </div>
                        <div className="flex flex-1 flex-col gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bold leading-tight">{l.product.name}</p>
                              <p className="text-xs text-muted">
                                {l.product.size} · {money(l.product.price)}
                              </p>
                            </div>
                            <button onClick={() => cart.set(l.product.id, 0)} aria-label={`Remove ${l.product.name} ${l.product.size}`} className="grid size-8 place-items-center rounded-full text-muted hover:bg-ember/10 hover:text-ember">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <Qty value={l.quantity} onChange={(n) => cart.set(l.product.id, n)} label={`${l.product.name} ${l.product.size}`} />
                            <span className="font-bold tabular-nums">{money(l.subtotal)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line bg-bg-2 px-6 pb-6 pt-5">
                <div className="mb-1 flex items-end justify-between">
                  <span className="text-sm font-semibold text-muted">Total</span>
                  <span className="font-display text-3xl font-extrabold tabular-nums">
                    GHc <RollingPrice value={total} />
                  </span>
                </div>
                <p className="mb-4 text-xs text-muted">You&apos;ll confirm delivery and payment with our team on WhatsApp.</p>
                <Link href="/order/" onClick={closeCart} className="btn-gold w-full">
                  Continue to order <ArrowRight className="size-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
