import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { CORE_DEPARTMENTS } from "@/data/departments";
import { EXPERIENCE_PILLARS, KITCHEN_STORIES } from "@/data/experience";
import { CORPORATE_INTRO, HERO_CONTENT } from "@/data/site-content";
import { SAMPLE_STORES } from "@/data/stores";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream-warm)]/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--color-leaf-soft)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {HERO_CONTENT.eyebrow}
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.15] text-[var(--color-leaf)] sm:text-5xl">
              {HERO_CONTENT.headline}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[var(--color-ink-muted)]">
              {HERO_CONTENT.supportingText}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={HERO_CONTENT.primaryAction.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-6 py-3 text-base font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {HERO_CONTENT.primaryAction.label}
              </Link>
              <Link
                href={HERO_CONTENT.secondaryAction.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--color-leaf)] bg-[var(--color-cream)] px-6 py-3 text-base font-semibold text-[var(--color-leaf)] transition-colors hover:bg-[var(--color-leaf-soft)]"
              >
                {HERO_CONTENT.secondaryAction.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream)] p-2">
              <Image
                src={HERO_CONTENT.image}
                alt={HERO_CONTENT.imageAlt}
                width={1200}
                height={800}
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Introduction */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="rounded-3xl border border-[var(--color-border)] bg-white/75 p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
            {CORPORATE_INTRO.eyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            {CORPORATE_INTRO.heading}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-ink-muted)]">
            {CORPORATE_INTRO.body}
          </p>
          <div className="mt-6">
            <Link
              href={CORPORATE_INTRO.ctaHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold text-[var(--color-leaf)] underline-offset-4 hover:underline"
            >
              {CORPORATE_INTRO.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Core Departments Preview */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-cream-warm)]/45">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
                Core Departments
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                Six everyday aisles under one roof
              </h2>
            </div>
            <Link
              href="/departments"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-base font-semibold text-[var(--color-leaf)] hover:bg-[var(--color-leaf-soft)]"
            >
              View all departments
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_DEPARTMENTS.map((dept) => (
              <Link
                key={dept.id}
                href={`/departments#${dept.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)] transition-colors hover:border-[var(--color-leaf)]"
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
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-[var(--color-leaf)] group-hover:underline">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {dept.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* In-Store Experience & Kitchen Inspiration */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
                In-Store Experience
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                Designed for calm, unhurried daily visits
              </h2>
            </div>

            <div className="space-y-4">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[var(--color-border)] bg-white/70 p-5"
                >
                  <h3 className="text-lg font-bold text-[var(--color-leaf)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/experience"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-mango-soft)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-mango)]/40"
            >
              <Compass className="h-4 w-4 text-[var(--color-leaf)]" aria-hidden="true" />
              Explore in-store stories
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-mango-soft)]/55 p-6 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
                  Everyday Kitchen Inspiration
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--color-ink)]">
                  Familiar dishes from everyday aisles
                </h2>
                <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)]">
                  <Image
                    src="/images/story-kitchen.svg"
                    alt="Illustrative spread of tomato pappu, lemon rice, and vegetable upma"
                    width={960}
                    height={640}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {KITCHEN_STORIES.map((story) => (
                    <div
                      key={story.id}
                      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-cream)] p-3.5"
                    >
                      <h3 className="text-sm font-bold text-[var(--color-leaf)]">
                        {story.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                        {story.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/experience#kitchen-stories"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-leaf)] underline-offset-4 hover:underline"
                >
                  Read our kitchen stories
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sample Stores Preview */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-leaf-soft)]/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
                Store Directory Preview
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                Sample neighbourhood store entries
              </h2>
            </div>
            <Link
              href="/stores"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-leaf)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
            >
              Open store directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SAMPLE_STORES.map((store) => (
              <div
                key={store.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-mango-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--color-ink)]">
                    {store.badge}
                  </span>
                  <span className="text-sm font-medium text-[var(--color-leaf)]">
                    {store.area}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-[var(--color-leaf)]">
                  {store.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {store.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Assistance & Visit Us */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--color-border)] bg-[var(--color-cream-warm)] p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Customer Assistance
            </div>
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">
              Questions before your next store visit?
            </h2>
            <p className="text-base text-[var(--color-ink-muted)]">
              Explore our customer assistance topics or browse our sample store directory
              for visit guidance.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[var(--color-leaf)] bg-[var(--color-cream)] px-6 py-3 text-base font-semibold text-[var(--color-leaf)] transition-colors hover:bg-[var(--color-leaf)] hover:text-[var(--color-cream)]"
          >
            Visit Contact & Support
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
