"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, House, Info, Mail, Menu, MessageCircle, Phone, ShoppingBag, Store, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { countOf, useCart } from "@/lib/cart";
import { CONTACT } from "@/lib/data";
import { PAGES, samePage } from "@/lib/nav";
import { useUI } from "./providers";
import { Img } from "./ui/img";

const ICONS = { "/": House, "/products/": Store, "/about/": Info, "/contact/": Mail } as const;

export function Header() {
  const { openCart } = useUI();
  const count = countOf(useCart());
  const path = usePathname() || "/";
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 16));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? samePage(path, "/") : path.startsWith(href.replace(/\/$/, "")));

  return (
    <>
      <header
        className={
          "fixed inset-x-0 top-0 z-[80] transition-[background-color,box-shadow,backdrop-filter] duration-500 " +
          (solid || open ? "bg-bg/85 shadow-[0_8px_30px_-16px_rgba(36,22,13,0.35)] backdrop-blur-xl" : "bg-bg/55 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none")
        }
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-2 sm:h-[76px] sm:gap-4 lg:h-[88px]">
          <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="Naa-Wuni Vela, home">
            <span className="relative grid size-10 shrink-0 place-items-center sm:size-12 overflow-hidden rounded-full bg-white ring-2 ring-gold shadow-[0_6px_18px_-8px_rgba(36,22,13,.45)] transition-transform duration-500 group-hover:rotate-[-8deg] lg:size-[60px]">
              <Img src="/images/logo-emblem.webp" alt="" className="size-full object-cover" loading="eager" />
            </span>
            <span className="truncate whitespace-nowrap font-display text-[1.15rem] font-extrabold leading-none tracking-tight text-gold-deep min-[360px]:text-[1.3rem] sm:text-[1.35rem] lg:text-[1.7rem]">Naa-Wuni Vela</span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-line/70 bg-surface/70 p-1.5 shadow-sm backdrop-blur lg:flex" aria-label="Main">
            {PAGES.map((p) => {
              const Icon = ICONS[p.href];
              const active = isActive(p.href);
              return (
                <Link
                  key={p.href}
                  href={p.href}
                  aria-current={active ? "page" : undefined}
                  className={"relative flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.92rem] font-semibold transition-colors " + (active ? "text-cocoa" : "text-ink-2 hover:text-ink")}
                >
                  {active && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f3d98c] to-gold shadow-[0_6px_16px_-8px_rgba(159,122,34,0.9)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <Icon className="relative size-4" />
                  <span className="relative">{p.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              id="bag-button"
              onClick={openCart}
              aria-label={`Open your bag, ${count} item${count === 1 ? "" : "s"}`}
              className="relative grid size-10 place-items-center rounded-full border border-line/70 bg-surface/80 sm:size-11 text-ink shadow-sm transition hover:border-gold"
            >
              <ShoppingBag className="size-[19px]" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 18 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[0.68rem] font-extrabold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link href="/order/" className="btn-gold ml-1 hidden !px-6 !py-3 text-sm lg:inline-flex">
              Order now <ArrowRight className="size-4" />
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full bg-cocoa text-cream transition hover:bg-ink-2 sm:size-11 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  {open ? <X className="size-[21px]" /> : <Menu className="size-[21px]" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div key="shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[74] bg-cocoa/40 backdrop-blur-sm lg:hidden" />
            <motion.div
              key="sheet"
              id="mobile-menu"
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-x-0 top-0 z-[75] max-h-[100svh] overflow-y-auto rounded-b-[32px] bg-bg px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[84px] shadow-2xl sm:pt-[92px] lg:hidden"
            >
              <nav className="flex flex-col gap-2" aria-label="Mobile">
                {PAGES.map((p, i) => {
                  const Icon = ICONS[p.href];
                  const active = isActive(p.href);
                  return (
                    <motion.div key={p.href} initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                      <Link
                        href={p.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={"flex items-center gap-4 rounded-[20px] border p-3.5 transition " + (active ? "border-gold bg-gold/15" : "border-line bg-surface")}
                      >
                        <span className={"grid size-11 shrink-0 place-items-center rounded-2xl " + (active ? "bg-gold text-cocoa" : "bg-bg-2 text-gold-deep")}>
                          <Icon className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-xl font-extrabold leading-tight">{p.label}</span>
                          <span className="block text-sm text-muted">{p.blurb}</span>
                        </span>
                        <ArrowRight className="size-5 text-gold-deep" />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-5 flex flex-col gap-3">
                <Link href="/order/" onClick={() => setOpen(false)} className="btn-gold w-full">
                  Order now <ArrowRight className="size-4" />
                </Link>
                <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                  <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-line bg-surface py-3">
                    <Phone className="size-4 text-gold-deep" /> Call us
                  </a>
                  <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-line bg-surface py-3">
                    <MessageCircle className="size-4 text-leaf" /> WhatsApp
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
