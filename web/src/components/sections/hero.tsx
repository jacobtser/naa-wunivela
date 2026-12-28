"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Heart, Mail, Play, Store, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { asset } from "@/lib/asset";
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

const COMPARTMENTS = [
  { href: "/products/", icon: Store, title: "Our products", text: "Pure and whipped shea, from GHc 25" },
  { href: "/about/#story", icon: Heart, title: "Our story", text: "How a vision became shea, since 2023" },
  { href: "/about/#team", icon: Users, title: "Our team", text: "The people behind every jar" },
  { href: "/contact/", icon: Mail, title: "Contact us", text: "Call, WhatsApp or send a message" },
];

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
        animate={{ opacity: s.photo ? 1 : 0.8 }}
        transition={{ duration: 1.4 }}
        style={{ background: "radial-gradient(ellipse 70% 62% at 50% 46%, rgba(251,247,239,0.92) 0%, rgba(251,247,239,0.78) 45%, rgba(251,247,239,0.35) 100%)" }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-bg/90 to-transparent" />

      <div className="container-x flex flex-1 flex-col items-center justify-center pt-20 text-center lg:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/75 px-4 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-gold-deep shadow-sm backdrop-blur"
        >
          <span className="size-1.5 rounded-full bg-leaf" /> Handmade in Boaterigu, North East Ghana
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,9vw,7.2rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-ink">
          <Words text="God Is Good" delay={0.15} />
          <Words text="& So Is Our Shea" delay={0.4} className="gold-text pb-1" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          className="mt-6 max-w-[40rem] text-[1.05rem] leading-relaxed text-ink-2 sm:text-xl"
        >
          Empowering rural women through sustainable shea butter production and agroforestry practices in the North East Region of Ghana.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Link href="/products/" className="btn-gold w-full !px-9 !py-[1.05rem] text-base sm:w-auto">
            Shop now <ArrowRight className="size-4" />
          </Link>
          <button onClick={() => setVideo(true)} className="btn-ghost group w-full !bg-white/80 !py-[1.05rem] text-base sm:w-auto">
            <span className="relative grid size-7 place-items-center rounded-full bg-cocoa text-cream">
              <span className="absolute inset-0 rounded-full border border-cocoa/40 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-0" />
              <Play className="ml-0.5 size-3 fill-current" />
            </span>
            Watch our story
          </button>
        </motion.div>
      </div>

      {/* compartments: on a big screen people see where to go; on a phone the menu does this */}
      <div className="container-x relative pb-6 lg:pb-8">
        <motion.ul
          initial="hide"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.3 } } }}
          className="hidden grid-cols-4 gap-4 lg:grid"
        >
          {COMPARTMENTS.map((c) => (
            <motion.li key={c.href} variants={{ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
              <Link
                href={c.href}
                className="group flex h-full items-center gap-4 rounded-[22px] border border-white/70 bg-white/70 p-4 shadow-[0_18px_40px_-24px_rgba(36,22,13,0.5)] backdrop-blur-xl transition duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-gold hover:bg-white"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#f3d98c] to-gold-deep text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <c.icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-display text-lg font-extrabold leading-tight text-ink">{c.title}</span>
                  <span className="block text-sm leading-snug text-muted">{c.text}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 -translate-x-1 text-gold-deep transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Pictures">
          {SLIDES.map((sl, i) => (
            <button key={sl.src} onClick={() => setSlide(i)} aria-label={`Show picture ${i + 1}`} aria-pressed={i === slide} className="relative h-1.5 w-7 overflow-hidden rounded-full bg-ink/15">
              {i === slide && (
                <motion.span key={slide} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000, ease: "linear" }} className="absolute inset-0 origin-left rounded-full bg-gold-deep" />
              )}
            </button>
          ))}
        </div>
      </div>

      <VideoModal open={video} onClose={() => setVideo(false)} />
    </section>
  );
}
