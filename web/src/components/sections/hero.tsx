"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Play, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { cart } from "@/lib/cart";
import { PRODUCTS, money, productPath } from "@/lib/data";
import { useUI } from "../providers";
import { OLD_HASHES } from "@/lib/nav";
import { VideoModal } from "../video-modal";
import { EASE } from "../ui/motion";

const SLIDES = [
  { src: "/images/hero-25.webp", alt: "A cork-topped jar of Naa-Wuni Vela shea butter", photo: false },
  { src: "/images/hero-w.webp", alt: "The women of the collective meeting in Boaterigu", photo: true },
  { src: "/images/hero-40.webp", alt: "A jar of Naa-Wuni Vela whipped shea butter", photo: false },
  { src: "/images/hero-water.webp", alt: "A child drinking from the repaired borehole", photo: true },
  { src: "/images/hero-60.webp", alt: "A large jar of Naa-Wuni Vela shea butter", photo: false },
  { src: "/images/woman-pan.webp", alt: "A woman from the collective carrying a basin on her head", photo: true },
];
const SLIDE_MS = 6000;


function Words({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={"block " + (className ?? "")}>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "105%", rotate: 4 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{ duration: 0.95, delay: delay + i * 0.08, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

function TopProduct({ id }: { id: string }) {
  const { toast, fly } = useUI();
  const p = PRODUCTS.find((x) => x.id === id)!;
  return (
    <div className="group flex h-full items-center gap-3 rounded-[18px] border border-line/70 bg-white p-2.5 transition duration-500 ease-out-expo hover:-translate-y-1 hover:border-gold hover:shadow-[0_16px_30px_-18px_rgba(36,22,13,0.5)]">
      <Link href={`${productPath(p)}?size=${p.id}`} className="size-14 shrink-0 overflow-hidden rounded-xl bg-white" aria-label={`${p.name}, ${p.size}`}>
        <img src={asset(p.image)} alt="" className={"size-full transition-transform duration-700 group-hover:scale-110 " + (p.family === "whipped" ? "object-contain" : "object-cover")} />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="whitespace-nowrap text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">{p.family === "pure" ? "4kg tub" : `${p.size} jar`}</p>
        <p className="whitespace-nowrap font-bold leading-tight">{p.family === "pure" ? "Pure Shea" : "Whipped Shea"}</p>
        <p className="mt-0.5 whitespace-nowrap font-display text-[1.05rem] font-extrabold text-gold-deep">{money(p.price)}</p>
      </div>
      <button
        onClick={(e) => {
          cart.add(p.id);
          fly(e.currentTarget.parentElement?.querySelector("img") ?? null, asset(p.image));
          toast(`${p.name} (${p.size}) added to your bag`);
        }}
        aria-label={`Add ${p.name}, ${p.size} to your bag`}
        className="grid size-9 shrink-0 place-items-center rounded-full bg-cocoa text-cream transition hover:scale-110 hover:bg-gold hover:text-cocoa"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

export function Hero() {
  const router = useRouter();
  const [slide, setSlide] = useState(0);
  const [video, setVideo] = useState(false);

  // Old links like naa-wunivela/#products go to the new pages.
  useEffect(() => {
    const to = OLD_HASHES[location.hash];
    if (to) router.replace(to);
  }, [router]);

  useEffect(() => {
    // Load the next picture early so the change is smooth on slow connections.
    const next = new Image();
    next.src = asset(SLIDES[(slide + 1) % SLIDES.length].src);
    const t = setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [slide]);

  const s = SLIDES[slide];

  return (
    <section id="home" className="relative isolate flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-[#ecebe8]">
      {/* background slideshow */}
      <AnimatePresence initial={false}>
        <motion.div key={s.src} className="absolute inset-0 -z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: "easeInOut" }}>
          <motion.img
            src={asset(s.src)}
            alt={s.alt}
            fetchPriority={slide === 0 ? "high" : "auto"}
            decoding="async"
            initial={{ scale: 1.14 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: SLIDE_MS / 1000 + 1.4, ease: "linear" }}
            className="size-full object-cover"
          />
        </motion.div>
      </AnimatePresence>
      {/* light wash so the words always read */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        animate={{ opacity: s.photo ? 1 : 0.7 }}
        transition={{ duration: 1.4 }}
        style={{ background: "radial-gradient(ellipse 75% 60% at 50% 46%, rgba(251,247,239,0.95) 0%, rgba(251,247,239,0.84) 50%, rgba(251,247,239,0.45) 100%), linear-gradient(rgba(251,247,239,0.25), rgba(251,247,239,0.25))" }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-bg/90 to-transparent" />

      <div className="container-x flex flex-1 flex-col items-center justify-center pt-[76px] text-center sm:pt-20 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/75 whitespace-nowrap px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-gold-deep min-[360px]:text-[0.66rem] min-[360px]:tracking-[0.14em] shadow-sm backdrop-blur sm:mb-6 sm:px-4 sm:text-[0.78rem] sm:tracking-[0.18em]"
        >
          <span className="size-1.5 shrink-0 rounded-full bg-leaf" /> Handmade in <span className="hidden min-[400px]:inline">Boaterigu,</span> North East Ghana
        </motion.p>

        <h1 className="font-display text-[clamp(2.55rem,12.5vw,7.2rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-ink">
          <Words text="God Is Good" delay={0.15} />
          <Words text="& So Is Our Shea" delay={0.4} className="gold-text pb-1" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          className="mt-4 max-w-[40rem] text-[0.98rem] leading-relaxed text-ink-2 sm:mt-6 sm:text-xl [@media(max-height:620px)]:hidden"
        >
          Empowering rural women through sustainable shea butter production and agroforestry practices in the North East Region of Ghana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          className="mt-7 flex w-full flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:w-auto sm:gap-3"
        >
          <Link href="/products/" className="btn-gold min-w-[8.5rem] flex-1 whitespace-nowrap !px-6 !py-3.5 text-base sm:flex-none sm:!px-9 sm:!py-[1.05rem]">
            Shop now <ArrowRight className="size-4" />
          </Link>
          <button onClick={() => setVideo(true)} className="btn-ghost group min-w-[8.5rem] flex-1 whitespace-nowrap !bg-white/80 !px-5 !py-3.5 text-base sm:flex-none sm:!px-7 sm:!py-[1.05rem]">
            <span className="relative grid size-7 place-items-center rounded-full bg-cocoa text-cream">
              <span className="absolute inset-0 rounded-full border border-cocoa/40 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-0" />
              <Play className="ml-0.5 size-3 fill-current" />
            </span>
            <span>
              <span className="hidden sm:inline">Watch our </span>
              <span className="sm:hidden">Our </span>story
            </span>
          </button>
        </motion.div>
      </div>

      {/* top products: on a big screen people see them straight away; on a phone "Shop now" and the menu lead there */}
      <div className="container-x relative pb-3 lg:pb-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
          className="hidden items-stretch gap-3 rounded-[26px] border border-white/70 bg-white/65 p-3 shadow-[0_24px_60px_-30px_rgba(36,22,13,0.55)] backdrop-blur-xl lg:flex"
        >
          <div className="flex w-40 shrink-0 flex-col justify-center px-3">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold-deep">Top products</p>
            <p className="mt-1 font-display text-xl font-extrabold leading-tight">Pure and whipped shea</p>
            <Link href="/products/" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-gold-deep hover:underline">
              See all <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <ul className="grid flex-1 grid-cols-4 gap-3">
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <TopProduct id={p.id} />
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-2.5 flex justify-center gap-1.5 sm:gap-2" role="group" aria-label="Pictures">
          {SLIDES.map((sl, i) => (
            <button key={sl.src} onClick={() => setSlide(i)} aria-label={`Show picture ${i + 1}`} aria-pressed={i === slide} className="py-2.5">
              <span className="relative block h-1.5 w-5 overflow-hidden rounded-full bg-ink/15 sm:w-7">
                {i === slide && (
                  <motion.span key={slide} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000, ease: "linear" }} className="absolute inset-0 origin-left rounded-full bg-gold-deep" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <VideoModal open={video} onClose={() => setVideo(false)} />
    </section>
  );
}
