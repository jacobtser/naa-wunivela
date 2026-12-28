import type { Metadata, Viewport } from "next";
import { ChatAssistant } from "@/components/chat-assistant";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { BASE } from "@/lib/asset";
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
      <body data-theme="light">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
            Skip to content
          </a>
          <Header />
          {children}
          <ChatAssistant />
        </Providers>
      </body>
    </html>
  );
}
