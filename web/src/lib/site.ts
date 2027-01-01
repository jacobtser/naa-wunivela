/**
 * One place for the site's address. Change the domain with the SITE_URL build
 * setting (see README); every link, the sitemap and the sharing cards follow it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://jacobtser.github.io/naa-wunivela").replace(/\/+$/, "");

export const SITE = {
  name: "Naa-Wuni Vela",
  legalName: "Naa-Wuni Vela Shea Empowering Project",
  tagline: "God Is Good & So Is Our Shea",
  description:
    "Premium natural shea butter made by women in Boaterigu, North East Ghana. Pure, unrefined Grade A shea and whipped shea, ordered online and confirmed on WhatsApp.",
  locale: "en_GH",
  themeColor: "#fbf7ef",
} as const;

/** Full address of a page, for canonical links, the sitemap and structured data. */
export const absolute = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
