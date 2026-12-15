export const MENU_STORAGE_KEY = "bbs_menu_catalog_v1";
export const MENU_CATALOG_VERSION = 1;

export const cloneCatalog = (categories, items) => ({
  categories: categories.map((category) => ({ ...category })),
  items: items.map((item) => ({ ...item })),
});

export const normalizeCatalog = (candidate) => {
  const catalog = candidate?.catalog ?? candidate;
  if (!Array.isArray(catalog?.categories) || !Array.isArray(catalog?.items)) {
    return null;
  }

  const categoryIds = new Set();
  const categories = catalog.categories.map((category) => {
    const id = String(category?.id ?? "").trim();
    const label = String(category?.label ?? "").trim();
    if (!id || !label || categoryIds.has(id)) return null;
    categoryIds.add(id);
    return { id, label, description: String(category?.description ?? "").trim() };
  });

  if (categories.some((category) => !category)) return null;

  const itemIds = new Set();
  const items = catalog.items.map((item) => {
    const id = item?.id;
    const key = String(id ?? "").trim();
    const name = String(item?.name ?? "").trim();
    const category = String(item?.category ?? "").trim();
    const price = Number(item?.price);

    if (!key || !name || !categoryIds.has(category) || itemIds.has(key) || !Number.isFinite(price) || price < 0) {
      return null;
    }

    itemIds.add(key);
    return {
      id,
      category,
      name,
      description: String(item?.description ?? "").trim(),
      price,
      image: String(item?.image ?? "").trim(),
    };
  });

  return items.some((item) => !item) ? null : { categories, items };
};

export const serializeCatalog = (catalog) => JSON.stringify({
  version: MENU_CATALOG_VERSION,
  exportedAt: new Date().toISOString(),
  catalog,
}, null, 2);
