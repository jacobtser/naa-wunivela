"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Eye, Leaf, MessageCircle, Plus, ShoppingBag, ClipboardList, Send } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { cart } from "@/lib/cart";
import { CONTACT, PRODUCTS, money, productPath, type Product } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useUI } from "../providers";
import { Reveal } from "../ui/motion";

function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const gx = useTransform(sry, [-8, 8], ["10%", "90%"]);
  const gy = useTransform(srx, [8, -8], ["10%", "90%"]);
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.6), transparent 45%)`);
  return (
    <motion.div
      className={"[transform-style:preserve-3d] " + (className ?? "")}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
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

function ProductCard({ p }: { p: Product }) {
  const { openQuick, toast, fly } = useUI();
  const imgRef = useRef<HTMLImageElement>(null);
  const whipped = p.family === "whipped";
  return (
    <Tilt className="group relative h-full rounded-[28px]">
      <article className="card relative flex h-full flex-col overflow-hidden !rounded-[28px] transition-shadow duration-500 group-hover:shadow-[var(--shadow-lg)]">
        <div className="relative aspect-[4/3.4] overflow-hidden bg-white">
          <img
            ref={imgRef}
            src={asset(p.image)}
            alt={`${p.name}, ${p.size}`}
            loading="lazy"
            className={"absolute inset-0 size-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.08] " + (whipped ? "object-contain p-4" : "object-cover")}
          />
          <span className={"absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] " + (p.badge === "Best Seller" ? "bg-cocoa text-honey" : "bg-leaf text-white")}>{p.badge}</span>
          <button
            onClick={() => openQuick(p)}
            aria-label={`Quick view of ${p.name}, ${p.size}`}
            className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-cocoa/90 px-4 py-2 text-xs font-bold text-cream shadow-lg backdrop-blur transition-all duration-300 hover:bg-cocoa lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            <Eye className="size-4" /> Quick view
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-deep">{p.size}</p>
            <h3 className="mt-1 font-display text-[1.4rem] font-extrabold leading-tight tracking-tight">
              <Link href={`${productPath(p)}?size=${p.id}`} className="after:absolute after:inset-0 after:z-[1] after:content-[''] hover:text-gold-deep">
                {p.name}
              </Link>
            </h3>
          </div>
          <p className="text-[0.92rem] leading-relaxed text-ink-2">{p.description}</p>
          <ul className="flex flex-wrap gap-1.5">
            {p.features.map((f) => (
              <li key={f} className="chip gap-1.5">
                <Leaf className="size-3 text-leaf" />
                {f}
              </li>
            ))}
          </ul>
          <div className="relative z-20 mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-display text-[1.65rem] font-extrabold leading-none text-gold-deep tabular-nums">{money(p.price)}</p>
            <div className="flex gap-2">
              <Link href={`/order/?product=${p.id}`} aria-label={`Order ${p.name}, ${p.size} now`} className="grid size-11 place-items-center rounded-full border border-line text-ink transition hover:border-gold hover:bg-gold/10">
                <ShoppingBag className="size-[18px]" />
              </Link>
              <button
                onClick={() => {
                  cart.add(p.id);
                  fly(imgRef.current, asset(p.image));
                  toast(`${p.name} (${p.size}) added to your bag`);
                }}
                className="btn-gold !px-4 !py-3 text-sm"
              >
                <Plus className="size-4" /> Add
              </button>
            </div>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

const STEPS = [
  { icon: ShoppingBag, title: "Add to your bag", text: "Pick your shea and how many you want." },
  { icon: ClipboardList, title: "Add your details", text: "Your name, contact and delivery address." },
  { icon: Send, title: "Confirm on WhatsApp", text: "Our team confirms your order and delivery." },
];

export function Shop() {
  return (
    <section id="products" className="pb-16 sm:pb-20">
      <div className="container-x">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} y={36} delay={i * 0.07}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="grid gap-6 rounded-[28px] bg-cocoa p-6 text-cream sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-honey">How ordering works</p>
              <ol className="mt-5 grid gap-5 sm:grid-cols-3">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex items-start gap-3">
                    <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-cream/10 text-honey">
                      <s.icon className="size-5" />
                      <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-gold text-[0.65rem] font-extrabold text-cocoa">{i + 1}</span>
                    </span>
                    <span>
                      <span className="block font-bold">{s.title}</span>
                      <span className="block text-sm text-cream/65">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
              <Link href="/order/" className="btn-gold">
                Start my order
              </Link>
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn border border-cream/20 text-cream hover:bg-cream/10">
                <MessageCircle className="size-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
