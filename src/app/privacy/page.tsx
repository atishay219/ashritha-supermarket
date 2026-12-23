import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Informational privacy notice for the static Ashritha Supermarket corporate brand website.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-mango-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-leaf)]" aria-hidden="true" />
            Draft — Pending Client Approval
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
          Privacy Notice
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          This draft notice explains how this informational Ashritha Supermarket website
          operates.
        </p>
      </header>

      <div className="mt-10 space-y-6">
        <section className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-6">
          <h2 className="text-xl font-bold text-[var(--color-ink)]">
            1. Purely informational static website
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-muted)]">
            This website is a static, editorial brand presence for Ashritha Supermarket
            (part of Ashritha Group). It does not provide user accounts, online ordering,
            checkout, or contact submission forms.
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-6">
          <h2 className="text-xl font-bold text-[var(--color-ink)]">
            2. No personal information collected or transmitted
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-muted)]">
            We do not collect, store, or transmit personal information through this
            website. Search and area filters in the Store Directory run solely in memory
            inside your browser while you view the page.
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-6">
          <h2 className="text-xl font-bold text-[var(--color-ink)]">
            3. No tracking, analytics, or local storage persistence
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--color-ink-muted)]">
            This website does not use third-party analytics, advertising trackers,
            cookies for profiling, or browser local storage for shopping lists or user
            preferences.
          </p>
        </section>
      </div>

      <div className="mt-10 border-t border-[var(--color-border)] pt-6">
        <Link
          href="/about"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--color-leaf)] hover:underline"
        >
          ← Back to About Ashritha Supermarket
        </Link>
      </div>
    </div>
  );
}
