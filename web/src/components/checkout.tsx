"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Lock, MessageCircle, Plus, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { cart, countOf, linesOf, totalOf, useCart } from "@/lib/cart";
import { PRODUCTS, findProduct, money } from "@/lib/data";
import { placeOrder, validate, type Customer } from "@/lib/orders";
import { Confetti } from "./confetti";
import { useUI } from "./providers";
import { Qty } from "./qty";
import { Field } from "./sections/contact";
import { Img } from "./ui/img";
import { EASE, RollingPrice, SplitWords } from "./ui/motion";

const EMPTY: Customer = { customerName: "", customerEmail: "", customerPhone: "", customerLocation: "", specialInstructions: "" };
const REQUIRED: (keyof Customer)[] = ["customerName", "customerEmail", "customerPhone", "customerLocation"];

export function Checkout() {
  const { toast } = useUI();
  const state = useCart();
  const lines = linesOf(state);
  const total = totalOf(state);
  const count = countOf(state);
  const [c, setC] = useState<Customer>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Customer, boolean>>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ orderId: string; waUrl: string } | null>(null);
  const [gotcha, setGotcha] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // ?product=... from the shop or an old link: put one in the bag if it isn't there yet.
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("product");
    const p = findProduct(id);
    if (p && !cart.get()[p.id]) cart.add(p.id);
  }, []);

  const detailsOk = useMemo(() => REQUIRED.every((k) => !validate(k, c[k])), [c]);
  const step = done ? 3 : count === 0 ? 1 : detailsOk ? 3 : 2;

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setC((x) => ({ ...x, [k]: v }));
    if (touched[k]) setErrors((er) => ({ ...er, [k]: validate(k, v) }));
  };
  const blur = (k: keyof Customer) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((er) => ({ ...er, [k]: validate(k, c[k]) }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (gotcha) return;
    if (!count) {
      toast("Please select at least one product to order.", "info");
      return;
    }
    const er: typeof errors = {};
    REQUIRED.forEach((k) => {
      const m = validate(k, c[k]);
      if (m) er[k] = m;
    });
    setErrors(er);
    setTouched({ customerName: true, customerEmail: true, customerPhone: true, customerLocation: true });
    const first = REQUIRED.find((k) => er[k]);
    if (first) {
      toast("Please correct the highlighted fields.", "info");
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    setBusy(true);
    const res = await placeOrder(c, lines, total);
    try {
      sessionStorage.setItem("nwv_last_order", JSON.stringify({ id: res.orderId, wa: res.waUrl }));
    } catch {}
    setBusy(false);
    setDone(res);
    setC(EMPTY);
    cart.clear();
  }

  const steps = ["Choose your shea", "Your details", "Confirm on WhatsApp"];

  return (
    <section className="relative pb-20 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 -z-10 size-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(232,189,85,0.3),transparent)] blur-2xl" />
      <div className="container-x">
        <Link href="/products/" className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-ink-2 transition hover:text-gold-deep">
          <ArrowLeft className="size-4" /> Back to products
        </Link>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">Checkout</span>
            <h1 className="display mt-4 text-[clamp(2.4rem,5vw,4.2rem)]">
              <SplitWords text="Your order" onLoad italicFrom={1} />
            </h1>
          </div>
          {/* steps */}
          <ol className="flex flex-wrap gap-2 xl:flex-nowrap" aria-label="Order steps">
            {steps.map((s, i) => {
              const n = i + 1;
              const state = n < step ? "done" : n === step ? "now" : "next";
              return (
                <li key={s} aria-current={state === "now" ? "step" : undefined} className={"flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 text-sm font-bold transition-all duration-500 " + (state === "now" ? "border-gold bg-gold/15 text-ink" : state === "done" ? "border-leaf/40 bg-leaf/10 text-leaf" : "border-line text-muted")}>
                  <span className={"grid size-7 place-items-center rounded-full text-xs " + (state === "done" ? "bg-leaf text-white" : state === "now" ? "bg-ink text-bg" : "bg-bg-2")}>
                    {state === "done" ? <Check className="size-3.5" /> : n}
                  </span>
                  {s}
                </li>
              );
            })}
          </ol>
        </div>

        <form ref={formRef} onSubmit={submit} noValidate className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div className="flex flex-col gap-8">
            {/* products */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: EASE }} className="card p-4 min-[400px]:p-6 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl font-extrabold">
                <span className="grid size-9 place-items-center rounded-full bg-ink font-sans text-sm text-bg">1</span> Choose your shea
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {PRODUCTS.map((p) => {
                  const q = state[p.id] ?? 0;
                  return (
                    <motion.li layout key={p.id} className={"flex flex-wrap items-center gap-3 rounded-[22px] border p-2.5 transition-colors duration-300 sm:gap-4 sm:p-4 " + (q ? "border-gold bg-gold/[0.07]" : "border-line")}>
                      <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-white sm:size-24">
                        <Img src={p.image} alt={`${p.name}, ${p.size}`} className={"size-full " + (p.family === "whipped" ? "object-contain p-1" : "object-cover")} />
                      </div>
                      <div className="min-w-[7.5rem] flex-1">
                        <p className="text-[0.95rem] font-bold leading-tight sm:text-base">{p.name}</p>
                        <p className="text-sm text-muted">{p.size}</p>
                        <p className="mt-1 font-display text-lg font-extrabold text-gold-deep sm:text-xl">{money(p.price)}</p>
                      </div>
                      <AnimatePresence mode="wait" initial={false}>
                        {q ? (
                          <motion.div key="q" className="ml-auto" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
                            <Qty value={q} onChange={(n) => cart.set(p.id, n)} label={`${p.name} ${p.size}`} />
                          </motion.div>
                        ) : (
                          <motion.button key="a" type="button" style={{ marginLeft: "auto" }} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} onClick={() => cart.add(p.id)} className="btn-dark !px-3.5 !py-2.5 text-sm" aria-label={`Add ${p.name} ${p.size}`}>
                            <Plus className="size-4" /> Add
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>

            {/* details */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3, ease: EASE }} className="card p-4 min-[400px]:p-6 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-2xl font-extrabold">
                <span className="grid size-9 place-items-center rounded-full bg-ink font-sans text-sm text-bg">2</span> Your details
              </h2>
              <input type="text" name="_gotcha" value={gotcha} onChange={(e) => setGotcha(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="customerName" label="Full name" value={c.customerName} onChange={set("customerName")} onBlur={blur("customerName")} error={errors.customerName} autoComplete="name" />
                </div>
                <Field id="customerEmail" label="Email address" type="email" value={c.customerEmail} onChange={set("customerEmail")} onBlur={blur("customerEmail")} error={errors.customerEmail} autoComplete="email" />
                <Field id="customerPhone" label="Phone number" type="tel" value={c.customerPhone} onChange={set("customerPhone")} onBlur={blur("customerPhone")} error={errors.customerPhone} autoComplete="tel" />
                <div className="field-wrap sm:col-span-2">
                  <textarea id="customerLocation" placeholder=" " rows={3} value={c.customerLocation} onChange={set("customerLocation")} onBlur={blur("customerLocation")} aria-invalid={!!errors.customerLocation} aria-describedby={errors.customerLocation ? "customerLocation-err" : undefined} autoComplete="street-address" className="field resize-none" />
                  <label htmlFor="customerLocation" className="field-label">
                    Delivery address (town, area, landmark)
                  </label>
                  {errors.customerLocation && <p id="customerLocation-err" className="mt-1.5 text-sm font-semibold text-[#c2412d]">{errors.customerLocation}</p>}
                </div>
                <div className="field-wrap sm:col-span-2">
                  <textarea id="specialInstructions" placeholder=" " rows={3} value={c.specialInstructions} onChange={set("specialInstructions")} className="field resize-none" />
                  <label htmlFor="specialInstructions" className="field-label">
                    Special instructions (optional)
                  </label>
                </div>
              </div>
            </motion.div>
          </div>

          {/* summary */}
          <motion.aside initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease: EASE }} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[30px] bg-cocoa text-cream shadow-[var(--shadow-lg)]">
              <div className="p-6 sm:p-8">
                <h2 className="font-display text-2xl font-extrabold">Order summary</h2>
                <p className="text-sm text-cream/60">
                  {count} item{count === 1 ? "" : "s"}
                </p>
                <ul className="mt-5 flex flex-col">
                  <AnimatePresence initial={false}>
                    {lines.length === 0 && (
                      <motion.li key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} className="rounded-2xl border border-dashed border-cream/20 p-5 text-center text-sm text-cream/60">
                        No items selected yet. Add a product to get started.
                      </motion.li>
                    )}
                    {lines.map((l) => (
                      <motion.li key={l.product.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20, height: 0 }} className="flex items-center justify-between gap-3 border-b border-cream/10 py-3 text-sm">
                        <span>
                          <span className="font-bold">{l.product.name}</span>
                          <span className="text-cream/60">
                            {" "}
                            · {l.product.size} × {l.quantity}
                          </span>
                        </span>
                        <span className="font-bold tabular-nums">{money(l.subtotal)}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="mt-6 flex items-end justify-between">
                  <span className="text-sm font-semibold text-cream/70">Total</span>
                  <span className="font-display text-4xl font-extrabold tabular-nums text-honey">
                    <span className="mr-1 align-top font-sans text-sm font-bold">GHc</span>
                    <RollingPrice value={total} />
                  </span>
                </div>
                <button type="submit" disabled={busy} className="btn-gold mt-7 w-full !py-[1.1rem] text-base disabled:opacity-70">
                  {busy ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-cocoa/30 border-t-cocoa" /> Processing...
                    </>
                  ) : (
                    <>
                      Place order <ArrowRight className="size-4" />
                    </>
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-cream/55">Next, you&apos;ll confirm delivery and payment with our team on WhatsApp.</p>
              </div>
              <ul className="grid gap-px bg-cream/10 text-xs sm:grid-cols-3">
                {[
                  { i: Lock, t: "Details kept private" },
                  { i: Truck, t: "Delivery within Ghana" },
                  { i: ShieldCheck, t: "100% natural shea" },
                ].map(({ i: Icon, t }) => (
                  <li key={t} className="flex items-center gap-2 bg-cocoa px-5 py-4 text-cream/75">
                    <Icon className="size-4 shrink-0 text-honey" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </form>
      </div>

      <Confetti fire={!!done} />
      <AnimatePresence>
        {done && (
          <motion.div className="fixed inset-0 z-[125] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-cocoa/60 backdrop-blur-md" />
            <motion.div role="dialog" aria-modal="true" aria-labelledby="done-title" initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className="relative w-full max-w-lg rounded-[34px] bg-bg p-8 text-center shadow-2xl sm:p-10">
              <svg viewBox="0 0 80 80" className="mx-auto size-24">
                <motion.circle cx="40" cy="40" r="36" fill="none" stroke="var(--gold)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                <motion.path d="M25 41 L36 52 L56 30" fill="none" stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
              </svg>
              <h2 id="done-title" className="mt-5 font-display text-4xl font-extrabold">
                Thank you!
              </h2>
              <p className="mt-2 text-ink-2">Your order has been recorded. Finish it with our team on WhatsApp to arrange delivery and payment.</p>
              <p className="mx-auto mt-5 w-fit rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm font-bold">{done.orderId}</p>
              <a href={done.waUrl} target="_blank" rel="noopener noreferrer" className="btn mt-7 w-full bg-[#25d366] text-white hover:bg-[#1ebe5b]">
                <MessageCircle className="size-5" /> Continue on WhatsApp
              </a>
              <Link href="/products/" className="btn-ghost mt-3 w-full">
                Back to products
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
