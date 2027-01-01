import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/footer";
import { FAMILIES } from "@/lib/data";
import { PAGES } from "@/lib/nav";

export default function NotFound() {
  return (
    <>
      <main id="main" className="grid min-h-[80svh] place-items-center px-6 pb-16 pt-32 text-center">
        <div className="max-w-xl">
          <p className="eyebrow justify-center">Page not found</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,8vw,4.5rem)]">
            This jar is <span className="gold-text italic">empty</span>
          </h1>
          <p className="mt-4 text-lg text-ink-2">The page you were looking for isn&apos;t here. It may have moved when the site was updated.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/products/" className="btn-gold w-full sm:w-auto">
              Shop shea butter <ArrowRight className="size-4" />
            </Link>
            <Link href="/" className="btn-ghost w-full sm:w-auto">
              Home page
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-2 text-sm">
            {[...PAGES.slice(1), ...FAMILIES.map((f) => ({ href: `/products/${f.slug}/`, label: f.name }))].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="chip !px-4 !py-2 transition hover:border-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
