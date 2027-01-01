import type { MetadataRoute } from "next";
import { FAMILIES } from "@/lib/data";
import { absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/products/", priority: 0.9 },
    ...FAMILIES.map((f) => ({ path: `/products/${f.slug}/`, priority: 0.9 })),
    { path: "/about/", priority: 0.7 },
    { path: "/contact/", priority: 0.7 },
    { path: "/order/", priority: 0.6 },
    { path: "/privacy/", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: absolute(p.path), lastModified: now, changeFrequency: "monthly", priority: p.priority }));
}
