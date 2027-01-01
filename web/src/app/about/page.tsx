import { Footer } from "@/components/footer";
import { PageHead } from "@/components/page-head";
import { About } from "@/components/sections/about";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About us",
  description: "The story, team, impact and supporters of the Naa-Wuni Vela Shea Empowering Project in Boaterigu, North East Ghana.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <PageHead crumb="About" eyebrow="Our essence" title="About" accent="Naa-Wuni Vela" lead="Discover our journey, team, and impact." />
        <About />
      </main>
      <Footer />
    </>
  );
}
