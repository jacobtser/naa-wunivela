import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FAQ } from "@/lib/data";
import { JsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Call, WhatsApp or write to Naa-Wuni Vela in Boaterigu, North East Ghana, and read how ordering, payment and delivery work.",
  path: "/contact/",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <main id="main">
        <PageHead crumb="Contact" eyebrow="Get in touch" title="Contact" accent="Us" lead="We'd love to hear from you." />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
