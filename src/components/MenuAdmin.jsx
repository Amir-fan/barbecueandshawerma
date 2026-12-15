import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft, Check, ChevronDown, ClipboardList, Download, Edit3, FileUp,
  ImagePlus, Layers3, LoaderCircle, Plus, RotateCcw, Search, ShieldCheck,
  ShieldAlert, Trash2, Upload, X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMenu } from "../context/MenuContext";

const blankItem = (category = "") => ({
  name: "",
  description: "",
  price: "",
  category,
  image: "",
});

const formatPrice = (price) => new Intl.NumberFormat("ar-SY").format(price);

function Dialog({ children, onClose, title }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-end justify-center bg-black/70 p-0 backdrop-blur-md md:items-center md:p-6"
        onMouseDown={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.98 }}
          transition={{ type: "spring", damping: 28, stiffness: 330 }}
          onMouseDown={(event) => event.stopPropagation()}
          className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-white/10 bg-[#151412] shadow-2xl md:rounded-xl"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#161513]/95 px-6 py-5 backdrop-blur">
            <h2 className="font-display text-2xl text-offwhite">{title}</h2>
            <button onClick={onClose} className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white" aria-label="إغلاق">
              <X size={22} />
            </button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Field({ label, children, hint }) {
  return (
    <label className="block space-y-2">
      <span className="flex items-center justify-between text-sm font-semibold text-offwhite/90">
        {label}
        {hint && <span className="font-normal text-xs text-white/35">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

function ItemForm({ initialItem, categories, onCancel, onSave }) {
  const [form, setForm] = useState(initialItem);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const fileInput = useRef(null);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const handleImage = (event) => {
    const [file] = event.target.files;
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("يرجى اختيار ملف صورة صالح.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError("حجم الصورة يجب أن يكون أقل من 3 ميغابايت.");
      return;
    }

    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => update("image", String(reader.result));
    reader.readAsDataURL(file);
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.category || form.price === "") {
      setError("أدخل الاسم والسعر والقسم قبل الحفظ.");
      return;
    }
    if (Number(form.price) < 0 || Number.isNaN(Number(form.price))) {
      setError("أدخل سعراً صالحاً.");
      return;
    }

    setSaving(true);
    try {
      await onSave({ ...form, imageFile, name: form.name.trim(), description: form.description.trim(), price: Number(form.price) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6 p-6" dir="rtl">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="اسم الصنف">
          <input value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="مثال: شاورما دجاج" className="admin-input" autoFocus />
        </Field>
        <Field label="السعر" hint="ل.س">
          <input value={form.price} onChange={(event) => update("price", event.target.value)} type="number" min="0" inputMode="numeric" placeholder="0" className="admin-input" />
        </Field>
      </div>

      <Field label="القسم">
        <div className="relative">
          <select value={form.category} onChange={(event) => update("category", event.target.value)} className="admin-input appearance-none pr-4">
            <option value="">اختر القسم</option>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.label}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
        </div>
      </Field>

      <Field label="الوصف" hint="اختياري">
        <textarea value={form.description} onChange={(event) => update("description", event.target.value)} rows="3" placeholder="وصف قصير وجذاب للصنف" className="admin-input resize-none" />
      </Field>

      <Field label="صورة الصنف" hint="رابط أو ملف أقل من 3MB">
        <div className="grid gap-4 md:grid-cols-[1fr_170px]">
          <div className="space-y-3">
            <input value={form.image} onChange={(event) => update("image", event.target.value)} placeholder="https:// أو /menu-images/..." className="admin-input" dir="ltr" />
            <input ref={fileInput} type="file" accept="image/*" onChange={handleImage} className="hidden" />
            <button type="button" onClick={() => fileInput.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-offwhite transition hover:border-ember/50 hover:bg-ember/10">
              <Upload size={17} /> رفع صورة من الجهاز
            </button>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-black/30">
            {form.image ? <img src={form.image} alt="معاينة الصنف" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-white/25"><ImagePlus size={28} /></div>}
          </div>
        </div>
      </Field>

      {error && <p className="rounded-lg border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}

      <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="rounded-lg px-5 py-3 font-semibold text-white/60 transition hover:bg-white/5 hover:text-white">إلغاء</button>
        <button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 font-semibold text-white transition hover:bg-ember-warm disabled:cursor-wait disabled:opacity-70">
          {saving ? <LoaderCircle size={18} className="animate-spin" /> : <Check size={18} />}
          حفظ الصنف
        </button>
      </div>
    </form>
  );
}

export function MenuAdmin({ onSignOut, adminEmail }) {
  const {
    menuItems, menuCategories, createItem, updateItem, deleteItem, createCategory, updateCategory,
    deleteCategory, exportCatalog, importCatalog, resetCatalog, publishCatalog, storageError, syncError, isSyncing, isPublished, isSupabaseConfigured,
  } = useMenu();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [itemDialog, setItemDialog] = useState(null);
  const [categoryDialog, setCategoryDialog] = useState(null);
  const [categoryLabel, setCategoryLabel] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [resetDialog, setResetDialog] = useState(false);
  const [notice, setNotice] = useState("");
  const importInput = useRef(null);

  const shownItems = useMemo(() => menuItems.filter((item) => {
    const inCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesQuery = `${item.name} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase());
    return inCategory && matchesQuery;
  }), [menuItems, query, selectedCategory]);

  const categoryName = (id) => menuCategories.find((category) => category.id === id)?.label || "قسم غير معروف";
  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const saveItem = async (item) => {
    try {
      if (itemDialog?.id) {
        await updateItem(itemDialog.id, item);
        showNotice("تم تحديث الصنف في المنيو.");
      } else {
        await createItem(item);
        showNotice("تمت إضافة الصنف للمنيو.");
      }
      setItemDialog(null);
    } catch (error) {
      showNotice(error instanceof Error ? error.message : "تعذر حفظ الصنف.");
    }
  };

  const saveCategory = async (event) => {
    event.preventDefault();
    const label = categoryLabel.trim();
    if (!label) {
      setCategoryError("أدخل اسم القسم.");
      return;
    }
    if (menuCategories.some((category) => category.id !== categoryDialog?.id && category.label === label)) {
      setCategoryError("هذا القسم موجود بالفعل.");
      return;
    }
    if (categoryDialog?.id) {
      await updateCategory(categoryDialog.id, { label });
      showNotice("تم تعديل القسم.");
    } else {
      const id = await createCategory({ label, description: "" });
      setSelectedCategory(id);
      showNotice("تم إنشاء قسم جديد.");
    }
    setCategoryDialog(null);
    setCategoryLabel("");
  };

  const downloadBackup = () => {
    const file = new Blob([exportCatalog()], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bbs-menu-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    showNotice("تم تنزيل نسخة احتياطية للمنيو.");
  };

  const restoreBackup = async (event) => {
    const [file] = event.target.files;
    if (!file) return;
    const result = importCatalog(await file.text());
    showNotice(result.message);
    event.target.value = "";
  };

  return (
    <main className="admin-shell min-h-screen pb-16 pt-5 text-offwhite" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="admin-hero overflow-hidden rounded-xl border border-white/10 p-6 sm:p-9">
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-offwhite/60 transition hover:text-offwhite"><ArrowLeft size={17} /> العودة إلى الموقع</a>
              <p className="admin-kicker">BBS / MENU OPERATIONS</p>
              <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">إدارة المنيو</h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-offwhite/60">تحكم مباشر بالأصناف والأسعار والصور. التعديلات تنعكس فوراً في المنيو المشترك.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={downloadBackup} className="admin-action" title="تنزيل نسخة احتياطية"><Download size={18} /><span className="hidden sm:inline">نسخة احتياطية</span></button>
              <input ref={importInput} type="file" accept="application/json" onChange={restoreBackup} className="hidden" />
              <button onClick={() => importInput.current?.click()} className="admin-action" title="استعادة نسخة"><FileUp size={18} /><span className="hidden sm:inline">استعادة</span></button>
              <button onClick={() => setItemDialog(blankItem(menuCategories[0]?.id))} className="inline-flex items-center justify-center gap-2 rounded-lg bg-offwhite px-5 py-4 font-bold text-charcoal-dark shadow-xl transition hover:bg-white">
                <Plus size={20} /> إضافة صنف جديد
              </button>
              {isSupabaseConfigured && !isPublished && <button onClick={() => void publishCatalog().then(() => showNotice("تم نشر المنيو المشترك.")).catch((error) => showNotice(error instanceof Error ? error.message : "تعذر نشر المنيو."))} className="admin-action">نشر المنيو الحالي</button>}
              {onSignOut && <button onClick={() => void onSignOut()} className="admin-action" title={adminEmail || "تسجيل الخروج"}><X size={18} /><span className="hidden sm:inline">خروج</span></button>}
            </div>
          </div>
        </header>

        {syncError ? (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-red-300/25 bg-red-400/10 p-4 text-red-100"><ShieldAlert className="mt-0.5 shrink-0" size={20} /><p className="text-sm leading-6">{syncError}</p></div>
        ) : storageError ? (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-amber-300/25 bg-amber-400/10 p-4 text-amber-100">
            <ShieldCheck className="mt-0.5 shrink-0" size={20} />
            <p className="text-sm leading-6">{storageError}</p>
          </div>
        ) : (
          <div className="mt-5 flex items-center gap-2 text-sm text-emerald-200/70"><Check size={16} /> {isSupabaseConfigured ? (isSyncing ? "جارٍ مزامنة المنيو المشترك…" : isPublished ? "المنيو المشترك متصل ومحمي" : "جاهز للنشر لأول مرة") : "الحفظ المحلي مفعل على هذا الجهاز"}</div>
        )}

        <section className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="admin-stat"><ClipboardList className="text-ember-warm" size={22} /><div><strong>{menuItems.length}</strong><span>صنف نشط</span></div></div>
          <div className="admin-stat"><Layers3 className="text-ember-warm" size={22} /><div><strong>{menuCategories.length}</strong><span>قسم في المنيو</span></div></div>
          <div className="admin-stat"><ImagePlus className="text-ember-warm" size={22} /><div><strong>{menuItems.filter((item) => item.image).length}</strong><span>صنف بصورة</span></div></div>
        </section>

        <section className="mt-8 rounded-xl border border-white/10 bg-[#151412] p-4 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-white/45">الأقسام</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => setSelectedCategory("all")} className={`admin-chip ${selectedCategory === "all" ? "admin-chip-active" : ""}`}>الكل <span>{menuItems.length}</span></button>
                {menuCategories.map((category) => (
                  <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`admin-chip ${selectedCategory === category.id ? "admin-chip-active" : ""}`}>
                    {category.label}<span>{menuItems.filter((item) => item.category === category.id).length}</span>
                  </button>
                ))}
                <button onClick={() => { setCategoryLabel(""); setCategoryDialog({}); }} className="admin-chip border-dashed text-ember-warm hover:border-ember/70"><Plus size={15} /> قسم</button>
              </div>
            </div>
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/35" size={18} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن صنف أو وصف..." className="admin-input pr-11" />
            </div>
          </div>
        </section>

        <section className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#151412]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-7">
            <div><h2 className="font-display text-2xl">الأصناف</h2><p className="mt-1 text-sm text-white/40">{shownItems.length} نتيجة ظاهرة</p></div>
            <button onClick={() => setItemDialog(blankItem(selectedCategory === "all" ? menuCategories[0]?.id : selectedCategory))} className="rounded-lg bg-ember/15 p-3 text-ember-warm transition hover:bg-ember hover:text-white" aria-label="إضافة صنف"><Plus size={19} /></button>
          </div>
          <div className="divide-y divide-white/[0.07]">
            {shownItems.map((item) => (
              <article key={item.id} className="group flex flex-col gap-4 p-4 transition hover:bg-white/[0.025] sm:flex-row sm:items-center sm:p-5">
                <div className="h-20 w-full shrink-0 overflow-hidden rounded-lg bg-black/30 sm:w-28">
                  {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-white/20"><ImagePlus size={22} /></div>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-xl text-offwhite">{item.name}</h3><span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] font-bold text-white/45">{categoryName(item.category)}</span></div>
                  <p className="mt-1 line-clamp-1 text-sm text-white/45">{item.description || "لا يوجد وصف لهذا الصنف"}</p>
                </div>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <strong className="font-display text-xl text-ember-warm">{formatPrice(item.price)} <span className="text-xs text-white/40">ل.س</span></strong>
                  <div className="flex gap-2 opacity-100 transition sm:opacity-60 sm:group-hover:opacity-100">
                    <button onClick={() => setItemDialog({ ...item })} className="rounded-lg border border-white/10 p-2.5 text-offwhite/70 transition hover:border-ember/50 hover:bg-ember/10 hover:text-ember-warm" aria-label={`تعديل ${item.name}`}><Edit3 size={17} /></button>
                    <button onClick={() => setDeleteCandidate(item)} className="rounded-lg border border-white/10 p-2.5 text-offwhite/70 transition hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-300" aria-label={`حذف ${item.name}`}><Trash2 size={17} /></button>
                  </div>
                </div>
              </article>
            ))}
            {!shownItems.length && <div className="px-6 py-20 text-center text-white/40">لا توجد أصناف مطابقة للبحث.</div>}
          </div>
        </section>

        <section className="mt-5 rounded-xl border border-white/10 bg-[#151412] p-5 sm:p-7">
          <div className="flex items-center justify-between"><div><h2 className="font-display text-2xl">إدارة الأقسام</h2><p className="mt-1 text-sm text-white/40">لا يمكن حذف قسم يحتوي على أصناف.</p></div><div className="flex gap-2"><button onClick={() => setResetDialog(true)} className="rounded-xl border border-white/10 p-2 text-white/45 transition hover:border-red-400/50 hover:text-red-300" title="استعادة المنيو الأصلي"><RotateCcw size={18} /></button><button onClick={() => { setCategoryLabel(""); setCategoryDialog({}); }} className="rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-offwhite transition hover:border-ember/60 hover:text-ember-warm">قسم جديد</button></div></div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {menuCategories.map((category) => {
              const count = menuItems.filter((item) => item.category === category.id).length;
              return <div key={category.id} className="rounded-2xl border border-white/10 bg-black/20 p-4"><div className="flex items-start justify-between gap-3"><div><p className="font-semibold text-offwhite">{category.label}</p><p className="mt-1 text-sm text-white/40">{count} أصناف</p></div><div className="flex items-center gap-1"><button onClick={() => { setCategoryLabel(category.label); setCategoryDialog(category); }} className="p-1 text-white/25 transition hover:text-ember-warm" aria-label={`تعديل قسم ${category.label}`}><Edit3 size={16} /></button><button onClick={async () => { try { if (await deleteCategory(category.id)) showNotice("تم حذف القسم."); else showNotice("انقل أو احذف أصناف القسم أولاً."); } catch (error) { showNotice(error instanceof Error ? error.message : "تعذر حذف القسم."); } }} className="p-1 text-white/25 transition hover:text-red-300" aria-label={`حذف قسم ${category.label}`}><Trash2 size={16} /></button></div></div></div>;
            })}
          </div>
        </section>
      </div>

      <AnimatePresence>{notice && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-6 left-1/2 z-[250] -translate-x-1/2 rounded-full border border-emerald-400/20 bg-[#173126] px-5 py-3 text-sm font-semibold text-emerald-100 shadow-2xl">{notice}</motion.div>}</AnimatePresence>

      {itemDialog && <Dialog title={itemDialog.id ? "تعديل الصنف" : "إضافة صنف جديد"} onClose={() => setItemDialog(null)}><ItemForm initialItem={itemDialog} categories={menuCategories} onCancel={() => setItemDialog(null)} onSave={saveItem} /></Dialog>}

      {categoryDialog && <Dialog title={categoryDialog.id ? "تعديل القسم" : "قسم جديد"} onClose={() => setCategoryDialog(null)}><form onSubmit={saveCategory} className="space-y-5 p-6"><Field label="اسم القسم"><input value={categoryLabel} onChange={(event) => { setCategoryLabel(event.target.value); setCategoryError(""); }} placeholder="مثال: مشروبات" className="admin-input" autoFocus /></Field>{categoryError && <p className="text-sm text-red-300">{categoryError}</p>}<div className="flex justify-end gap-3 border-t border-white/10 pt-5"><button type="button" onClick={() => setCategoryDialog(null)} className="rounded-xl px-4 py-3 text-white/60 hover:text-white">إلغاء</button><button className="rounded-xl bg-ember px-5 py-3 font-semibold text-white hover:bg-ember-warm">{categoryDialog.id ? "حفظ التعديل" : "إنشاء القسم"}</button></div></form></Dialog>}

      {deleteCandidate && <Dialog title="حذف الصنف" onClose={() => setDeleteCandidate(null)}><div className="space-y-6 p-6"><p className="leading-7 text-white/65">هل تريد حذف <strong className="text-offwhite">{deleteCandidate.name}</strong> من المنيو؟ سيختفي فوراً من قائمة العملاء.</p><div className="flex justify-end gap-3 border-t border-white/10 pt-5"><button onClick={() => setDeleteCandidate(null)} className="rounded-xl px-4 py-3 text-white/60 hover:text-white">إلغاء</button><button onClick={async () => { try { await deleteItem(deleteCandidate.id); setDeleteCandidate(null); showNotice("تم حذف الصنف من المنيو."); } catch (error) { showNotice(error instanceof Error ? error.message : "تعذر حذف الصنف."); } }} className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-400">حذف الصنف</button></div></div></Dialog>}

      {resetDialog && <Dialog title="استعادة المنيو الأصلي" onClose={() => setResetDialog(false)}><div className="space-y-6 p-6"><p className="leading-7 text-white/65">سيتم حذف كل التعديلات واستعادة قائمة المنيو الأصلية. حمّل نسخة احتياطية أولاً إذا أردت الاحتفاظ بالتغييرات.</p><div className="flex justify-end gap-3 border-t border-white/10 pt-5"><button onClick={() => setResetDialog(false)} className="rounded-xl px-4 py-3 text-white/60 hover:text-white">إلغاء</button><button onClick={async () => { try { await resetCatalog(); setResetDialog(false); showNotice("تمت استعادة المنيو الأصلي."); } catch (error) { showNotice(error instanceof Error ? error.message : "تعذر استعادة المنيو."); } }} className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-400">استعادة الأصلي</button></div></div></Dialog>}
    </main>
  );
}
