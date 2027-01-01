import { Checkout } from "@/components/checkout";
import { Footer } from "@/components/footer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Order",
  description: "Order pure and whipped shea butter from Naa-Wuni Vela. Choose your products, add your details and confirm with our team on WhatsApp.",
  path: "/order/",
});

export default function OrderPage() {
  return (
    <>
      <main id="main">
        <Checkout />
      </main>
      <Footer />
    </>
  );
}
