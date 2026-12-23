import type { Metadata } from "next";
import { StoreDirectoryClient } from "@/components/StoreDirectoryClient";

export const metadata: Metadata = {
  title: "Store Directory",
  description:
    "Browse sample Ashritha Supermarket store entries, search by name or area, and find customer assistance.",
};

export default function StoresPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-8 max-w-3xl space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-leaf)]">
          Store Directory
        </p>
        <h1 className="text-3xl font-extrabold text-[var(--color-leaf)] sm:text-4xl">
          Find an Ashritha Supermarket store
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          Search or filter our informational store directory by name or neighbourhood area.
        </p>
      </header>

      <StoreDirectoryClient />
    </div>
  );
}
