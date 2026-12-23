import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="rounded-full bg-[var(--color-tomato-soft)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-tomato)]">
        Page Not Found · 404
      </p>
      <h1 className="mt-4 text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
        We couldn&apos;t find that aisle
      </h1>
      <p className="mt-3 max-w-md text-base text-[var(--color-ink-muted)]">
        The page you requested is not available. You can return to our homepage or
        explore our store directory.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/stores"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--color-leaf)] bg-[var(--color-cream)] px-5 py-2.5 text-sm font-semibold text-[var(--color-leaf)] transition-colors hover:bg-[var(--color-leaf-soft)]"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Find a store
        </Link>
      </div>
    </div>
  );
}
