"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, MessageSquareHeart, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";
import { EASE, Reveal } from "../ui/motion";

const DURATION = 7000;

export function Voices() {
  const [[i, dir], set] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;
  const go = useCallback((d: number) => set(([c]) => [(c + d + n) % n, d]), [n]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  const t = TESTIMONIALS[i];
  return (
    <section id="reviews" className="relative overflow-hidden py-16 sm:py-20" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <Quote aria-hidden className="pointer-events-none absolute -left-6 top-6 size-44 -scale-x-100 text-gold/15" strokeWidth={1} />
      <div className="container-x relative">
        <Reveal className="text-center">
          <span className="eyebrow">What our customers say</span>
        </Reveal>

        <div className="relative mx-auto mt-6 grid min-h-[250px] max-w-4xl place-items-center sm:min-h-[210px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(1);
                else if (info.offset.x > 70) go(-1);
              }}
              initial={{ opacity: 0, x: dir * 80, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: dir * -80, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex cursor-grab flex-col items-center text-center active:cursor-grabbing"
            >
              <div className="flex gap-1 text-gold" aria-label="Five stars">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="size-5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-semibold leading-[1.3] text-ink">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-honey to-gold-deep font-display text-xl font-extrabold text-white">{t.author[0]}</span>
                <span className="text-left">
                  <strong className="block">{t.author}</strong>
                  <span className="text-sm text-muted">{t.location}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-center gap-5">
          <button onClick={() => go(-1)} aria-label="Previous review" className="grid size-12 place-items-center rounded-full border border-line bg-surface transition hover:border-gold hover:bg-gold/10">
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, k) => (
              <button key={k} onClick={() => set([k, k > i ? 1 : -1])} aria-label={`Show review ${k + 1}`} className="relative h-1.5 w-10 overflow-hidden rounded-full bg-line">
                {k === i && (
                  <motion.span
                    key={`${i}-${paused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0.15 : 1 }}
                    transition={{ duration: paused ? 0.3 : DURATION / 1000, ease: "linear" }}
                    className="absolute inset-0 origin-left bg-gold"
                  />
                )}
                {k < i && <span className="absolute inset-0 bg-gold/50" />}
              </button>
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next review" className="grid size-12 place-items-center rounded-full border border-line bg-surface transition hover:border-gold hover:bg-gold/10">
            <ArrowRight className="size-5" />
          </button>
        </div>

        <Reveal className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-[28px] border border-line bg-surface p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold">Share your experience</h3>
            <p className="text-ink-2">We&apos;d love to hear from you! Share how Naa-Wuni Vela has impacted you.</p>
          </div>
          <a
            href="#contact"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("nwv:prefill", { detail: { subject: "My Naa-Wuni Vela story", message: "Hello! I'd like to share my experience with Naa-Wuni Vela: " } }),
              )
            }
            className="btn-gold shrink-0"
          >
            <MessageSquareHeart className="size-4" /> Share your story
          </a>
        </Reveal>
      </div>
    </section>
  );
}
