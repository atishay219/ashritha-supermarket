import type { Metadata } from "next";
import Link from "next/link";
import { Info, MapPin, MessageSquareMore } from "lucide-react";
import { CONTACT_HELP_TOPICS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Customer assistance information, help topics for in-store visits, and store directory access for Ashritha Supermarket.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
          <MessageSquareMore className="h-4 w-4" aria-hidden="true" />
          Customer Assistance
        </p>
        <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
          Contact &amp; in-store support
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          Find general guidance for visiting Ashritha Supermarket stores and accessing
          our store directory.
        </p>
      </header>

      <div
        role="note"
        className="mt-8 flex items-start gap-3 rounded-2xl border border-[var(--color-mango)] bg-[var(--color-mango-soft)] p-5 text-sm text-[var(--color-ink)]"
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-leaf)]" aria-hidden="true" />
        <p>
          <strong>Informational Notice:</strong> Verified store telephone numbers,
          official customer support email addresses, and map directions links will be
          published here once supplied by the client. This website does not use an
          online contact or lead-submission form.
        </p>
      </div>

      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold text-[var(--color-ink)]">
          How we can help
        </h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {CONTACT_HELP_TOPICS.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-5"
            >
              <h3 className="text-lg font-bold text-[var(--color-leaf)]">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-leaf-soft)] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[var(--color-ink)]">
          Looking for a neighbourhood store?
        </h2>
        <p className="mt-2 text-base text-[var(--color-ink-muted)]">
          Visit our informational store directory to view sample store entries and
          in-store facilities.
        </p>
        <div className="mt-5">
          <Link
            href="/stores"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Go to Store Directory
          </Link>
        </div>
      </section>
    </div>
  );
}
