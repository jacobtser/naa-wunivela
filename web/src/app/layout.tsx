import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { BASE } from "@/lib/asset";
import { CONFIG } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://naa-wunivela-next.onrender.com"),
  title: "Naa-Wuni Vela | Premium Natural Shea Butter from North East Ghana",
  description:
    "Premium natural shea butter made by women in Boaterigu, North East Ghana. Pure and whipped shea, raw and unrefined, crafted with love. Order on WhatsApp.",
  keywords: ["shea butter", "Ghana", "unrefined shea", "whipped shea butter", "Naa-Wuni Vela", "Boaterigu", "women empowerment"],
  authors: [{ name: "Naa-Wuni Vela Team" }],
  openGraph: {
    title: "Naa-Wuni Vela | God Is Good & So Is Our Shea",
    description: "Premium natural shea butter made by women in Boaterigu, North East Ghana.",
    images: [{ url: `${BASE}/og.jpg`, width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fbf7ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        {/* The chat assistant from the old site uses Font Awesome icons. */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        <link rel="stylesheet" href={`${BASE}/assistant/assistant.css`} />
      </head>
      <body data-theme="light">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
            Skip to content
          </a>
          <Header />
          {children}
        </Providers>
        <Script src={`${BASE}/assistant/ai-assistant.js`} strategy="lazyOnload" />
        <Script id="tawk" strategy="lazyOnload">
          {`var Tawk_API=Tawk_API||{},Tawk_LoadStart=new Date();(function(){var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];s1.async=true;s1.src='${CONFIG.tawk}';s1.charset='UTF-8';s1.setAttribute('crossorigin','*');s0.parentNode.insertBefore(s1,s0);})();`}
        </Script>
      </body>
    </html>
  );
}
