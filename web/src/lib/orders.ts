import { CONFIG, CONTACT } from "./data";
import type { CartLine } from "./cart";

export interface Customer {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerLocation: string;
  specialInstructions: string;
}

/** Same rules as the original order page. Returns an error message, or "" when valid. */
export function validate(field: keyof Customer, raw: string): string {
  const v = raw.trim();
  switch (field) {
    case "customerName":
      if (!v) return "Full name is required";
      if (v.length < 2) return "Name must be at least 2 characters";
      return "";
    case "customerEmail":
      if (!v) return "Email address is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please enter a valid email address";
      return "";
    case "customerPhone": {
      const c = v.replace(/[\s\-()]/g, "");
      if (!v) return "Phone number is required";
      if (c.length < 9) return "Phone number must be at least 9 digits";
      if (!/^(\+?233|\+?1|0)[0-9]{7,15}$/.test(c))
        return "Please enter a valid phone number (e.g., +233XXXXXXXXX or 0XXXXXXXXX)";
      return "";
    }
    case "customerLocation":
      if (!v) return "Delivery address is required";
      if (v.length < 10) return "Please provide a detailed delivery address";
      return "";
    default:
      return "";
  }
}

export function makeOrderId(d = new Date()): string {
  const day = d.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "X");
  return `NV-${day}-${rand}`;
}

export function itemsText(lines: CartLine[]): string {
  return lines
    .map((l) => `- ${l.product.orderName} (x${l.quantity}) - GHc ${l.subtotal.toFixed(2)}`)
    .join("\n");
}

/** Records the order with Formspree (same JSON the business already receives), then builds the WhatsApp link. */
export async function placeOrder(c: Customer, lines: CartLine[], total: number) {
  const items = itemsText(lines);
  const orderId = makeOrderId();
  const special = c.specialInstructions.trim() || "None";
  const payload = {
    orderId,
    customerName: c.customerName.trim(),
    customerEmail: c.customerEmail.trim(),
    customerPhone: c.customerPhone.trim(),
    customerLocation: c.customerLocation.trim(),
    specialInstructions: special,
    items,
    totalAmount: `GHc ${total.toFixed(2)}`,
    _subject: `New Order from ${c.customerName.trim()}`,
  };
  try {
    await fetch(CONFIG.formspree, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    // Carry on to WhatsApp even if the email record fails, as the old site did.
    console.warn("Formspree submission failed, continuing to WhatsApp:", err);
  }
  const wa =
    `*NEW ORDER - NAA-WUNI VELA*\n\n` +
    `*Order ID:* ${orderId}\n` +
    `*Name:* ${payload.customerName}\n` +
    `*Phone:* ${payload.customerPhone}\n` +
    `*Location:* ${payload.customerLocation}\n\n` +
    `*Items Ordered:*\n${items}\n\n` +
    `*Total Amount:* GHc ${total.toFixed(2)}\n\n` +
    `*Instructions:* ${special}`;
  return { orderId, waUrl: `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(wa)}` };
}

/** Contact form: posts the same fields as the old form to the same Formspree form. */
export async function sendMessage(data: Record<string, string>): Promise<boolean> {
  const fd = new FormData();
  Object.entries(data).forEach(([k, v]) => fd.append(k, v));
  try {
    const res = await fetch(CONFIG.formspree, { method: "POST", body: fd, headers: { Accept: "application/json" } });
    return res.ok;
  } catch {
    return false;
  }
}
