"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, X } from "lucide-react";
import { PRIMARY_NAV_LINKS } from "@/data/site-content";
import { BrandMark } from "./BrandMark";

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-cream)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <BrandMark />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_LINKS.map((link) => {
            const active = isActiveRoute(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--color-leaf-soft)] font-semibold text-[var(--color-leaf)]"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-cream-warm)] hover:text-[var(--color-leaf)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/stores"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[var(--color-leaf)] px-3.5 py-2 text-sm font-semibold text-[var(--color-cream)] transition-colors hover:bg-[var(--color-leaf-dark)]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Stores</span>
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-cream)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-cream-warm)]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-panel"
          className="border-t border-[var(--color-border)] bg-[var(--color-cream)] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {PRIMARY_NAV_LINKS.map((link) => {
              const active = isActiveRoute(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`inline-flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[var(--color-leaf-soft)] font-semibold text-[var(--color-leaf)]"
                      : "text-[var(--color-ink)] hover:bg-[var(--color-cream-warm)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
