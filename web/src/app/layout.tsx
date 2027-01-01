import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { ChatAssistant } from "@/components/chat-assistant";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { JsonLd, pageMeta, siteSchema } from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  ...pageMeta({ description: SITE.description, path: "/" }),
  applicationName: SITE.name,
  keywords: ["shea butter", "Ghana shea butter", "unrefined shea butter", "whipped shea butter", "pure shea butter", "Naa-Wuni Vela", "Boaterigu", "North East Ghana", "women empowerment"],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  formatDetection: { telephone: false, email: false, address: false },
  referrer: "strict-origin-when-cross-origin",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GH" data-theme="light">
      <body data-theme="light">
        <JsonLd data={siteSchema} />
        <MotionConfig reducedMotion="user">
          <Providers>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
              Skip to content
            </a>
            <Header />
            {children}
            <ChatAssistant />
          </Providers>
        </MotionConfig>
      </body>
    </html>
  );
}
