"use client";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { EASE } from "./ui/motion";

/** The top of every inner page: where you are, the title and one line under it. */
export function PageHead({ eyebrow, title, accent, lead, crumb }: { eyebrow: string; title: string; accent: string; lead: string; crumb: string }) {
  return (
    <section className="relative overflow-hidden pb-8 pt-28 sm:pb-10 lg:pt-36">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(232,189,85,0.28),transparent)]" />
      <div className="container-x text-center">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="mb-4 flex items-center justify-center gap-1.5 text-sm text-muted">
          <Link href="/" className="transition hover:text-gold-deep">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="font-semibold text-ink-2">{crumb}</span>
        </motion.nav>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="eyebrow justify-center">
          {eyebrow}
        </motion.p>
        <h1 className="mt-3 font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.02em] text-ink">
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05, ease: EASE }}>
              {title}
            </motion.span>
          </span>{" "}
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className="gold-text inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
              {accent}
            </motion.span>
          </span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }} className="mx-auto mt-4 max-w-xl text-lg text-ink-2">
          {lead}
        </motion.p>
        <motion.div aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }} className="mx-auto mt-6 flex w-28 items-center gap-2">
          <span className="h-px flex-1 bg-gold" />
          <span className="size-2 rotate-45 bg-gold" />
          <span className="h-px flex-1 bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}
