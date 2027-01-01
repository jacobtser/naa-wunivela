import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { Shop } from "@/components/sections/shop";
import { PRODUCTS } from "@/lib/data";
import { JsonLd, pageMeta } from "@/lib/seo";
import { absolute } from "@/lib/site";
import { productPath } from "@/lib/data";

export const metadata = pageMeta({
  title: "Shop shea butter",
  description: "Pure, unrefined Grade A shea butter and whipped shea in three sizes, made by women in Boaterigu, North East Ghana. From GHc 25.",
  path: "/products/",
});

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: `${p.name}, ${p.size}`, url: absolute(`${productPath(p)}?size=${p.id}`) })),
};

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={listSchema} />
      <main id="main">
        <PageHead crumb="Products" eyebrow="Our collection" title="Premium Shea" accent="Products" lead="Deliberately crafted with love, pure and natural." />
        <Shop />
      </main>
      <Footer />
    </>
  );
}
