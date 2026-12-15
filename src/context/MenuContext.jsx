import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { menuCategories as defaultCategories, menuItems as defaultItems } from "../data/menu";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { MENU_STORAGE_KEY, cloneCatalog, normalizeCatalog, serializeCatalog } from "../utils/menuCatalog";

const MenuContext = createContext();
const CATALOG_ID = "primary";
const cloneDefaults = () => cloneCatalog(defaultCategories, defaultItems);

const readCatalog = () => {
  try {
    const saved = normalizeCatalog(JSON.parse(localStorage.getItem(MENU_STORAGE_KEY)));
    if (saved) return saved;
  } catch {
    // A corrupt local cache should not prevent the customer menu from loading.
  }
  return cloneDefaults();
};

const newId = () => typeof globalThis.crypto?.randomUUID === "function"
  ? `item-${globalThis.crypto.randomUUID()}`
  : `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const categoryIdFromLabel = (label) => label.trim().toLowerCase()
  .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
  .replace(/^-+|-+$/g, "") || `category-${Date.now()}`;

const safeImageExtension = (file) => ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" })[file.type];

export function MenuProvider({ children }) {
  const [catalog, setCatalog] = useState(readCatalog);
  const [storageError, setStorageError] = useState("");
  const [syncError, setSyncError] = useState("");
  const [isSyncing, setIsSyncing] = useState(isSupabaseConfigured);
  const [isPublished, setIsPublished] = useState(false);

  const loadRemoteCatalog = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("menu_catalog").select("catalog").eq("id", CATALOG_ID).maybeSingle();
    if (error) {
      setSyncError("تعذر الوصول إلى المنيو المشترك. يتم عرض آخر نسخة متاحة.");
      return;
    }
    if (data?.catalog) {
      const normalized = normalizeCatalog(data.catalog);
      if (normalized) {
        setCatalog(normalized);
        setSyncError("");
        setIsPublished(true);
      } else {
        setSyncError("المنيو المخزن غير صالح. يتم عرض النسخة الاحتياطية الآمنة.");
      }
    } else {
      setIsPublished(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setIsSyncing(false);
      return undefined;
    }
    let active = true;
    const initialise = async () => {
      await loadRemoteCatalog();
      if (active) setIsSyncing(false);
    };
    initialise();
    const channel = supabase.channel("menu-catalog")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "menu_catalog", filter: `id=eq.${CATALOG_ID}` }, (payload) => {
        const normalized = normalizeCatalog(payload.new?.catalog);
        if (normalized) setCatalog(normalized);
      })
      .subscribe();
    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [loadRemoteCatalog]);

  useEffect(() => {
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(catalog));
      setStorageError("");
    } catch {
      setStorageError("تعذر حفظ النسخة الاحتياطية على هذا الجهاز.");
    }
  }, [catalog]);

  const uploadImage = useCallback(async (file) => {
    if (!supabase || !file) return null;
    const extension = safeImageExtension(file);
    if (!extension) throw new Error("صيغة الصورة غير مدعومة.");
    const token = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);
    const path = `menu/${Date.now()}-${token}.${extension}`;
    const { error } = await supabase.storage.from("menu-images").upload(path, file, {
      cacheControl: "31536000",
      contentType: file.type,
      upsert: false,
    });
    if (error) throw new Error("تعذر رفع الصورة إلى التخزين المشترك.");
    return supabase.storage.from("menu-images").getPublicUrl(path).data.publicUrl;
  }, []);

  const persistCatalog = useCallback(async (nextCatalog) => {
    setCatalog(nextCatalog);
    if (!supabase) return;
    setIsSyncing(true);
    const { error } = await supabase.from("menu_catalog")
      .upsert({ id: CATALOG_ID, catalog: nextCatalog, updated_at: new Date().toISOString() }, { onConflict: "id" });
    setIsSyncing(false);
    if (error) {
      await loadRemoteCatalog();
      throw new Error("تعذر حفظ التعديل في المنيو المشترك. تحقق من صلاحية حساب الإدارة.");
    }
    setIsPublished(true);
  }, [loadRemoteCatalog]);

  const prepareItem = useCallback(async (item) => {
    const { imageFile, ...fields } = item;
    const uploadedImage = imageFile && supabase ? await uploadImage(imageFile) : fields.image;
    return { ...fields, image: uploadedImage || "", price: Number(fields.price) || 0 };
  }, [uploadImage]);

  const createItem = useCallback(async (item) => {
    const preparedItem = await prepareItem(item);
    const nextItem = { ...preparedItem, id: newId() };
    await persistCatalog({ ...catalog, items: [...catalog.items, nextItem] });
    return nextItem;
  }, [catalog, persistCatalog, prepareItem]);

  const updateItem = useCallback(async (id, changes) => {
    const preparedItem = await prepareItem(changes);
    await persistCatalog({ ...catalog, items: catalog.items.map((item) => item.id === id ? { ...item, ...preparedItem } : item) });
  }, [catalog, persistCatalog, prepareItem]);

  const deleteItem = useCallback(async (id) => {
    await persistCatalog({ ...catalog, items: catalog.items.filter((item) => item.id !== id) });
  }, [catalog, persistCatalog]);

  const createCategory = useCallback(async (category) => {
    const baseId = categoryIdFromLabel(category.label);
    let id = baseId;
    let suffix = 2;
    while (catalog.categories.some((existing) => existing.id === id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    await persistCatalog({ ...catalog, categories: [...catalog.categories, { ...category, id }] });
    return id;
  }, [catalog, persistCatalog]);

  const updateCategory = useCallback(async (id, changes) => {
    await persistCatalog({ ...catalog, categories: catalog.categories.map((category) => category.id === id ? { ...category, ...changes } : category) });
  }, [catalog, persistCatalog]);

  const deleteCategory = useCallback(async (id) => {
    if (catalog.items.some((item) => item.category === id)) return false;
    await persistCatalog({ ...catalog, categories: catalog.categories.filter((category) => category.id !== id) });
    return true;
  }, [catalog, persistCatalog]);

  const importCatalog = useCallback(async (text) => {
    try {
      const nextCatalog = normalizeCatalog(JSON.parse(text));
      if (!nextCatalog) return { ok: false, message: "ملف النسخة الاحتياطية غير صالح أو يحتوي على أصناف غير مرتبطة بقسم." };
      await persistCatalog(nextCatalog);
      return { ok: true, message: "تمت استعادة المنيو بنجاح." };
    } catch (error) {
      return { ok: false, message: error instanceof Error ? error.message : "تعذر قراءة ملف النسخة الاحتياطية." };
    }
  }, [persistCatalog]);

  const resetCatalog = useCallback(async () => persistCatalog(cloneDefaults()), [persistCatalog]);

  const value = useMemo(() => ({
    menuItems: catalog.items, menuCategories: catalog.categories, createItem, updateItem, deleteItem,
    createCategory, updateCategory, deleteCategory, exportCatalog: () => serializeCatalog(catalog),
    importCatalog, resetCatalog, publishCatalog: () => persistCatalog(catalog), storageError, syncError, isSyncing,
    isPublished, isSupabaseConfigured,
  }), [catalog, createCategory, createItem, deleteCategory, deleteItem, importCatalog, isPublished, isSyncing, persistCatalog, resetCatalog, storageError, syncError, updateCategory, updateItem]);

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) throw new Error("useMenu must be used within a MenuProvider");
  return context;
}
