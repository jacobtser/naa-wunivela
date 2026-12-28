import type { Metadata } from "next";
import { Checkout } from "@/components/checkout";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "Order | Naa-Wuni Vela Shea Butter",
  description: "Order pure and whipped shea butter from Naa-Wuni Vela. Choose your products, add your details and confirm with our team on WhatsApp.",
};

export default function OrderPage() {
  return (
    <Providers>
      <Header home={false} />
      <main id="main">
        <Checkout />
      </main>
      <Footer home={false} />
    </Providers>
  );
}
