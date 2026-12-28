import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { Shop } from "@/components/sections/shop";

export const metadata: Metadata = {
  title: "Products | Naa-Wuni Vela Shea Butter",
  description: "Pure, unrefined Grade A shea butter and whipped shea in three sizes, made by women in Boaterigu, North East Ghana.",
};

export default function ProductsPage() {
  return (
    <>
      <main id="main">
        <PageHead crumb="Products" eyebrow="Our collection" title="Premium Shea" accent="Products" lead="Deliberately crafted with love, pure and natural." />
        <Shop />
      </main>
      <Footer />
    </>
  );
}
