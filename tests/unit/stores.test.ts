import { describe, expect, it } from "vitest";
import { SAMPLE_STORES, filterStores, getUniqueStoreAreas } from "@/data/stores";

describe("Store directory data helpers", () => {
  it("contains Demo Market A and Demo Market B marked as samples", () => {
    expect(SAMPLE_STORES.map((s) => s.name)).toEqual([
      "Demo Market A",
      "Demo Market B",
    ]);
    expect(SAMPLE_STORES.every((s) => s.isSample)).toBe(true);
  });

  it("returns unique store areas", () => {
    expect(getUniqueStoreAreas(SAMPLE_STORES)).toEqual([
      "North Neighbourhood",
      "Central District",
    ]);
  });

  it("filters by search query matching store name or area", () => {
    expect(filterStores(SAMPLE_STORES, "Market A", "all")).toHaveLength(1);
    expect(filterStores(SAMPLE_STORES, "Central", "all")[0]?.name).toBe(
      "Demo Market B"
    );
  });

  it("filters by selected area", () => {
    const result = filterStores(SAMPLE_STORES, "", "North Neighbourhood");
    expect(result).toHaveLength(1);
    expect(result[0]?.name).toBe("Demo Market A");
  });

  it("returns an empty array when no stores match", () => {
    expect(filterStores(SAMPLE_STORES, "Nonexistent Area", "all")).toEqual([]);
  });
});
