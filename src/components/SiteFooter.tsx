import Link from "next/link";
import { FOOTER_NAV_LINKS, SITE_IDENTITY } from "@/data/site-content";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-leaf)] text-[var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm space-y-3">
            <BrandMark inverted />
            <p className="text-sm leading-relaxed text-[var(--color-cream)]/85">
              {SITE_IDENTITY.description}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-2 gap-y-1">
            {FOOTER_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-cream)]/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[var(--color-cream)]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_IDENTITY.copyrightNotice}</p>
          <p>
            Informational corporate brand website — no online ordering, pricing, or tracking.
          </p>
        </div>
      </div>
    </footer>
  );
}
