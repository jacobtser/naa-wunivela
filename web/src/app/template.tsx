"use client";
import { motion } from "motion/react";
import { useLayoutEffect } from "react";

/** Each page fades and lifts in when you move between pages. */
export default function Template({ children }: { children: React.ReactNode }) {
  // A new page always starts at the top, unless the link points to a part of it.
  useLayoutEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
