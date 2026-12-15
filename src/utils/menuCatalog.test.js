import { describe, expect, it } from "vitest";
import { normalizeCatalog, serializeCatalog } from "./menuCatalog";

const catalog = {
  categories: [{ id: "shawarma", label: "شاورما", description: "" }],
  items: [{ id: "chicken", category: "shawarma", name: "شاورما دجاج", description: "", price: 250, image: "" }],
};

describe("menu catalog validation", () => {
  it("accepts a valid catalog and preserves the supported item fields", () => {
    expect(normalizeCatalog(catalog)).toEqual(catalog);
    expect(normalizeCatalog(JSON.parse(serializeCatalog(catalog)))).toEqual(catalog);
  });

  it.each([
    ["duplicate category ids", { ...catalog, categories: [...catalog.categories, { id: "shawarma", label: "مكرر" }] }],
    ["duplicate item ids", { ...catalog, items: [...catalog.items, { ...catalog.items[0] }] }],
    ["an item without a matching category", { ...catalog, items: [{ ...catalog.items[0], category: "missing" }] }],
    ["a negative price", { ...catalog, items: [{ ...catalog.items[0], price: -1 }] }],
  ])("rejects %s", (_reason, invalidCatalog) => {
    expect(normalizeCatalog(invalidCatalog)).toBeNull();
  });
});
