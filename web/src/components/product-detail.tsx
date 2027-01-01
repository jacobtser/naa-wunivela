"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Check, ChevronRight, HandHeart, Leaf, MessageCircle, Plus, Share2, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { cart } from "@/lib/cart";
import { CONTACT, FAMILIES, PROCESS, money, sizesOf, type Product } from "@/lib/data";
import { absolute } from "@/lib/site";
import { useUI } from "./providers";
import { Qty } from "./qty";
import { Img } from "./ui/img";
import { EASE, Reveal, RollingPrice } from "./ui/motion";

const TRUST = [
  { icon: HandHeart, title: "Handmade in Boaterigu", text: "By the women of our collective" },
  { icon: Truck, title: "Delivery within Ghana", text: "Time and rate confirmed on WhatsApp" },
  { icon: ShieldCheck, title: "Pay with MoMo", text: "Nothing is charged on this site" },
];

export function ProductDetail({ slug }: { slug: string }) {
  const f = FAMILIES.find((x) => x.slug === slug)!;
  const sizes = sizesOf(f.family);
  const other = FAMILIES.find((x) => x.slug !== slug)!;
  const { toast, fly } = useUI();
  const [size, setSize] = useState<Product>(sizes[0]);
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const buyVisible = useInView(buyRef, { margin: "0px 0px -40px 0px" });
  const [scrolled, setScrolled] = useState(false);

  // ?size=whipped-large from a shared link or the product list picks that size.
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("size");
    const i = sizes.findIndex((p) => p.id === id);
    if (i >= 0) {
      setSize(sizes[i]);
      if (f.family === "whipped") setShot(i);
    }
    const onScroll = () => setScrolled(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (p: Product, i: number) => {
    setSize(p);
    if (f.family === "whipped") setShot(i);
    history.replaceState(null, "", `?size=${p.id}`);
  };

  const add = () => {
    cart.add(size.id, qty);
    fly(imgRef.current, asset(size.image));
    toast(`${qty} × ${f.name} (${size.size}) added to your bag`);
  };

  const share = async () => {
    const url = absolute(`/products/${f.slug}/?size=${size.id}`);
    const data = { title: `${f.name} | Naa-Wuni Vela`, text: f.short, url };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(url);
        toast("Link copied", "info");
      }
    } catch {
      /* the visitor closed the share sheet */
    }
  };

  const g = f.gallery[shot] ?? f.gallery[0];
  const waText = encodeURIComponent(`Hello Naa-Wuni Vela, I have a question about ${f.name} (${size.size}, ${money(size.price)}).`);

  return (
    <>
      <section className="pb-14 pt-24 sm:pt-28 lg:pb-20 lg:pt-32">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="transition hover:text-gold-deep">Home</Link>
            <ChevronRight className="size-3.5" />
            <Link href="/products/" className="transition hover:text-gold-deep">Products</Link>
            <ChevronRight className="size-3.5" />
            <span aria-current="page" className="font-semibold text-ink-2">{f.name}</span>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            {/* gallery */}
            <div className="md:sticky md:top-24 md:self-start lg:top-28">
              <div className="relative aspect-square overflow-hidden rounded-[28px] border border-line bg-white shadow-[var(--shadow)] sm:aspect-[4/3] md:aspect-square">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={g.src}
                    ref={imgRef}
                    src={asset(g.src)}
                    alt={g.alt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    drag={f.gallery.length > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) < 60) return;
                      const n = f.gallery.length;
                      setShot((s) => (s + (info.offset.x < 0 ? 1 : -1) + n) % n);
                    }}
                    className={"absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing " + (g.studio ? "object-contain p-6 sm:p-10" : "object-cover")}
                    draggable={false}
                  />
                </AnimatePresence>
                <span className="absolute left-4 top-4 rounded-full bg-cocoa px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-honey">{size.badge}</span>
              </div>
              <div className="mt-3 flex gap-2.5" role="group" aria-label="Pictures">
                {f.gallery.map((im, i) => (
                  <button
                    key={im.src}
                    onClick={() => setShot(i)}
                    aria-label={`Show picture ${i + 1}: ${im.alt}`}
                    aria-pressed={i === shot}
                    className={"relative size-[72px] overflow-hidden rounded-2xl border-2 bg-white transition sm:size-20 " + (i === shot ? "border-gold" : "border-transparent opacity-70 hover:opacity-100")}
                  >
                    <Img src={im.src} alt="" className={"size-full " + (im.studio ? "object-contain p-1.5" : "object-cover")} />
                  </button>
                ))}
              </div>
            </div>

            {/* details */}
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }} className="eyebrow">
                {size.tagline}
              </motion.p>
              <h1 className="mt-3 font-display text-[clamp(2.3rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">{f.name}</h1>
              <p className="mt-4 flex items-baseline gap-2 font-display text-[2.4rem] font-extrabold leading-none text-gold-deep tabular-nums">
                <span className="font-sans text-base font-bold">GHc</span>
                <RollingPrice value={size.price} />
                <span className="font-sans text-sm font-semibold text-muted">{size.family === "pure" ? "per 4kg tub" : `${size.size.toLowerCase()} jar`}</span>
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{f.intro}</p>

              {sizes.length > 1 && (
                <fieldset className="mt-7">
                  <legend className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-muted">Choose a size</legend>
                  <div className="grid grid-cols-3 gap-2.5" role="radiogroup">
                    {sizes.map((p, i) => {
                      const on = p.id === size.id;
                      return (
                        <button
                          key={p.id}
                          role="radio"
                          aria-checked={on}
                          onClick={() => pick(p, i)}
                          className={"relative rounded-2xl border-2 px-3 py-3 text-left transition " + (on ? "border-gold bg-gold/10" : "border-line bg-surface hover:border-gold/60")}
                        >
                          {on && (
                            <motion.span layoutId="size-check" className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-gold text-cocoa">
                              <Check className="size-3" strokeWidth={3} />
                            </motion.span>
                          )}
                          <span className="block text-sm font-bold">{p.size}</span>
                          <span className="block font-display text-lg font-extrabold text-gold-deep tabular-nums">{money(p.price)}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              <div ref={buyRef} className="mt-7 flex flex-wrap items-center gap-3">
                <Qty value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={`${f.name}, ${size.size}`} />
                <button onClick={add} className="btn-gold min-w-[10rem] flex-1 whitespace-nowrap">
                  <Plus className="size-4" /> Add to bag
                  <span className="hidden tabular-nums min-[400px]:inline md:hidden xl:inline">· {money(size.price * qty)}</span>
                </button>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto] gap-3">
                <Link
                  href={`/order/?product=${size.id}`}
                  onClick={() => {
                    if (qty > 1) cart.set(size.id, qty);
                  }}
                  className="btn-dark"
                >
                  Order now <ArrowRight className="size-4" />
                </Link>
                <button onClick={share} aria-label="Share this product" className="btn-ghost !px-5">
                  <Share2 className="size-4" />
                </button>
              </div>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-leaf hover:underline"
              >
                <MessageCircle className="size-4" /> Ask us about this on WhatsApp
              </a>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                {f.details.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-leaf/12 text-leaf">
                      <Leaf className="size-3.5" />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 grid gap-3 border-t border-line pt-6 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                {TRUST.map((t) => (
                  <li key={t.title} className="flex items-start gap-3 sm:flex-col sm:gap-2 md:flex-row md:gap-3 lg:flex-col lg:gap-2">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-deep">
                      <t.icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold leading-tight">{t.title}</span>
                      <span className="block text-xs text-muted">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* from nut to jar */}
      <section className="bg-cocoa py-14 text-cream sm:py-20" aria-labelledby="process-title">
        <div className="container-x">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-honey">Made by hand</p>
            <h2 id="process-title" className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
              From nut to <span className="gold-text-light italic">jar</span>
            </h2>
            <p className="mt-2 max-w-xl text-cream/70">Every jar starts with shea nuts gathered around Boaterigu and is made by the women of our collective.</p>
          </Reveal>
          <ol className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06} className="w-[68vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                <figure className="group overflow-hidden rounded-[22px] bg-cream/[0.06] ring-1 ring-cream/10">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Img src={s.image} alt={s.title} className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
                    <span className="absolute left-3 top-3 grid size-8 place-items-center rounded-full bg-gold font-display text-sm font-extrabold text-cocoa">{i + 1}</span>
                  </div>
                  <figcaption className="p-4">
                    <span className="block font-bold">{s.title}</span>
                    <span className="mt-1 block text-sm leading-snug text-cream/65">{s.text}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* the other product */}
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <Link href={`/products/${other.slug}/`} className="group grid items-center gap-6 overflow-hidden rounded-[28px] border border-line bg-surface p-4 shadow-[var(--shadow)] transition hover:border-gold sm:grid-cols-[220px_1fr_auto] sm:p-5">
              <div className="aspect-[4/3] overflow-hidden rounded-[20px] bg-white sm:aspect-square">
                <Img src={other.gallery[0].src} alt="" className={"size-full transition-transform duration-700 group-hover:scale-105 " + (other.gallery[0].studio ? "object-contain p-3" : "object-cover")} />
              </div>
              <div>
                <p className="eyebrow">You may also like</p>
                <p className="mt-2 font-display text-3xl font-extrabold">{other.name}</p>
                <p className="mt-1 text-ink-2">{other.short}</p>
                <p className="mt-2 font-bold text-gold-deep">From {money(Math.min(...sizesOf(other.family).map((p) => p.price)))}</p>
              </div>
              <span className="grid size-14 place-items-center rounded-full bg-cocoa text-cream transition group-hover:translate-x-1 group-hover:bg-gold group-hover:text-cocoa">
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* phone: keep the buy button in reach once it scrolls away */}
      <AnimatePresence>
        {scrolled && !buyVisible && (
          <motion.div
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-18px_rgba(36,22,13,0.4)] backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-xl items-center gap-3 pr-20">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{f.name}, {size.size}</p>
                <p className="font-display text-lg font-extrabold leading-none text-gold-deep">{money(size.price)}</p>
              </div>
              <button onClick={add} className="btn-gold !px-5 !py-3 text-sm">
                <Plus className="size-4" /> Add
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
