"use client";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { CONFIG } from "@/lib/data";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const t = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    document.body.dataset.theme = t; // the chat assistant follows the body's theme
    setDark(t === "dark");
  }, []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    const t = next ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    document.body.dataset.theme = t;
    try {
      localStorage.setItem(CONFIG.themeKey, t);
    } catch {}
  };
  return (
    <button
      onClick={flip}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative grid size-11 place-items-center overflow-hidden rounded-full text-ink transition-colors hover:bg-gold/15"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "sun" : "moon"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {dark ? <Sun className="size-[19px]" /> : <Moon className="size-[19px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
