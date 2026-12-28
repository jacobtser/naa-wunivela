"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, Play, Plus, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cart } from "@/lib/cart";
import { TEAM, findProduct } from "@/lib/data";
import { asset } from "@/lib/asset";
import { useUI } from "../providers";
import { VideoModal } from "../video-modal";
import { Img } from "../ui/img";
import { EASE, Magnetic, SplitWords } from "../ui/motion";

const SLIDES = [
  { src: "/images/hero-jar.webp", alt: "A jar of Naa-Wuni Vela shea butter among shea nuts and leaves" },
  { src: "/images/woman-pan.webp", alt: "A smiling woman from the collective carrying a basin on her head" },
  { src: "/images/hero-tin.webp", alt: "A golden tin of whipped shea butter" },
  { src: "/images/women-group.webp", alt: "The women of the Naa-Wuni Vela collective" },
];

export function Hero() {
  const { toast, fly } = useUI();
  const [slide, setSlide] = useState(0);
  const [video, setVideo] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const miniRef = useRef<HTMLImageElement>(null);

  // pointer parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 16 });
  const sy = useSpring(my, { stiffness: 60, damping: 16 });
  const far = { x: useTransform(sx, (v) => v * -18), y: useTransform(sy, (v) => v * -18) };
  const near = { x: useTransform(sx, (v) => v * 34), y: useTransform(sy, (v) => v * 34) };
  const mid = { x: useTransform(sx, (v) => v * 16), y: useTransform(sy, (v) => v * 16) };

  // scroll: the stage drifts and the copy lifts away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5200);
    return () => clearInterval(t);
  }, []);

  const whipped = findProduct("whipped-small")!;

  return (
    <section
      ref={ref}
      id="home"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative isolate overflow-hidden pb-10 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-8 lg:pt-24"
    >
      {/* warm light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={far}
          className="absolute -right-[10%] -top-[20%] size-[70vw] max-w-[1000px] rounded-full bg-[radial-gradient(closest-side,rgba(232,189,85,0.38),transparent)] blur-2xl"
        />
        <div className="absolute -left-[15%] top-[30%] size-[50vw] max-w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(63,125,58,0.12),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* copy */}
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative z-10 lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-1.5 pr-4 text-[0.8rem] font-semibold text-ink-2 shadow-sm backdrop-blur"
          >
            <span className="relative grid size-6 place-items-center rounded-full bg-leaf text-white">
              <span className="absolute inset-0 animate-ping rounded-full bg-leaf/50" />
              <Sparkles className="relative size-3.5" />
            </span>
            Handmade by women in Boaterigu, North East Ghana
          </motion.p>

          <h1 className="display text-[clamp(2.8rem,6vw,5.6rem)]">
            <SplitWords text="God is good," onLoad delay={0.1} className="block" />
            <SplitWords text="& so is" onLoad delay={0.3} className="block" />
            <SplitWords text="our shea." onLoad delay={0.45} italicFrom={0} className="block" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink-2"
          >
            Empowering rural women through sustainable shea butter production and agroforestry practices in the North
            East Region of Ghana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <Magnetic>
              <a href="#shop" className="btn-gold !px-8 !py-[1.1rem] text-base">
                Shop the collection <ArrowDown className="size-4" />
              </a>
            </Magnetic>
            <button onClick={() => setVideo(true)} className="group inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-5 font-bold text-ink transition hover:bg-surface">
              <span className="relative grid size-12 place-items-center rounded-full bg-ink text-bg">
                <span className="absolute inset-0 rounded-full border border-ink/30 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-0" />
                <Play className="ml-0.5 size-4 fill-current" />
              </span>
              Watch our story
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-9 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {TEAM.slice(0, 4).map((p) => (
                <Img key={p.name} src={p.image} alt="" className="size-11 rounded-full border-[3px] border-bg object-cover" loading="eager" />
              ))}
              <span className="grid size-11 place-items-center rounded-full border-[3px] border-bg bg-gold text-xs font-extrabold text-cocoa">50+</span>
            </div>
            <p className="text-sm leading-snug text-ink-2">
              <strong className="block text-base text-ink">50 women empowered</strong>
              100% natural and unrefined, since 2023
            </p>
          </motion.div>
        </motion.div>

        {/* stage */}
        <motion.div style={{ y: stageY, scale: stageScale }} className="relative lg:col-span-6">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)" }}
            transition={{ duration: 1.3, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="relative mx-auto aspect-[4/5] w-[82%] max-w-[460px] overflow-hidden lg:h-[min(620px,calc(100svh-150px))] lg:w-auto lg:max-w-none rounded-t-full rounded-b-[40px] bg-bg-2 shadow-[0_40px_100px_-30px_rgba(36,22,13,0.45)]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={SLIDES[slide].src}
                src={asset(SLIDES[slide].src)}
                alt={SLIDES[slide].alt}
                initial={{ opacity: 0, scale: 1.18 }}
                animate={{ opacity: 1, scale: 1.04 }}
                exit={{ opacity: 0 }}
                transition={{ opacity: { duration: 1.1 }, scale: { duration: 6.5, ease: "linear" } }}
                className="absolute inset-0 size-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  onClick={() => setSlide(i)}
                  aria-label={`Show picture ${i + 1}`}
                  className="relative h-1.5 w-8 overflow-hidden rounded-full bg-white/40"
                >
                  {i === slide && (
                    <motion.span
                      key={slide}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 5.2, ease: "linear" }}
                      className="absolute inset-0 origin-left rounded-full bg-white"
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* spinning seal */}
          <motion.div
            style={mid}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.9 }}
            className="absolute -left-1 top-[6%] size-32 sm:left-[2%] sm:size-36"
          >
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow text-ink">
              <defs>
                <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <circle cx="100" cy="100" r="99" className="fill-surface" />
              <text className="fill-current text-[14px] font-bold uppercase">
                <textPath href="#ring" textLength="486" lengthAdjust="spacing">100% unrefined · Grade A · women made ·</textPath>
              </text>
            </svg>
            <Img src="/images/logo-mark.webp" alt="" className="absolute left-1/2 top-1/2 h-14 -translate-x-1/2 -translate-y-1/2" loading="eager" />
          </motion.div>

          {/* product card */}
          <motion.div
            style={near}
            initial={{ opacity: 0, y: 40, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: 1.05 }}
            className="absolute -right-1 bottom-[12%] w-[min(290px,70%)] sm:-right-2"
          >
            <div className="animate-float rounded-[26px] border border-white/60 bg-surface/85 p-3 shadow-[0_30px_70px_-25px_rgba(36,22,13,0.55)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="size-[72px] shrink-0 overflow-hidden rounded-2xl bg-white">
                  <Img ref={miniRef} src={whipped.image} alt="" className="studio size-full object-cover" loading="eager" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-leaf">New</p>
                  <p className="font-display text-[1.05rem] font-extrabold leading-tight">Whipped Shea</p>
                  <p className="whitespace-nowrap text-sm font-bold text-gold-deep">from GHc 25.00</p>
                </div>
                <button
                  aria-label="Add a small whipped shea butter to your bag"
                  onClick={() => {
                    cart.add(whipped.id);
                    fly(miniRef.current, asset(whipped.image));
                    toast("Whipped Shea Butter (Small) added to your bag");
                  }}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-bg transition hover:scale-110 hover:bg-gold hover:text-cocoa"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* little tag */}
          <motion.div
            style={far}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
            className="absolute right-[2%] top-[14%] hidden rounded-full bg-cocoa px-5 py-3 text-sm font-semibold text-cream shadow-xl sm:block"
          >
            <span className="mr-2 inline-block size-2 rounded-full bg-honey" /> Pure shea, nothing added
          </motion.div>
        </motion.div>
      </div>

      <VideoModal open={video} onClose={() => setVideo(false)} />
    </section>
  );
}
