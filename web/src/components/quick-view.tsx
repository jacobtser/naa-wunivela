"use client";

import { AnimatePresence, motion } from "motion/react";
import { Leaf, MessageCircle, Plus, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cart } from "@/lib/cart";
import { PRODUCTS, money, type Product } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useUI } from "./providers";
import { Img } from "./ui/img";
import { RollingPrice } from "./ui/motion";

export function QuickView() {
  const { quick, closeQuick, toast, fly } = useUI();
  const [current, setCurrent] = useState<Product | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => setCurrent(quick), [quick]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuick();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeQuick]);

  const family = current ? PRODUCTS.filter((p) => p.family === current.family) : [];

  return (
    <AnimatePresence>
      {quick && current && (
        <motion.div
          className="fixed inset-0 z-[110] grid place-items-center p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-cocoa/50 backdrop-blur-md" onClick={closeQuick} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.name}
            data-lenis-prevent
            initial={{ y: 60, scale: 0.94, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.96, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-line bg-bg shadow-2xl md:grid-cols-2 md:overflow-hidden"
          >
            <button onClick={closeQuick} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-cocoa text-cream transition hover:rotate-90">
              <X className="size-5" />
            </button>
            <div className="relative aspect-square bg-white md:aspect-auto">
              <AnimatePresence mode="wait">
                <motion.img
                  ref={imgRef}
                  key={current.image}
                  src={asset(current.image)}
                  alt={`${current.name}, ${current.size}`}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45 }}
                  className="size-full object-cover"
                />
              </AnimatePresence>
              <span className="absolute left-5 top-5 rounded-full bg-cocoa px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-honey">{current.badge}</span>
            </div>
            <div className="flex flex-col gap-5 p-7 sm:p-9">
              <span className="eyebrow">{current.tagline}</span>
              <h3 className="display text-4xl">{current.name}</h3>
              <p className="font-display text-4xl font-extrabold text-gold-deep tabular-nums">
                <span className="mr-1 align-top font-sans text-base font-bold">GHc</span>
                <RollingPrice value={current.price} />
              </p>
              <p className="leading-relaxed text-ink-2">{current.description}</p>
              <ul className="flex flex-wrap gap-2">
                {current.features.map((f) => (
                  <li key={f} className="chip gap-1.5">
                    <Leaf className="size-3 text-leaf" />
                    {f}
                  </li>
                ))}
              </ul>
              {family.length > 1 && (
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-muted">Size</p>
                  <div className="flex flex-wrap gap-2">
                    {family.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setCurrent(p)}
                        className={
                          "relative rounded-full border px-4 py-2 text-sm font-semibold transition " +
                          (p.id === current.id ? "border-ink bg-ink text-bg" : "border-line hover:border-gold")
                        }
                      >
                        {p.size} · {money(p.price)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <button
                  className="btn-gold flex-1"
                  onClick={() => {
                    cart.add(current.id);
                    fly(imgRef.current, asset(current.image));
                    toast(`${current.name} (${current.size}) added to your bag`);
                    closeQuick();
                  }}
                >
                  <Plus className="size-4" /> Add to bag
                </button>
                <Link href={`/order/?product=${current.id}`} onClick={closeQuick} className="btn-ghost flex-1">
                  Order now
                </Link>
              </div>
              <p className="flex items-center gap-2 text-xs text-muted">
                <MessageCircle className="size-4 text-leaf" /> You&apos;ll confirm delivery and payment on WhatsApp.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
