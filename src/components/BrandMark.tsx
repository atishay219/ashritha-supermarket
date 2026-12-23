import Link from "next/link";
import { Sprout } from "lucide-react";
import { SITE_IDENTITY } from "@/data/site-content";

interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className="inline-flex min-h-[44px] items-center gap-3 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          inverted
            ? "bg-[var(--color-mango)] text-[var(--color-ink)]"
            : "bg-[var(--color-leaf)] text-[var(--color-cream)]"
        }`}
        aria-hidden="true"
      >
        <Sprout className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight sm:text-xl ${
            inverted ? "text-[var(--color-cream)]" : "text-[var(--color-leaf)]"
          }`}
        >
          {SITE_IDENTITY.brandName}
        </span>
        <span
          className={`text-xs font-medium ${
            inverted ? "text-[var(--color-cream)]/80" : "text-[var(--color-ink-muted)]"
          }`}
        >
          {SITE_IDENTITY.groupName}
        </span>
      </span>
    </Link>
  );
}
