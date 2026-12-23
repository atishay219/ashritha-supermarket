"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock, Info, MapPin, Search, Store } from "lucide-react";
import {
  SAMPLE_STORES,
  filterStores,
  getUniqueStoreAreas,
} from "@/data/stores";

export function StoreDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("all");

  const areas = useMemo(() => getUniqueStoreAreas(SAMPLE_STORES), []);
  const filteredStores = useMemo(
    () => filterStores(SAMPLE_STORES, searchQuery, selectedArea),
    [searchQuery, selectedArea]
  );

  const hasActiveFilters = searchQuery.trim() !== "" || selectedArea !== "all";

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedArea("all");
  }

  return (
    <div className="space-y-8">
      {/* Sample Directory Notice */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-2xl border border-[var(--color-mango)] bg-[var(--color-mango-soft)] p-4 text-sm text-[var(--color-ink)]"
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-leaf)]" aria-hidden="true" />
        <p>
          <strong>Sample Store Entries:</strong> The stores listed below are fictional
          demonstration entries. Verified store names, street addresses, opening hours,
          and map directions will replace these samples once supplied by the client.
        </p>
      </div>

      {/* Search & Area Filter Controls */}
      <div className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream-warm)] p-5 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <label
            htmlFor="store-search"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
          >
            Search stores by name or area
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
              aria-hidden="true"
            />
            <input
              id="store-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Try Demo Market A or Central District"
              className="min-h-[44px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-cream)] py-2.5 pl-10 pr-4 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
            />
          </div>
        </div>

        <div className="sm:col-span-5">
          <label
            htmlFor="store-area-filter"
            className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
          >
            Filter by area
          </label>
          <select
            id="store-area-filter"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-base text-[var(--color-ink)]"
          >
            <option value="all">All areas</option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[var(--color-ink-muted)]" aria-live="polite">
          Showing {filteredStores.length} of {SAMPLE_STORES.length} sample{" "}
          {SAMPLE_STORES.length === 1 ? "store" : "stores"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-sm font-semibold text-[var(--color-leaf)] underline-offset-4 hover:bg-[var(--color-leaf-soft)] hover:underline"
          >
            Clear search and filter
          </button>
        )}
      </div>

      {/* Store Cards or Empty State */}
      {filteredStores.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredStores.map((store) => (
            <article
              key={store.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white/70 p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-mango-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--color-ink)]">
                    <Store className="h-3.5 w-3.5 text-[var(--color-leaf)]" aria-hidden="true" />
                    {store.badge}
                  </span>
                  <span className="text-sm font-medium text-[var(--color-leaf)]">
                    {store.area}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[var(--color-leaf)]">
                    {store.name}
                  </h2>
                  <p className="mt-2 text-base text-[var(--color-ink-muted)]">
                    {store.summary}
                  </p>
                </div>

                <dl className="space-y-2.5 border-t border-[var(--color-border)] pt-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-leaf)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Address status</dt>
                      <dd className="text-[var(--color-ink-muted)]">
                        {store.addressStatus}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-leaf)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Opening hours status</dt>
                      <dd className="text-[var(--color-ink-muted)]">
                        {store.hoursStatus}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Sample store highlights
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {store.facilities.map((facility) => (
                      <li
                        key={facility}
                        className="rounded-lg bg-[var(--color-leaf-soft)] px-3 py-1 text-xs font-medium text-[var(--color-leaf)]"
                      >
                        {facility}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center rounded-lg px-2 py-2 text-sm font-semibold text-[var(--color-leaf)] underline-offset-4 hover:underline"
                >
                  Need store assistance? Visit Contact →
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--color-tomato)]/30 bg-[var(--color-tomato-soft)]/50 p-8 text-center">
          <h2 className="text-xl font-bold text-[var(--color-tomato)]">
            No matching sample stores found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-base text-[var(--color-ink-muted)]">
            We could not find a sample store matching your search or selected area. Try
            clearing your filters to view all sample entries.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--color-leaf)] px-5 py-2.5 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
          >
            Reset search filters
          </button>
        </div>
      )}
    </div>
  );
}
