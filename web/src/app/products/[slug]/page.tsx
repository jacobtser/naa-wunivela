import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { ProductDetail } from "@/components/product-detail";
import { FAMILIES, sizesOf } from "@/lib/data";
import { JsonLd, breadcrumbSchema, pageMeta, productSchema } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => FAMILIES.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = FAMILIES.find((x) => x.slug === slug);
  if (!f) return {};
  const prices = sizesOf(f.family).map((p) => p.price);
  const from = Math.min(...prices);
  return pageMeta({
    title: `${f.name} from Ghana`,
    description: `${f.intro} From GHc ${from.toFixed(2)}. Order online and confirm on WhatsApp.`,
    path: `/products/${f.slug}/`,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = FAMILIES.find((x) => x.slug === slug);
  if (!f) notFound();
  return (
    <>
      <JsonLd data={productSchema(f.slug)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products/" }, { name: f.name, path: `/products/${f.slug}/` }])} />
      <main id="main">
        <ProductDetail slug={f.slug} />
      </main>
      <Footer />
    </>
  );
}
