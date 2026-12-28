import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="display mt-4 text-6xl">
          This jar is <span className="gold-text italic">empty</span>
        </h1>
        <p className="mt-4 text-ink-2">The page you were looking for isn&apos;t here.</p>
        <Link href="/" className="btn-gold mt-8">
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
