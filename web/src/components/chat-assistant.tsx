"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type FormEvent } from "react";
import { askAssistant, type Turn } from "@/lib/assistant";
import { Img } from "./ui/img";

const KEY = "nwv_chat_v1";
const WELCOME: Turn = {
  role: "assistant",
  content: "Hello! I'm the Naa-Wuni Vela assistant. Ask me about our shea butter, prices, ordering or delivery.",
};
const SUGGESTIONS = ["What do you sell?", "How do I order?", "Do you deliver?", "Tell me about Naa-Wuni Vela"];

/** Light formatting for answers: line breaks, bullets and **bold**. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i, all) => (
        <Fragment key={i}>
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, k) =>
            part.startsWith("**") && part.endsWith("**") ? <strong key={k}>{part.slice(2, -2)}</strong> : <Fragment key={k}>{part.replace(/^#+\s*/, "").replace(/^\s*[-*]\s+/, "• ")}</Fragment>,
          )}
          {i < all.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([WELCOME]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [unread, setUnread] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  // Keep the conversation while the visitor moves between pages.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (Array.isArray(saved) && saved.length) setTurns(saved);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(turns.slice(-30)));
    } catch {}
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [turns, busy]);
  useEffect(() => {
    if (!open) return;
    setUnread(false);
    setTimeout(() => input.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(message: string) {
    const m = message.trim().slice(0, 1000);
    if (!m || busy) return;
    const history = turns.filter((t) => t !== WELCOME && t.content !== WELCOME.content);
    setTurns((t) => [...t, { role: "user", content: m }]);
    setText("");
    setBusy(true);
    const { answer } = await askAssistant(m, history);
    setTurns((t) => [...t, { role: "assistant", content: answer }]);
    setBusy(false);
    if (!open) setUnread(true);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close the chat assistant" : "Chat with the Naa-Wuni Vela assistant"}
        aria-expanded={open}
        aria-controls="nwv-chat"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.2 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[85] grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#f3d98c] via-gold to-gold-deep text-cocoa shadow-[0_14px_34px_-10px_rgba(159,122,34,0.9)] sm:bottom-6 sm:right-6 sm:size-[60px]"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:2.6s]" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "chat"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} className="relative">
            {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
          </motion.span>
        </AnimatePresence>
        {unread && !open && <span className="absolute right-0.5 top-0.5 size-3.5 rounded-full border-2 border-bg bg-ember" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="nwv-chat"
            role="dialog"
            aria-label="Naa-Wuni Vela assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-3 bottom-[88px] z-[85] flex max-h-[min(640px,calc(100svh-120px))] flex-col overflow-hidden rounded-[26px] border border-line bg-surface shadow-[0_30px_80px_-24px_rgba(36,22,13,0.55)] sm:inset-x-auto sm:bottom-[100px] sm:right-6 sm:w-[390px]"
          >
            <header className="flex items-center gap-3 bg-cocoa px-4 py-3.5 text-cream">
              <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-gold">
                <Img src="/images/logo-emblem.webp" alt="" className="size-full object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-extrabold leading-tight">Naa-Wuni Vela assistant</p>
                <p className="flex items-center gap-1.5 text-xs text-cream/65">
                  <span className="size-1.5 rounded-full bg-[#6fd36a]" /> Online · usually replies in seconds
                </p>
              </div>
              <button
                onClick={() => setTurns([WELCOME])}
                aria-label="Start a new conversation"
                className="grid size-9 place-items-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream"
              >
                <RotateCcw className="size-4" />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close the chat" className="grid size-9 place-items-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream">
                <X className="size-5" />
              </button>
            </header>

            <div ref={list} className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain bg-bg px-4 py-4" aria-live="polite">
              {turns.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={"max-w-[86%] rounded-[20px] px-4 py-2.5 text-[0.93rem] leading-relaxed " + (t.role === "user" ? "self-end rounded-br-md bg-gradient-to-br from-gold to-gold-deep text-cocoa" : "self-start rounded-bl-md border border-line bg-surface text-ink")}
                >
                  <Rich text={t.content} />
                </motion.div>
              ))}
              {busy && (
                <div className="flex items-center gap-1 self-start rounded-[20px] rounded-bl-md border border-line bg-surface px-4 py-3.5" aria-label="The assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} className="size-2 rounded-full bg-gold-deep" animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />
                  ))}
                </div>
              )}
              {turns.length === 1 && !busy && (
                <div className="mt-1 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => send(s)} className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-surface px-3 py-1.5 text-xs font-semibold text-gold-deep transition hover:bg-gold hover:text-cocoa">
                      <Sparkles className="size-3" /> {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={submit} className="flex items-end gap-2 border-t border-line bg-surface p-3">
              <textarea
                ref={input}
                rows={1}
                value={text}
                maxLength={1000}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(text);
                  }
                }}
                placeholder="Ask about our shea butter..."
                aria-label="Your message"
                className="max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl border border-line bg-bg px-4 py-2.5 text-[0.93rem] text-ink outline-none transition focus:border-gold focus:shadow-[0_0_0_4px_rgba(201,168,76,0.18)]"
              />
              <button type="submit" disabled={!text.trim() || busy} aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-full bg-cocoa text-cream transition hover:bg-gold hover:text-cocoa disabled:opacity-40">
                <Send className="size-[18px]" />
              </button>
            </form>
            <p className="bg-surface pb-2 text-center text-[0.65rem] text-muted">Powered by Nikola AI · answers can be wrong, so check prices at checkout</p>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
