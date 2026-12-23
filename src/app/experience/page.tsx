import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { EXPERIENCE_PILLARS, KITCHEN_STORIES } from "@/data/experience";

export const metadata: Metadata = {
  title: "In-Store Experience",
  description:
    "Discover the welcoming store atmosphere, quality approach, and everyday kitchen inspiration at Ashritha Supermarket.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
            In-Store Experience
          </p>
          <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
            Welcoming aisles, steady quality, and everyday warmth
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
            Visiting Ashritha Supermarket is designed to feel calm and neighbourly —
            with clear signage, fresh department displays, and helpful team members.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white/70 p-2">
            <Image
              src="/images/experience-aisles.svg"
              alt="Illustrative sunlit Ashritha Supermarket aisle with neat wooden shelving"
              width={960}
              height={640}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </header>

      {/* Brand Pillars */}
      <section className="mt-14 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            Our store atmosphere &amp; standards
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Note: Quality and freshness statements below are editorial placeholder copy
            pending final client verification.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[var(--color-border)] bg-white/75 p-6"
            >
              <h3 className="text-xl font-bold text-[var(--color-leaf)]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[var(--color-ink-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Kitchen Inspiration Editorial Stories */}
      <section
        id="kitchen-stories"
        className="mt-16 rounded-3xl border border-[var(--color-border)] bg-[var(--color-mango-soft)]/50 p-7 sm:p-10"
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
              Editorial Kitchen Stories
            </p>
            <h2 className="text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
              Everyday meals inspired by our aisles
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">
              From comforting weekday lunches to bright morning breakfasts, our core
              departments support the familiar flavours of home cooking.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)]">
              <Image
                src="/images/story-kitchen.svg"
                alt="Illustrative bowls of tomato pappu, lemon rice, and vegetable upma"
                width={960}
                height={640}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {KITCHEN_STORIES.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)] p-6"
            >
              <div>
                <h3 className="text-xl font-bold text-[var(--color-leaf)]">
                  {story.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--color-ink-muted)]">
                  {story.subtitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[var(--color-ink)]">
                  {story.story}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
                {story.departmentsFeatured.map((deptName) => (
                  <span
                    key={deptName}
                    className="rounded-md bg-[var(--color-leaf-soft)] px-2.5 py-1 text-xs font-medium text-[var(--color-leaf)]"
                  >
                    {deptName}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-12 flex justify-start">
        <Link
          href="/stores"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-6 py-3 text-base font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
        >
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Plan a store visit
        </Link>
      </div>
    </div>
  );
}
