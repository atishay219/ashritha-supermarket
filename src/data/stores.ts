export interface StoreEntry {
  id: string;
  name: string;
  area: string;
  badge: string;
  summary: string;
  addressStatus: string;
  hoursStatus: string;
  facilities: string[];
  isSample: true;
}

export const SAMPLE_STORES: StoreEntry[] = [
  {
    id: "demo-market-a",
    name: "Demo Market A",
    area: "North Neighbourhood",
    badge: "Sample Store Entry",
    summary:
      "Illustrative neighbourhood supermarket layout showcasing fresh produce at the entrance, wide pantry aisles, and calm customer service counters.",
    addressStatus: "Verified street address & directions link pending client input",
    hoursStatus: "Verified opening hours pending client input",
    facilities: [
      "Fresh Produce Showcase",
      "Six Core Departments",
      "Accessible Wide Aisles",
    ],
    isSample: true,
  },
  {
    id: "demo-market-b",
    name: "Demo Market B",
    area: "Central District",
    badge: "Sample Store Entry",
    summary:
      "Illustrative community store format designed for quick daily visits, featuring chilled dairy cases, rice and pulses, and household essentials.",
    addressStatus: "Verified street address & directions link pending client input",
    hoursStatus: "Verified opening hours pending client input",
    facilities: [
      "Chilled Dairy Section",
      "Staples & Cooking Essentials",
      "In-Store Customer Assistance",
    ],
    isSample: true,
  },
];

export function filterStores(
  stores: StoreEntry[],
  searchQuery: string,
  selectedArea: string
): StoreEntry[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const normalizedArea = selectedArea.trim().toLowerCase();

  return stores.filter((store) => {
    const matchesArea =
      !normalizedArea ||
      normalizedArea === "all" ||
      store.area.toLowerCase() === normalizedArea;

    if (!matchesArea) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      store.name.toLowerCase().includes(normalizedQuery) ||
      store.area.toLowerCase().includes(normalizedQuery) ||
      store.summary.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getUniqueStoreAreas(stores: StoreEntry[]): string[] {
  return Array.from(new Set(stores.map((store) => store.area)));
}
