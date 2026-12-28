"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;
const VIEW = { once: true, amount: 0.15, margin: "0px 0px -8% 0px" } as const;

/** Fades and lifts its children into place when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  scale = 1,
  className,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "p" | "span";
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEW}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Splits a heading into words that rise out of a mask, one after another. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.05,
  onLoad = false,
  italicFrom,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate as soon as the page loads instead of on scroll. */
  onLoad?: boolean;
  /** Words from this index on are set in gold italic. */
  italicFrom?: number;
}) {
  const reduce = useReducedMotion();
  // Watch the whole line, not each word: a word hidden inside its mask never counts as "in view".
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const show = onLoad || inView;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text} role="text">
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
          <motion.span
            className={
              "inline-block will-change-transform " +
              (italicFrom !== undefined && i >= italicFrom ? "gold-text italic font-bold pr-[0.06em]" : "")
            }
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            animate={show ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}

/** Counts up from zero when it scrolls into view. */
export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** A price that rolls smoothly to its new value. */
export function RollingPrice({ value, className }: { value: number; className?: string }) {
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, {
      duration: 0.7,
      ease: EASE,
      onUpdate: (n) => setShown(n),
    });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span className={className}>{shown.toFixed(2)}</span>;
}

/** Pulls its child gently toward the pointer. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className={"inline-block " + (className ?? "")}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Section heading: eyebrow, split-word title and an optional lead. */
export function SectionHead({
  eyebrow,
  title,
  italicFrom,
  lead,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: string;
  italicFrom?: number;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={(center ? "mx-auto text-center items-center " : "") + "flex max-w-3xl flex-col gap-5 " + className}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <h2 className="display text-[clamp(2rem,4.2vw,3.4rem)]">
        <SplitWords text={title} italicFrom={italicFrom} />
      </h2>
      {lead && (
        <Reveal delay={0.15}>
          <p className={"leading-relaxed text-ink-2 " + (center ? "mx-auto max-w-xl" : "max-w-xl")}>{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
