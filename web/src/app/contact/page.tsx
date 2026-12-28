import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact | Naa-Wuni Vela Shea Butter",
  description: "Call, WhatsApp or write to Naa-Wuni Vela in Boaterigu, North East Ghana.",
};

export default function ContactPage() {
  return (
    <>
      <main id="main">
        <PageHead crumb="Contact" eyebrow="Get in touch" title="Contact" accent="Us" lead="We'd love to hear from you." />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
