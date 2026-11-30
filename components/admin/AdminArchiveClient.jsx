"use client";

import { useState, useMemo } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Check,
  X,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import {
  ALLOWED_IMAGE_TYPES,
  generateRandomPhotoPath,
  getPublicPhotoUrl,
  resizeImageForUpload,
} from "../../lib/supabase/storage";

const GIRLS_CATEGORIES = ["TikTok/Video", "Live Photo", "Vlog", "Photo Dump", "Memories"];
const BOYS_CATEGORIES = ["Momen Lab", "Futsal", "Vlog", "Photo Dump", "Memories"];

function emptyArchiveForm(space = "girls") {
  return {
    id: null,
    space,
    category: space === "girls" ? "Photo Dump" : "Momen Lab",
    title: "",
    description: "",
    media_type: "image",
    media_path: null,
    tagsText: "",
    date: "TANGGAL BELUM DIISI",
    featured: false,
    sample: false,
  };
}

export default function AdminArchiveClient({ initialItems = [] }) {
  const [items, setItems] = useState(initialItems);
  const [filterSpace, setFilterSpace] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyArchiveForm("girls"));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  const visibleItems = useMemo(() => {
    if (filterSpace === "all") return items;
    return items.filter((it) => it.space === filterSpace);
  }, [items, filterSpace]);

  function openNew(space) {
    setForm(emptyArchiveForm(space));
    setFormOpen(true);
    setStatusMsg(null);
  }

  function openEdit(item) {
    setForm({
      id: item.id,
      space: item.space,
      category: item.category || "Photo Dump",
      title: item.title || "",
      description: item.description || "",
      media_type: item.media_type || "image",
      media_path: item.media_path || item.thumbnail_path || null,
      tagsText: (item.tags || []).join(", "),
      date: item.date || "TANGGAL BELUM DIISI",
      featured: Boolean(item.featured),
      sample: Boolean(item.sample),
    });
    setFormOpen(true);
    setStatusMsg(null);
  }

  async function handleUploadImage(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || uploading) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setStatusMsg({
        type: "error",
        text: "Format gambar harus JPG, PNG, atau WEBP.",
      });
      return;
    }

    setUploading(true);
    setStatusMsg(null);
    try {
      const supabase = createClient();
      const { file: resizedFile, mimeType } = await resizeImageForUpload(file);
      const path = generateRandomPhotoPath(`archive/${form.space}`, mimeType);

      const { error } = await supabase.storage
        .from("photos")
        .upload(path, resizedFile, { contentType: mimeType, upsert: false });

      if (error) throw new Error(error.message);
      setForm((prev) => ({ ...prev, media_path: path }));
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal upload gambar archive: ${err.message}`,
      });
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (saving || uploading) return;

    if (!form.title.trim()) {
      setStatusMsg({
        type: "error",
        text: "Judul item archive wajib diisi.",
      });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    const tags = Array.from(
      new Set(
        form.tagsText
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      )
    );

    const payload = {
      space: form.space,
      category: form.category.trim() || "Photo Dump",
      title: form.title.trim(),
      description: form.description.trim(),
      media_type: form.media_type,
      media_path: form.media_path || null,
      thumbnail_path: form.media_path || null,
      tags,
      date: form.date.trim() || "TANGGAL BELUM DIISI",
      featured: Boolean(form.featured),
      sample: Boolean(form.sample),
    };

    try {
      const supabase = createClient();
      if (form.id) {
        const { data: updated, error } = await supabase
          .from("archive_items")
          .update(payload)
          .eq("id", form.id)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setItems((prev) =>
          prev.map((it) => (it.id === form.id ? updated : it))
        );
        setStatusMsg({
          type: "success",
          text: `Item "${payload.title}" berhasil diperbarui.`,
        });
      } else {
        const { data: inserted, error } = await supabase
          .from("archive_items")
          .insert(payload)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setItems((prev) => [inserted, ...prev]);
        setStatusMsg({
          type: "success",
          text: `Item "${payload.title}" berhasil ditambahkan.`,
        });
      }
      setFormOpen(false);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan archive: ${err.message}`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingItem || deletingBusy) return;
    setDeletingBusy(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("archive_items")
        .delete()
        .eq("id", deletingItem.id);
      if (error) throw new Error(error.message);

      if (deletingItem.media_path) {
        await supabase.storage
          .from("photos")
          .remove([deletingItem.media_path]);
      }

      setItems((prev) => prev.filter((it) => it.id !== deletingItem.id));
      setDeletingItem(null);
      setStatusMsg({
        type: "success",
        text: "Item archive berhasil dihapus.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus item: ${err.message}`,
      });
    } finally {
      setDeletingBusy(false);
    }
  }

  const categorySuggestions =
    form.space === "girls" ? GIRLS_CATEGORIES : BOYS_CATEGORIES;

  return (
    <div className="flex flex-col gap-6">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[3px_3px_0px_#14171F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
            Kelola Archive (Girls &amp; Boys)
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Tambah, edit, dan hapus item archive masing-masing ruang.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openNew("girls")}
            className="min-h-[42px] px-3.5 rounded-lg bg-girls-pink text-girls-plum border-[1.5px] border-girls-plum font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
          >
            <Plus size={15} />
            <span>Tambah Girls</span>
          </button>
          <button
            type="button"
            onClick={() => openNew("boys")}
            className="min-h-[42px] px-3.5 rounded-lg bg-boys-blue text-white border-[1.5px] border-boys-navy font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
          >
            <Plus size={15} />
            <span>Tambah Boys</span>
          </button>
        </div>
      </header>

      {statusMsg && (
        <div
          role="status"
          className={`p-3.5 rounded-lg border-[1.5px] flex items-start gap-2.5 text-sm font-medium ${
            statusMsg.type === "error"
              ? "border-status-error bg-red-50 text-status-error"
              : "border-ink bg-surface-card text-ink shadow-[2px_2px_0px_#14171F]"
          }`}
        >
          {statusMsg.type === "error" ? (
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <div className="flex items-center gap-2">
        {[
          { id: "all", label: `Semua (${items.length})` },
          {
            id: "girls",
            label: `Girls (${items.filter((i) => i.space === "girls").length})`,
          },
          {
            id: "boys",
            label: `Boys (${items.filter((i) => i.space === "boys").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterSpace(tab.id)}
            className={`min-h-[38px] px-3.5 rounded-lg border-[1.5px] border-ink font-mono text-xs font-bold uppercase ${
              filterSpace === tab.id
                ? "bg-ink text-surface-card"
                : "bg-surface-card text-ink hover:bg-paper-bg"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <div className="bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center">
          <p className="font-display text-lg font-bold text-ink">
            Belum ada item archive
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleItems.map((it) => {
            const imgUrl =
              it.media_path || it.thumbnail_path
                ? getPublicPhotoUrl(it.media_path || it.thumbnail_path)
                : null;

            return (
              <article
                key={it.id}
                className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-20 h-20 shrink-0 rounded-lg bg-[#D9DBD5] border-[1.5px] border-ink overflow-hidden flex items-center justify-center">
                    {imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imgUrl}
                        alt={it.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon size={20} className="text-ink-muted" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap gap-1.5 mb-1">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                          it.space === "girls"
                            ? "bg-girls-pink text-girls-plum border-girls-plum"
                            : "bg-boys-blue text-white border-boys-navy"
                        }`}
                      >
                        {it.space}
                      </span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-paper-bg border border-ink/40">
                        {it.category}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-bold text-ink truncate">
                      {it.title}
                    </h2>
                    <p className="text-xs text-ink-muted line-clamp-2 mt-0.5">
                      {it.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-ink/15">
                  <button
                    type="button"
                    onClick={() => openEdit(it)}
                    className="flex-1 min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-marker-highlight"
                  >
                    <Pencil size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingItem(it)}
                    className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card text-status-error font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-red-50"
                  >
                    <Trash2 size={13} />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Modal Form */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => !saving && setFormOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ink/20 pb-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {form.id ? "Edit Item Archive" : "Tambah Item Archive"} ({form.space})
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() => setFormOpen(false)}
                className="w-8 h-8 rounded border border-ink flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-3">
              <div className="flex items-center gap-3 bg-paper-bg p-3 rounded-lg border border-ink/30">
                <div className="w-16 h-16 shrink-0 rounded bg-[#D9DBD5] border border-ink overflow-hidden flex items-center justify-center">
                  {form.media_path ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getPublicPhotoUrl(form.media_path)}
                      alt="Pratinjau"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon size={20} className="text-ink-muted" />
                  )}
                </div>
                <label className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-marker-highlight">
                  <Upload size={14} />
                  <span>{uploading ? "Mengunggah..." : "Upload Foto / Cover"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={uploading || saving}
                    onChange={handleUploadImage}
                    className="sr-only"
                  />
                </label>
              </div>

              <div>
                <label
                  htmlFor="arc-title"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Judul *
                </label>
                <input
                  id="arc-title"
                  type="text"
                  required
                  disabled={saving}
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="arc-cat"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Kategori
                  </label>
                  <select
                    id="arc-cat"
                    disabled={saving}
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  >
                    {categorySuggestions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="arc-type"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Tipe Media
                  </label>
                  <select
                    id="arc-type"
                    disabled={saving}
                    value={form.media_type}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        media_type: e.target.value,
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  >
                    <option value="image">Image / Photo</option>
                    <option value="video">Video / Vlog</option>
                    <option value="motion">Live Photo</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="arc-desc"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Deskripsi
                </label>
                <textarea
                  id="arc-desc"
                  rows={3}
                  disabled={saving}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full p-2.5 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="arc-tags"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Tags (pisah koma)
                  </label>
                  <input
                    id="arc-tags"
                    type="text"
                    disabled={saving}
                    value={form.tagsText}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, tagsText: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="arc-date"
                    className="block font-mono text-xs font-bold uppercase mb-1"
                  >
                    Tanggal / Keterangan
                  </label>
                  <input
                    id="arc-date"
                    type="text"
                    disabled={saving}
                    value={form.date}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-1 text-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Featured</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={saving}
                    checked={form.sample}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, sample: e.target.checked }))
                    }
                    className="w-4 h-4 accent-ink"
                  />
                  <span>Tandai CONTOH</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-ink/20">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setFormOpen(false)}
                  className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Check size={14} />
                  <span>{saving ? "Menyimpan..." : "Simpan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => !deletingBusy && setDeletingItem(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#B3261E] flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-ink">
              Hapus Item Archive?
            </h3>
            <p className="text-sm text-ink-muted">
              Item <strong className="text-ink">{deletingItem.title}</strong> akan
              dihapus permanen.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingItem(null)}
                className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={handleConfirmDelete}
                className="min-h-[40px] px-4 rounded-lg border-[1.5px] border-ink bg-status-error text-white font-mono text-xs font-bold uppercase disabled:opacity-60"
              >
                {deletingBusy ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
