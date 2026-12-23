import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Site navigation", () => {
  it("renders 6 primary navigation links and no cart or list counter", () => {
    render(<SiteHeader />);
    const primaryNav = screen.getByRole("navigation", {
      name: /primary navigation/i,
    });

    const links = primaryNav.querySelectorAll("a");
    expect(links).toHaveLength(6);
    expect(screen.queryByText(/cart/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/shopping list/i)).not.toBeInTheDocument();
  });

  it("toggles mobile navigation with accessible aria-expanded and Escape key", () => {
    render(<SiteHeader />);
    const toggleBtn = screen.getByRole("button", {
      name: /open navigation menu/i,
    });

    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("renders footer navigation links and Ashritha Group identity", () => {
    render(<SiteFooter />);
    const footerNav = screen.getByRole("navigation", {
      name: /footer navigation/i,
    });
    expect(footerNav.querySelectorAll("a")).toHaveLength(6);
    expect(screen.getAllByText(/Part of Ashritha Group/i).length).toBeGreaterThan(0);
  });
});
