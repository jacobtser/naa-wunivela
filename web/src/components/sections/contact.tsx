"use client";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Lock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/data";
import { sendMessage } from "@/lib/orders";
import { useUI } from "../providers";
import { Reveal, SectionHead } from "../ui/motion";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function check(f: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address";
  if (f.message.trim().length < 10) e.message = "Please write a little more (10 characters or more)";
  return e;
}

export function Contact() {
  const { toast, lenis } = useUI();
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "", _gotcha: "" });
  const [subject, setSubject] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const msgRef = useRef<HTMLTextAreaElement>(null);

  // Other sections can prefill the form ("Share your story", "Become a supporter", soap launch).
  useEffect(() => {
    const on = (ev: Event) => {
      const d = (ev as CustomEvent<{ subject: string; message: string }>).detail;
      setSubject(d.subject);
      setF((x) => ({ ...x, message: d.message }));
      setState("idle");
      const el = document.getElementById("contact");
      const l = lenis();
      if (el) l ? l.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => msgRef.current?.focus({ preventScroll: true }), 900);
    };
    window.addEventListener("nwv:prefill", on);
    if (new URLSearchParams(location.search).get("success") === "true") setState("sent");
    return () => window.removeEventListener("nwv:prefill", on);
  }, [lenis]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = k === "message" ? e.target.value.slice(0, 500) : e.target.value;
    setF((x) => ({ ...x, [k]: v }));
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (f._gotcha) return;
    const er = check(f);
    setErrors(er);
    if (Object.keys(er).length) {
      toast("Please check the highlighted fields", "info");
      return;
    }
    setState("sending");
    const ok = await sendMessage({
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      message: f.message.trim(),
      _subject: subject ? `${subject} (from the website)` : "New message from the Naa-Wuni Vela website",
    });
    if (ok) {
      setState("sent");
      setF({ name: "", email: "", phone: "", message: "", _gotcha: "" });
      setSubject("");
    } else {
      setState("idle");
      toast("Sorry, that didn't send. Please try again or WhatsApp us.", "info");
    }
  }

  const items = [
    { icon: MapPin, label: "Our location", value: CONTACT.location, sub: CONTACT.region },
    { icon: Phone, label: "Phone number", value: CONTACT.phoneDisplay, sub: `Available ${CONTACT.hours}`, href: CONTACT.phoneHref },
    { icon: Mail, label: "Email address", value: CONTACT.email, sub: "Response within 24 hours", href: `mailto:${CONTACT.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", sub: "Fastest way to order", href: `https://wa.me/${CONTACT.whatsapp}` },
  ];

  return (
    <section id="contact" className="bg-bg-2 py-16 sm:py-20">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <SectionHead eyebrow="Get in touch" title="Let's talk shea" italicFrom={1} lead="We'd love to hear from you, whether it is an order, a partnership or your story." />
          <ul className="mt-8 flex flex-col gap-2.5">
            {items.map((it, i) => {
              const Inner = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-deep transition group-hover:bg-gold group-hover:text-cocoa">
                    <it.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted">{it.label}</span>
                    <span className="block break-words font-bold text-ink">{it.value}</span>
                    <span className="block text-sm text-muted">{it.sub}</span>
                  </span>
                  {it.href && <ArrowRight className="ml-auto size-5 shrink-0 -translate-x-2 text-gold-deep opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />}
                </>
              );
              return (
                <Reveal as="li" key={it.label} delay={i * 0.06} x={-20} y={0}>
                  {it.href ? (
                    <a href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 rounded-[20px] border border-line bg-surface p-3.5 transition hover:border-gold hover:shadow-[var(--shadow)]">
                      {Inner}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 rounded-[20px] border border-line bg-surface p-3.5">{Inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal y={40} className="self-start">
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {state === "sent" ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                  <svg viewBox="0 0 80 80" className="size-24">
                    <motion.circle cx="40" cy="40" r="36" fill="none" stroke="var(--gold)" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                    <motion.path d="M25 41 L36 52 L56 30" fill="none" stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
                  </svg>
                  <h3 className="mt-6 font-display text-3xl font-extrabold">Message sent</h3>
                  <p className="mt-2 text-ink-2">Thank you. We&apos;ll get back to you within 24 hours.</p>
                  <button onClick={() => setState("idle")} className="btn-ghost mt-8">
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
                  <div>
                    <h3 className="font-display text-3xl font-extrabold">Send us a message</h3>
                    <p className="mt-1 text-ink-2">Fill out the form below and we&apos;ll respond promptly.</p>
                    {subject && (
                      <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-deep">
                        <Check className="size-3.5" /> {subject}
                      </p>
                    )}
                  </div>
                  <input type="text" name="_gotcha" value={f._gotcha} onChange={set("_gotcha")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  <Field id="c-name" label="Your full name" value={f.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="c-email" label="Email address" type="email" value={f.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                    <Field id="c-phone" label="Phone number (optional)" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
                  </div>
                  <div className="field-wrap">
                    <textarea
                      ref={msgRef}
                      id="c-message"
                      placeholder=" "
                      rows={4}
                      value={f.message}
                      onChange={set("message")}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "c-message-err" : undefined}
                      className="field resize-none"
                    />
                    <label htmlFor="c-message" className="field-label">
                      Your message
                    </label>
                    <span className={"absolute bottom-3 right-4 text-xs tabular-nums " + (f.message.length > 450 ? "text-ember" : "text-muted")}>{f.message.length} / 500</span>
                    {errors.message && <p id="c-message-err" className="mt-1.5 text-sm font-semibold text-[#c2412d]">{errors.message}</p>}
                  </div>
                  <div className="mt-2 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <Lock className="size-4" /> Your information is secure and private
                    </p>
                    <button type="submit" disabled={state === "sending"} className="btn-gold w-full sm:w-auto disabled:opacity-70">
                      {state === "sending" ? (
                        <>
                          <span className="size-4 animate-spin rounded-full border-2 border-cocoa/30 border-t-cocoa" /> Sending...
                        </>
                      ) : (
                        <>
                          Send message <ArrowRight className="size-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Field({
  id,
  label,
  error,
  type = "text",
  ...rest
}: { id: string; label: string; error?: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field-wrap">
      <motion.input
        id={id}
        type={type}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        animate={error ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="field"
        {...(rest as object)}
      />
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-[#c2412d]">
          {error}
        </p>
      )}
    </div>
  );
}
