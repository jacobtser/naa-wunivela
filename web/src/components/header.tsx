"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BASE } from "@/lib/asset";
import { countOf, useCart } from "@/lib/cart";
import { CONTACT } from "@/lib/data";
import { useUI } from "./providers";
import { ThemeToggle } from "./theme-toggle";
import { Img } from "./ui/img";
import { Magnetic } from "./ui/motion";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "shop", label: "Shop" },
  { id: "about", label: "About" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

export function Header({ home = true }: { home?: boolean }) {
  const { openCart } = useUI();
  const count = countOf(useCart());
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    setHidden(y > 500 && y > prev && !open);
  });

  // Highlight the section on screen.
  useEffect(() => {
    if (!home) return;
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [home]);

  const href = (id: string) => (home ? `#${id}` : `${BASE}/#${id}`);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-gold-deep via-honey to-gold" />
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-3 z-[80] px-3 sm:top-4 sm:px-5"
      >
        <div
          className={
            "mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 rounded-full border pl-3 pr-2 transition-all duration-500 sm:pl-4 " +
            (solid || open
              ? "border-line bg-bg/80 shadow-[0_10px_40px_-18px_rgba(36,22,13,0.35)] backdrop-blur-xl"
              : "border-transparent bg-transparent")
          }
        >
          <Link href="/" className="group flex items-center gap-2.5" aria-label="Naa-Wuni Vela home">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface sm:size-11 shadow-[0_4px_14px_-6px_rgba(36,22,13,.35)] ring-1 ring-gold/40 transition-transform duration-500 group-hover:rotate-[-8deg]">
              <Img src="/images/logo-mark.webp" alt="" className="h-8 w-auto sm:h-9" loading="eager" />
            </span>
            <span className="whitespace-nowrap font-display text-[1.15rem] font-extrabold leading-none tracking-tight text-ink sm:text-[1.35rem]">
              Naa-Wuni <span className="gold-text italic">Vela</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={href(l.id)}
                className={"relative rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors " + (active === l.id ? "text-ink" : "text-ink-2 hover:text-ink")}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-gold/20" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              id="bag-button"
              onClick={openCart}
              aria-label={`Open your bag, ${count} item${count === 1 ? "" : "s"}`}
              className="relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-gold/15"
            >
              <ShoppingBag className="size-[20px]" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 520, damping: 18 }}
                    className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[0.68rem] font-extrabold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Magnetic className="hidden sm:inline-block" strength={0.25}>
              <Link href="/order/" className="btn-gold ml-1 !px-5 !py-3 text-sm">
                Order now <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full text-ink hover:bg-gold/15 lg:hidden"
            >
              {open ? <X className="size-[22px]" /> : <Menu className="size-[22px]" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-bg px-7 pb-10 pt-32 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={href(l.id)}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-4 py-1 font-display text-[2.6rem] font-extrabold leading-tight text-ink"
                >
                  <span className="font-sans text-xs font-bold text-gold-deep">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex flex-col gap-4">
              <Link href="/order/" onClick={() => setOpen(false)} className="btn-gold w-full">
                Order now <ArrowUpRight className="size-4" />
              </Link>
              <div className="flex flex-col gap-1 text-sm text-muted">
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
