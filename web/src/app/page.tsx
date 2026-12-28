import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Providers } from "@/components/providers";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Ribbons } from "@/components/sections/ribbons";
import { Shop } from "@/components/sections/shop";
import { Voices } from "@/components/sections/voices";

export default function Home() {
  return (
    <Providers>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ribbons />
        <Shop />
        <About />
        <Voices />
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
