import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { SITE_IDENTITY } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Ashritha Supermarket, our brand purpose, and our identity as part of Ashritha Group.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
          <Building2 className="h-4 w-4" aria-hidden="true" />
          {SITE_IDENTITY.groupName}
        </p>
        <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
          About {SITE_IDENTITY.brandName}
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          {SITE_IDENTITY.description}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        <section className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">
            Brand purpose &amp; Ashritha Group identity
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Ashritha Supermarket is a neighbourhood grocery retail brand under Ashritha
            Group. Our focus is straightforward: creating welcoming, well-organised local
            stores where households can find fresh produce, everyday staples, dairy,
            snacks, and home care essentials with ease.
          </p>
          <p className="mt-3 text-sm text-[var(--color-ink-muted)]">
            Note: Additional corporate background and mission copy will be published once
            formally approved and supplied by the client.
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream-warm)] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[var(--color-ink)]">
            Departments &amp; in-store experience
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
            Each store is structured around six core departments — Produce, Rice and
            pulses, Dairy, Cooking essentials, Snacks, and Home care — supported by calm
            aisle layouts and attentive in-store service.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/departments"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
            >
              Explore departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/experience"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--color-leaf)] bg-[var(--color-cream)] px-5 py-2.5 text-sm font-semibold text-[var(--color-leaf)] transition-colors hover:bg-[var(--color-leaf-soft)]"
            >
              In-store experience
            </Link>
          </div>
        </section>

        <section className="flex flex-wrap gap-4 border-t border-[var(--color-border)] pt-6 text-sm font-semibold text-[var(--color-leaf)]">
          <Link href="/stores" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
            Store Directory →
          </Link>
          <Link href="/contact" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
            Contact &amp; Support →
          </Link>
          <Link href="/privacy" className="inline-flex min-h-[44px] items-center px-2 hover:underline">
            Privacy Notice →
          </Link>
        </section>
      </div>
    </div>
  );
}
