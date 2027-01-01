import Link from "next/link";
import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { CONTACT } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What the Naa-Wuni Vela website collects when you order, write to us or use the chat, and how to reach us about it.",
  path: "/privacy/",
});

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "When you place an order",
    body: (
      <>
        The Order page asks for your name, phone number, email, delivery address and any notes. When you press the button, these details and your bag are sent to
        our order inbox through Formspree, a form service, and WhatsApp opens with the same order so you can send it to our team. We use them only to confirm,
        deliver and follow up on your order.
      </>
    ),
  },
  {
    title: "When you write to us",
    body: <>The Contact form sends your name, email, optional phone number and message to our inbox through Formspree. We use them only to answer you.</>,
  },
  {
    title: "When you use the chat",
    body: (
      <>
        Your chat messages are sent to our own assistant service, Nikola AI, which passes them to an AI model to write the answer. We don&apos;t keep your chat in a
        database. The conversation stays in your browser tab and is cleared when you close it. Please don&apos;t type card numbers, passwords or other private
        details into the chat.
      </>
    ),
  },
  {
    title: "What stays on your device",
    body: <>Your bag is saved in your own browser so it is still there next time. Clearing your browser data removes it. We use no advertising or tracking cookies.</>,
  },
  {
    title: "Videos and links",
    body: <>Our story video plays from YouTube in privacy-enhanced mode, only when you press play. Links to WhatsApp and social media take you to those services, which have their own privacy rules.</>,
  },
  {
    title: "Your choices",
    body: (
      <>
        You can ask us what we hold about you, or ask us to correct or delete it, by emailing{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-gold-deep underline underline-offset-4">
          {CONTACT.email}
        </a>{" "}
        or calling {CONTACT.phoneDisplay}.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <main id="main">
        <PageHead crumb="Privacy" eyebrow="Your details" title="Privacy" accent="Notice" lead="What this website collects, and why." />
        <section className="pb-16 sm:pb-20">
          <div className="container-x max-w-3xl">
            <div className="card divide-y divide-line p-2 sm:p-4">
              {SECTIONS.map((s) => (
                <div key={s.title} className="p-4 sm:p-5">
                  <h2 className="font-display text-xl font-extrabold">{s.title}</h2>
                  <p className="mt-2 leading-relaxed text-ink-2">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-muted">
              Last updated 1 January 2027. Questions? <Link href="/contact/" className="font-semibold text-gold-deep underline underline-offset-4">Contact us</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
