export const PAGES = [
  { href: "/", label: "Home", blurb: "Back to the start" },
  { href: "/products/", label: "Products", blurb: "Pure and whipped shea" },
  { href: "/about/", label: "About", blurb: "Our story, team and impact" },
  { href: "/contact/", label: "Contact", blurb: "Call, WhatsApp or write to us" },
] as const;

/** The old single-page site used #products, #about and #contact links. */
export const OLD_HASHES: Record<string, string> = {
  "#products": "/products/",
  "#shop": "/products/",
  "#about": "/about/",
  "#reviews": "/about/",
  "#contact": "/contact/",
};

/** "/about/" and "/about" are the same page. */
export const samePage = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
