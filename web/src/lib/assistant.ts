/* The chat assistant talks to the Kwēnɔ̄kĩ́ AI API (Nikola AI). If the API can't be
   reached, simple built-in answers keep it useful. */
import { CONTACT, PRODUCTS, money } from "./data";

export type Turn = { role: "user" | "assistant"; content: string };

const ENDPOINTS = (
  process.env.NEXT_PUBLIC_CHAT_API ||
  "https://api.35-177-85-141.sslip.io/api/naawuni/chat,https://dangme-legacy-api.onrender.com/api/naawuni/chat"
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

export async function askAssistant(message: string, history: Turn[]): Promise<{ answer: string; live: boolean }> {
  for (const url of ENDPOINTS) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 35000);
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: history.slice(-8) }),
        signal: ctl.signal,
      });
      if (r.status === 429) return { answer: "You're sending messages quickly. Please wait a moment and try again.", live: true };
      if (r.ok) {
        const j = (await r.json()) as { success?: boolean; answer?: string };
        if (j.success && j.answer) return { answer: j.answer, live: true };
      }
    } catch {
      /* try the next address */
    } finally {
      clearTimeout(timer);
    }
  }
  return { answer: fallback(message), live: false };
}

const pure = PRODUCTS.find((p) => p.family === "pure")!;
const whipped = PRODUCTS.filter((p) => p.family === "whipped");
const priceList = [`${pure.name} (${pure.size}): ${money(pure.price)}`, ...whipped.map((p) => `Whipped Shea Butter (${p.size.toLowerCase()} jar): ${money(p.price)}`)]
  .map((l) => `• ${l}`)
  .join("\n");

const RULES: { words: string[]; answer: string }[] = [
  { words: ["price", "cost", "how much", "product", "sell", "ghc", "buy", "shop"], answer: `Here are our products:\n${priceList}\n\nYou can add them to your bag on the Products page.` },
  { words: ["whipped"], answer: `Whipped Shea Butter comes in three jars:\n${whipped.map((p) => `• ${p.size}: ${money(p.price)}`).join("\n")}\nIt's natural shea butter, or with essential oils.` },
  { words: ["pure", "unrefined", "4kg", "tub", "grade"], answer: `Our Pure Shea Butter (4kg tub) is 100% natural, unrefined, Grade A shea with no additives, for skin and hair care. It costs ${money(pure.price)}.` },
  { words: ["order", "purchase", "checkout"], answer: "Add what you'd like to your bag, then open the Order page, fill in your details and press Place order. Our team then confirms delivery and payment with you on WhatsApp." },
  { words: ["deliver", "shipping", "ship"], answer: `We deliver within Ghana. Our team confirms the delivery details and cost on WhatsApp at ${CONTACT.phoneDisplay}.` },
  { words: ["pay", "momo", "mobile money"], answer: `Payment is confirmed with our team on WhatsApp after you place your order. You can reach them at ${CONTACT.phoneDisplay}.` },
  { words: ["contact", "phone", "call", "email", "whatsapp", "reach", "location", "where"], answer: `You can reach us on ${CONTACT.phoneDisplay} (call or WhatsApp, ${CONTACT.hours}) or at ${CONTACT.email}. We're in ${CONTACT.location}, ${CONTACT.region}.` },
  { words: ["soap"], answer: "Shea soap isn't available at the moment. Our pure and whipped shea butter are ready to order." },
  { words: ["story", "founder", "stephen", "about", "meaning", "history"], answer: "Naa-Wuni Vela means \"God is Good\". Stephen Andrews Dobia founded it in 2023 to empower rural women in the Bunkpurugu-Nakpanduri District through sustainable shea butter production. Read more on the About page." },
  { words: ["impact", "women", "community", "borehole", "water"], answer: "Our goals are to empower 50 women, plant 1,000 trees, create 25 jobs and train 50 young people. We also repaired a borehole so Boaterigu has clean water." },
  { words: ["team"], answer: "Our team is led by founder and CEO Stephen Andrews Dobia. You can meet everyone under Our Team on the About page." },
  { words: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"], answer: "Hello! I can help with our shea butter, prices, ordering and delivery. What would you like to know?" },
  { words: ["thank"], answer: "You're welcome! God is good, and so is our shea." },
];

function fallback(message: string): string {
  const q = ` ${message.toLowerCase().replace(/[^a-z0-9\s]/g, " ")} `;
  const hit = RULES.find((r) => r.words.some((w) => q.includes(` ${w}`)));
  return (
    hit?.answer ??
    `I couldn't reach our assistant just now. For anything else, WhatsApp us on ${CONTACT.phoneDisplay} or use the Contact page.`
  );
}
