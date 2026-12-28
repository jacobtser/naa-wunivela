"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Droplets, Eye, HandHeart, Leaf, Plus, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { cart } from "@/lib/cart";
import { BENEFITS, PRODUCTS, type Product } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useUI } from "../providers";
import { Reveal, RollingPrice, SectionHead } from "../ui/motion";

function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const glareX = useTransform(sry, [-8, 8], ["10%", "90%"]);
  const glareY = useTransform(srx, [8, -8], ["10%", "90%"]);
  const glare = useTransform([glareX, glareY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.55), transparent 45%)`);
  return (
    <motion.div
      className={"[transform-style:preserve-3d] " + (className ?? "")}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}

function ProductCard({ family }: { family: Product[] }) {
  const { openQuick, toast, fly } = useUI();
  const [p, setP] = useState(family[0]);
  const imgRef = useRef<HTMLImageElement>(null);

  return (
    <Tilt className="group relative h-full rounded-[34px]">
      <article className="card relative flex h-full flex-col overflow-hidden !rounded-[34px] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lg)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-white">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              ref={imgRef}
              key={p.image}
              src={asset(p.image)}
              alt={`${p.name}, ${p.size}`}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className={"absolute inset-0 size-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.07] " + (p.family === "whipped" ? "object-contain p-5" : "object-cover")}
            />
          </AnimatePresence>
          <span className="absolute left-5 top-5 z-10 rounded-full bg-cocoa px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-honey">{p.badge}</span>
          <button
            onClick={() => openQuick(p)}
            aria-label={`Quick view of ${p.name}`}
            className="absolute right-5 top-5 z-10 flex translate-y-0 items-center gap-2 rounded-full bg-surface/90 px-4 py-2 text-xs font-bold text-ink shadow-lg backdrop-blur transition-all duration-300 hover:bg-ink hover:text-bg lg:-translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            <Eye className="size-4" /> Quick view
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3.5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className={"font-display font-extrabold leading-tight tracking-tight " + "text-[1.55rem] sm:text-[1.75rem]"}>{p.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {p.size} · {p.tagline}
              </p>
            </div>
            <p className="shrink-0 text-right font-display text-[1.9rem] font-extrabold leading-none text-gold-deep tabular-nums">
              <span className="mr-1 align-top font-sans text-xs font-bold">GHc</span>
              <RollingPrice value={p.price} />
            </p>
          </div>

          <p className="text-[0.95rem] leading-relaxed text-ink-2">{p.description}</p>

          {family.length > 1 ? (
            <div role="group" aria-label="Choose a size" className="flex w-fit gap-1 rounded-full border border-line bg-bg p-1">
              {family.map((v) => (
                <button
                  key={v.id}
                  aria-pressed={v.id === p.id}
                  onClick={() => setP(v)}
                  className={"relative rounded-full px-4 py-2 text-sm font-bold transition-colors " + (v.id === p.id ? "text-bg" : "text-ink-2 hover:text-ink")}
                >
                  {v.id === p.id && <motion.span layoutId={`size-${family[0].family}`} className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                  <span className="relative">{v.size}</span>
                </button>
              ))}
            </div>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {p.features.map((f) => (
                <li key={f} className="chip gap-1.5">
                  <Leaf className="size-3 text-leaf" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex gap-3 pt-1">
            <button
              onClick={() => {
                cart.add(p.id);
                fly(imgRef.current, asset(p.image));
                toast(`${p.name} (${p.size}) added to your bag`);
              }}
              className="btn-gold flex-1 !py-3.5"
            >
              <Plus className="size-4" /> Add to bag
            </button>
            <Link href={`/order/?product=${p.id}`} className="btn-ghost !px-5 !py-3.5">
              Order now
            </Link>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

const ICONS = [Droplets, Sparkles, ShieldCheck, HandHeart];

export function Shop() {
  const pure = PRODUCTS.filter((p) => p.family === "pure");
  const whipped = PRODUCTS.filter((p) => p.family === "whipped");
  return (
    <section id="shop" className="relative py-16 sm:py-20">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHead eyebrow="Our collection" title="Premium shea, crafted with love" italicFrom={2} />
          <Reveal delay={0.1} className="max-w-sm">
            <p className="leading-relaxed text-ink-2">
              Deliberately crafted with love, pure and natural. Pick a size, add it to your bag and finish your order with our team on WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          <Reveal y={36}>
            <ProductCard family={pure} />
          </Reveal>
          <Reveal y={36} delay={0.1}>
            <ProductCard family={whipped} />
          </Reveal>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {BENEFITS.map((b, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={b.title} delay={0.06 * i} y={20} className="group flex items-start gap-3 rounded-[22px] border border-line bg-surface p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-honey to-gold-deep text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-[18px]" />
                </span>
                <span>
                  <span className="block font-bold leading-tight">{b.title}</span>
                  <span className="mt-0.5 hidden text-sm leading-snug text-muted sm:block">{b.text}</span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
