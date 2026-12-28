"use client";
import { motion } from "motion/react";
import { ArrowUp, Heart } from "lucide-react";
import Link from "next/link";
import { BASE } from "@/lib/asset";
import { CONTACT, PRODUCTS } from "@/lib/data";
import { useUI } from "./providers";
import { Img } from "./ui/img";

export function Footer({ home = true }: { home?: boolean }) {
  const { lenis } = useUI();
  const h = (id: string) => (home ? `#${id}` : `${BASE}/#${id}`);
  return (
    <footer className="relative overflow-hidden bg-cocoa pt-14 text-cream">
      <div className="container-x">
        <div className="grid gap-12 border-b border-cream/10 pb-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-full bg-cream">
                <Img src="/images/logo-mark.webp" alt="" className="h-11 w-auto" />
              </span>
              <span className="font-display text-2xl font-extrabold">
                Naa-Wuni <span className="gold-text italic">Vela</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs leading-relaxed text-cream/70">Premium natural shea butter, made by women in Boaterigu, North East Ghana.</p>
            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-gold mt-7 !py-3 text-sm">
              Order on WhatsApp
            </a>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-honey">Explore</h4>
            <ul className="mt-5 flex flex-col gap-3 text-cream/80">
              {[
                ["home", "Home"],
                ["shop", "Shop"],
                ["about", "About us"],
                ["reviews", "Reviews"],
                ["contact", "Contact"],
              ].map(([id, l]) => (
                <li key={id}>
                  <a href={h(id)} className="transition hover:text-honey">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-honey">Our products</h4>
            <ul className="mt-5 flex flex-col gap-3 text-cream/80">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/order/?product=${p.id}`} className="transition hover:text-honey">
                    {p.family === "pure" ? "Pure Shea Butter (4kg)" : `Whipped Shea, ${p.size.toLowerCase()}`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-honey">Contact</h4>
            <ul className="mt-5 flex flex-col gap-3 text-cream/80">
              <li>{CONTACT.location}, Ghana</li>
              <li>
                <a href={CONTACT.phoneHref} className="transition hover:text-honey">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="break-all transition hover:text-honey">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <motion.p
          aria-hidden
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="select-none whitespace-nowrap pt-6 text-center font-display text-[clamp(2.6rem,11vw,9rem)] font-extrabold italic leading-[0.85] tracking-tight"
        >
          <span className="gold-text">Naa-Wuni Vela</span>
        </motion.p>

        <div className="flex flex-col items-center justify-between gap-4 py-6 text-sm text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Naa-Wuni Vela. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted with <Heart className="size-4 fill-ember text-ember" /> by The Developers Team
          </p>
          <button
            onClick={() => {
              const l = lenis();
              l ? l.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="grid size-12 place-items-center rounded-full border border-honey/40 text-honey transition hover:-translate-y-1 hover:bg-honey hover:text-cocoa"
            aria-label="Back to top"
          >
            <ArrowUp className="size-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
