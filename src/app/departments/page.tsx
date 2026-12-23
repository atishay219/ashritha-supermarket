import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { CORE_DEPARTMENTS } from "@/data/departments";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Explore the six core grocery departments at Ashritha Supermarket: Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.",
};

export default function DepartmentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
          Core Departments
        </p>
        <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
          Six thoughtfully arranged grocery departments
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          Our stores bring together fresh produce, daily cooking staples, chilled dairy,
          and household care in one welcoming neighbourhood space.
        </p>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {CORE_DEPARTMENTS.map((dept, index) => (
          <article
            key={dept.id}
            id={dept.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white/75"
          >
            <div className="aspect-[16/11] w-full overflow-hidden bg-[var(--color-cream-warm)]">
              <Image
                src={dept.image}
                alt={dept.imageAlt}
                width={800}
                height={560}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                  Department 0{index + 1}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--color-leaf)]">
                  {dept.name}
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--color-ink)]">
                  {dept.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--color-border)] pt-4 text-sm text-[var(--color-ink-muted)]">
                {dept.editorialNote}
              </p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-[var(--color-border)] bg-[var(--color-leaf-soft)] p-7 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">
              Ready to visit in person?
            </h2>
            <p className="text-base text-[var(--color-ink-muted)]">
              Browse our informational store directory to view sample neighbourhood store
              layouts and visit guidance.
            </p>
          </div>
          <Link
            href="/stores"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-6 py-3 text-base font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Find a store
          </Link>
        </div>
      </section>
    </div>
  );
}
