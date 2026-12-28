"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkle } from "lucide-react";
import { useRef } from "react";

const A = ["Unrefined", "Grade A", "No additives", "Women-made", "God is good", "North East Ghana", "Fair trade", "Made with love"];

function Row({ words, dark, reverse }: { words: string[]; dark?: boolean; reverse?: boolean }) {
  const items = [...words, ...words, ...words, ...words];
  return (
    <div className={"flex w-max " + (reverse ? "[animation-direction:reverse]" : "") + " animate-marquee"}>
      {items.map((w, i) => (
        <span key={i} className={"flex items-center gap-6 px-6 font-display text-[clamp(1.1rem,1.8vw,1.5rem)] font-extrabold italic " + (dark ? "text-cream" : "text-cocoa")}>
          {w}
          <Sparkle className={"size-5 shrink-0 " + (dark ? "fill-honey text-honey" : "fill-cocoa text-cocoa")} />
        </span>
      ))}
    </div>
  );
}

/** Two crossing ribbons that slide sideways as the page scrolls. */
export function Ribbons() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["2%", "-6%"]);
    return (
    <div ref={ref} aria-hidden className="relative z-10 overflow-hidden py-6">
      <motion.div style={{ x: x1 }} className="-ml-[10vw] w-[120vw] -rotate-[1.5deg] bg-cocoa py-3 shadow-xl">
        <Row words={A} dark />
      </motion.div>
    </div>
  );
}
