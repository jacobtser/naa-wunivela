import type { Metadata } from "next";
import { CONTACT, FAMILIES, PRODUCTS } from "./data";
import { SITE, SITE_URL, absolute } from "./site";

/** Title, description, canonical link and sharing card for one page. */
export function pageMeta({ title, description, path, image = "/og.jpg" }: { title?: string; description: string; path: string; image?: string }): Metadata {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | Premium Natural Shea Butter from North East Ghana`;
  const img = absolute(image);
  return {
    title: full,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: SITE.locale,
      url: absolute(path),
      title: full,
      description,
      images: [{ url: img, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [img] },
  };
}

const org = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#business`,
  name: SITE.name,
  alternateName: SITE.legalName,
  url: `${SITE_URL}/`,
  logo: absolute("/images/logo-emblem.webp"),
  image: absolute("/og.jpg"),
  description: SITE.description,
  slogan: SITE.tagline,
  email: CONTACT.email,
  telephone: "+233556559201",
  priceRange: "GHS 25 to GHS 250",
  currenciesAccepted: "GHS",
  paymentAccepted: "Mobile money",
  areaServed: { "@type": "Country", name: "Ghana" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Boaterigu",
    addressRegion: "North East Region",
    addressCountry: "GH",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ],
  founder: { "@type": "Person", name: "Stephen Andrews Dobia" },
};

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [org, { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE.name, publisher: { "@id": `${SITE_URL}/#business` }, inLanguage: "en" }],
};

export function productSchema(slug: string) {
  const f = FAMILIES.find((x) => x.slug === slug)!;
  const sizes = PRODUCTS.filter((p) => p.family === f.family);
  const url = absolute(`/products/${f.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: f.name,
    description: f.intro,
    url,
    image: f.gallery.map((g) => absolute(g.src)),
    brand: { "@type": "Brand", name: SITE.name },
    countryOfOrigin: "GH",
    offers: sizes.map((p) => ({
      "@type": "Offer",
      name: `${f.name}, ${p.size}`,
      sku: p.id,
      price: p.price.toFixed(2),
      priceCurrency: "GHS",
      availability: "https://schema.org/InStock",
      url: `${url}?size=${p.id}`,
      seller: { "@id": `${SITE_URL}/#business` },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
  };
}

export function JsonLd({ data }: { data: object }) {
  // JSON inside a script tag: escape "<" so no text can close the tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
