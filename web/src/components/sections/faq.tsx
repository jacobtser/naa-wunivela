"use client";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { FAQ } from "@/lib/data";
import { EASE, Reveal } from "../ui/motion";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-28 pb-16 sm:pb-20" aria-labelledby="faq-title">
      <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-title" className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight">
            Questions and <span className="gold-text italic">answers</span>
          </h2>
          <p className="mt-3 max-w-sm text-ink-2">Ordering, paying and delivery in a few lines. Anything else, the chat or our team can answer.</p>
        </Reveal>
        <ul className="flex flex-col gap-2.5">
          {FAQ.map((item, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={item.q} delay={i * 0.04}>
                <div className={"overflow-hidden rounded-[20px] border bg-surface transition-colors " + (on ? "border-gold shadow-[var(--shadow)]" : "border-line")}>
                  <h3>
                    <button
                      id={`faq-q-${i}`}
                      aria-expanded={on}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(on ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold sm:text-lg"
                    >
                      {item.q}
                      <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.3, ease: EASE }} className={"grid size-8 shrink-0 place-items-center rounded-full " + (on ? "bg-gold text-cocoa" : "bg-bg-2 text-gold-deep")}>
                        <Plus className="size-4" />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`faq-a-${i}`}
                        role="region"
                        aria-labelledby={`faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <p className="px-5 pb-5 leading-relaxed text-ink-2">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
