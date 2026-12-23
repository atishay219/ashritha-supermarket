import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StoreDirectoryClient } from "@/components/StoreDirectoryClient";

describe("StoreDirectoryClient", () => {
  it("renders both sample stores and labelled search/filter controls", () => {
    render(<StoreDirectoryClient />);

    expect(screen.getByLabelText(/search stores by name or area/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/filter by area/i)).toBeInTheDocument();
    expect(screen.getByText("Demo Market A")).toBeInTheDocument();
    expect(screen.getByText("Demo Market B")).toBeInTheDocument();
  });

  it("shows empty search state when no stores match and resets cleanly", () => {
    render(<StoreDirectoryClient />);

    const searchInput = screen.getByLabelText(/search stores by name or area/i);
    fireEvent.change(searchInput, { target: { value: "Unknown Store" } });

    expect(
      screen.getByText(/no matching sample stores found/i)
    ).toBeInTheDocument();

    const resetButton = screen.getByRole("button", {
      name: /reset search filters/i,
    });
    fireEvent.click(resetButton);

    expect(screen.getByText("Demo Market A")).toBeInTheDocument();
    expect(screen.getByText("Demo Market B")).toBeInTheDocument();
  });

  it("filters stores by area dropdown", () => {
    render(<StoreDirectoryClient />);

    const areaSelect = screen.getByLabelText(/filter by area/i);
    fireEvent.change(areaSelect, { target: { value: "Central District" } });

    expect(screen.queryByText("Demo Market A")).not.toBeInTheDocument();
    expect(screen.getByText("Demo Market B")).toBeInTheDocument();
  });
});
