"use client";

import { useState, useMemo } from "react";
import {
  Upload,
  Trash2,
  Pencil,
  Check,
  X,
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2,
  Home,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import {
  ALLOWED_IMAGE_TYPES,
  generateRandomPhotoPath,
  getPublicPhotoUrl,
  resizeImageForUpload,
} from "../../lib/supabase/storage";

const shapeOptions = [
  { value: "auto", label: "Auto (dari rasio foto)" },
  { value: "portrait", label: "Portrait (3:4)" },
  { value: "square", label: "Square (1:1)" },
  { value: "landscape", label: "Landscape (4:3)" },
  { value: "tall", label: "Tall (9:16)" },
];

export default function AdminGalleryClient({ initialPhotos = [] }) {
  const [photos, setPhotos] = useState(initialPhotos);

  // Multi-upload state
  const [pendingFiles, setPendingFiles] = useState([]);
  const [uploadCaption, setUploadCaption] = useState("");
  const [uploadTagsInput, setUploadTagsInput] = useState("");
  const [uploadShape, setUploadShape] = useState("auto");
  const [uploadTakenOn, setUploadTakenOn] = useState("");
  const [uploadShowOnHome, setUploadShowOnHome] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });

  // Edit modal state
  const [editingPhoto, setEditingPhoto] = useState(null);
  const [editForm, setEditForm] = useState({
    caption: "",
    tagsText: "",
    shape: "auto",
    taken_on: "",
    show_on_home: false,
  });
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete confirmation modal state
  const [deletingPhoto, setDeletingPhoto] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  // Global status message
  const [statusMsg, setStatusMsg] = useState(null);

  const existingTagSuggestions = useMemo(() => {
    const set = new Set();
    photos.forEach((p) => {
      (p.tags || []).forEach((t) => {
        const clean = String(t).trim().toLowerCase();
        if (clean) set.add(clean);
      });
    });
    return Array.from(set).sort();
  }, [photos]);

  function parseTags(str) {
    return Array.from(
      new Set(
        str
          .split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      )
    );
  }

  function appendTagSuggestion(currentStr, tag, setter) {
    const current = parseTags(currentStr);
    if (current.includes(tag)) return;
    setter([...current, tag].join(", "));
  }

  function handleFilesSelected(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const valid = [];
    const invalidNames = [];

    files.forEach((file) => {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        invalidNames.push(file.name);
      } else {
        valid.push({
          file,
          previewUrl: URL.createObjectURL(file),
          name: file.name,
        });
      }
    });

    if (invalidNames.length > 0) {
      setStatusMsg({
        type: "error",
        text: `Format tidak didukung (harus JPG/PNG/WEBP): ${invalidNames.join(", ")}`,
      });
    } else {
      setStatusMsg(null);
    }

    setPendingFiles((prev) => [...prev, ...valid]);
    e.target.value = "";
  }

  function removePendingFile(index) {
    setPendingFiles((prev) => {
      const target = prev[index];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  }

  async function handleUploadSubmit(e) {
    e.preventDefault();
    if (uploading) return;

    if (pendingFiles.length === 0) {
      setStatusMsg({
        type: "error",
        text: "Pilih minimal 1 foto JPG, PNG, atau WEBP terlebih dahulu.",
      });
      return;
    }

    setUploading(true);
    setStatusMsg(null);
    setUploadProgress({ current: 0, total: pendingFiles.length });

    const supabase = createClient();
    const { data: isAdmin, error: adminErr } = await supabase.rpc("is_admin");
    if (adminErr || !isAdmin) {
      setStatusMsg({
        type: "error",
        text: "Sesi admin tidak valid. Silakan login ulang.",
      });
      setUploading(false);
      return;
    }

    const tags = parseTags(uploadTagsInput);
    const uploadedRows = [];

    try {
      for (let i = 0; i < pendingFiles.length; i += 1) {
        const item = pendingFiles[i];
        setUploadProgress({ current: i + 1, total: pendingFiles.length });

        const { file: resizedFile, width, height, mimeType } =
          await resizeImageForUpload(item.file);

        const storagePath = generateRandomPhotoPath("gallery", mimeType);

        const { error: uploadErr } = await supabase.storage
          .from("photos")
          .upload(storagePath, resizedFile, {
            contentType: mimeType,
            upsert: false,
          });

        if (uploadErr) {
          throw new Error(`Gagal upload ${item.name}: ${uploadErr.message}`);
        }

        const { data: insertedRow, error: insertErr } = await supabase
          .from("gallery_photos")
          .insert({
            image_path: storagePath,
            width,
            height,
            caption: uploadCaption.trim(),
            tags,
            shape: uploadShape,
            taken_on: uploadTakenOn || null,
            show_on_home: uploadShowOnHome,
            sample: false,
          })
          .select("*")
          .single();

        if (insertErr) {
          await supabase.storage.from("photos").remove([storagePath]);
          throw new Error(
            `Gagal menyimpan metadata ${item.name}: ${insertErr.message}`
          );
        }

        uploadedRows.push(insertedRow);
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      }

      setPhotos((prev) => [...uploadedRows.reverse(), ...prev]);
      setPendingFiles([]);
      setUploadCaption("");
      setUploadTagsInput("");
      setUploadShape("auto");
      setUploadTakenOn("");
      setUploadShowOnHome(false);
      setStatusMsg({
        type: "success",
        text: `Berhasil mengunggah ${uploadedRows.length} foto ke Gallery.`,
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: err.message || "Terjadi kesalahan saat mengunggah foto.",
      });
    } finally {
      setUploading(false);
      setUploadProgress({ current: 0, total: 0 });
    }
  }

  function openEditModal(photo) {
    setEditingPhoto(photo);
    setEditForm({
      caption: photo.caption || "",
      tagsText: (photo.tags || []).join(", "),
      shape: photo.shape || "auto",
      taken_on: photo.taken_on || "",
      show_on_home: Boolean(photo.show_on_home),
    });
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editingPhoto || savingEdit) return;

    setSavingEdit(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const updatedPayload = {
        caption: editForm.caption.trim(),
        tags: parseTags(editForm.tagsText),
        shape: editForm.shape,
        taken_on: editForm.taken_on || null,
        show_on_home: editForm.show_on_home,
      };

      const { data: updatedRow, error } = await supabase
        .from("gallery_photos")
        .update(updatedPayload)
        .eq("id", editingPhoto.id)
        .select("*")
        .single();

      if (error) {
        throw new Error(error.message);
      }

      setPhotos((prev) =>
        prev.map((p) => (p.id === editingPhoto.id ? updatedRow : p))
      );
      setEditingPhoto(null);
      setStatusMsg({
        type: "success",
        text: "Perubahan metadata foto berhasil disimpan.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan perubahan: ${err.message}`,
      });
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingPhoto || deletingBusy) return;
    setDeletingBusy(true);
    setStatusMsg(null);

    try {
      const supabase = createClient();

      const { error: dbErr } = await supabase
        .from("gallery_photos")
        .delete()
        .eq("id", deletingPhoto.id);

      if (dbErr) {
        throw new Error(dbErr.message);
      }

      if (deletingPhoto.image_path) {
        await supabase.storage
          .from("photos")
          .remove([deletingPhoto.image_path]);
      }

      setPhotos((prev) => prev.filter((p) => p.id !== deletingPhoto.id));
      setDeletingPhoto(null);
      setStatusMsg({
        type: "success",
        text: "Foto berhasil dihapus dari Gallery.",
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus foto: ${err.message}`,
      });
    } finally {
      setDeletingBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[3px_3px_0px_#14171F]">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          Kelola Gallery Kelas
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          Unggah beberapa foto sekaligus (otomatis diperkecil di browser
          maksimal 1600px, format JPG/PNG/WEBP, maks 5 MB), atur tag, bentuk
          kartu, dan tampilkan di Beranda.
        </p>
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
            <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-ink" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Multi-Upload Form */}
      <section className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Upload size={18} />
          <h2 className="font-display text-lg font-bold text-ink">
            Tambah Foto Baru (Multi-Upload)
          </h2>
        </div>

        <form onSubmit={handleUploadSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="gallery-file-input"
              className="block font-mono text-xs font-bold uppercase text-ink mb-1.5"
            >
              Pilih Foto (JPG, PNG, WEBP)
            </label>
            <input
              id="gallery-file-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={uploading}
              onChange={handleFilesSelected}
              className="w-full text-sm file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-[1.5px] file:border-ink file:bg-paper-bg file:font-mono file:text-xs file:font-bold file:uppercase hover:file:bg-marker-highlight"
            />
          </div>

          {pendingFiles.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-paper-bg p-3 rounded-lg border border-ink/30">
              {pendingFiles.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="relative bg-surface-card border border-ink rounded-lg p-1.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.previewUrl}
                    alt={`Pratinjau ${item.name}`}
                    className="w-full h-24 object-cover rounded"
                  />
                  <p className="font-mono text-[10px] truncate mt-1 text-ink">
                    {item.name}
                  </p>
                  {!uploading && (
                    <button
                      type="button"
                      onClick={() => removePendingFile(idx)}
                      aria-label={`Hapus ${item.name} dari antrean`}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ink text-white flex items-center justify-center border border-white"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="upload-caption"
                className="block font-mono text-xs font-bold uppercase text-ink mb-1"
              >
                Caption
              </label>
              <input
                id="upload-caption"
                type="text"
                disabled={uploading}
                value={uploadCaption}
                onChange={(e) => setUploadCaption(e.target.value)}
                placeholder="Contoh: Praktikum Algoritma minggu ke-3"
                className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm text-ink focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="upload-shape"
                className="block font-mono text-xs font-bold uppercase text-ink mb-1"
              >
                Bentuk Kartu
              </label>
              <select
                id="upload-shape"
                disabled={uploading}
                value={uploadShape}
                onChange={(e) => setUploadShape(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm text-ink focus:outline-none"
              >
                {shapeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="upload-tags"
                className="block font-mono text-xs font-bold uppercase text-ink mb-1"
              >
                Tags (pisahkan dengan koma)
              </label>
              <input
                id="upload-tags"
                type="text"
                disabled={uploading}
                value={uploadTagsInput}
                onChange={(e) => setUploadTagsInput(e.target.value)}
                placeholder="kelas, kegiatan, kampus"
                className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm text-ink focus:outline-none"
              />
              {existingTagSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  <span className="font-mono text-[10px] text-ink-muted">
                    Saran tag:
                  </span>
                  {existingTagSuggestions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      disabled={uploading}
                      onClick={() =>
                        appendTagSuggestion(
                          uploadTagsInput,
                          tag,
                          setUploadTagsInput
                        )
                      }
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-ink/40 bg-paper-bg hover:bg-marker-highlight"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="upload-taken-on"
                className="block font-mono text-xs font-bold uppercase text-ink mb-1"
              >
                Tanggal Foto (Opsional)
              </label>
              <input
                id="upload-taken-on"
                type="date"
                disabled={uploading}
                value={uploadTakenOn}
                onChange={(e) => setUploadTakenOn(e.target.value)}
                className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm text-ink focus:outline-none"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-ink cursor-pointer">
            <input
              type="checkbox"
              disabled={uploading}
              checked={uploadShowOnHome}
              onChange={(e) => setUploadShowOnHome(e.target.checked)}
              className="w-4 h-4 accent-ink"
            />
            <span>Tampilkan di pratinjau Gallery Beranda (show_on_home)</span>
          </label>

          <button
            type="submit"
            disabled={uploading || pendingFiles.length === 0}
            className="min-h-[48px] px-5 rounded-lg bg-ink text-surface-card font-mono text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 border-[1.5px] border-ink shadow-[3px_3px_0px_#5B6170] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Upload size={16} />
            <span>
              {uploading
                ? `Mengunggah ${uploadProgress.current} dari ${uploadProgress.total} foto...`
                : `Upload ${pendingFiles.length > 0 ? pendingFiles.length : ""} Foto ke Gallery`}
            </span>
          </button>
        </form>
      </section>

      {/* Photo List */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-ink">
            Daftar Foto ({photos.length})
          </h2>
        </div>

        {photos.length === 0 ? (
          <div className="bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center">
            <p className="font-display font-bold text-lg text-ink">
              Belum ada foto di Gallery
            </p>
            <p className="text-sm text-ink-muted mt-1">
              Unggah foto pertama melalui form di atas.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {photos.map((photo) => {
              const publicUrl = photo.image_path
                ? getPublicPhotoUrl(photo.image_path)
                : null;

              return (
                <article
                  key={photo.id}
                  className="bg-surface-card border-[1.5px] border-ink rounded-xl p-3 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="relative w-full h-44 bg-[#D9DBD5] border-[1.5px] border-ink rounded-lg overflow-hidden flex flex-col items-center justify-center">
                      {publicUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={publicUrl}
                          alt={photo.caption || "Foto gallery kelas TI 1A"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <ImageIcon size={24} className="text-ink-muted" />
                          <span className="font-mono text-[10px] font-bold text-ink-muted uppercase mt-1">
                            FOTO CONTOH
                          </span>
                        </>
                      )}

                      <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                        {photo.sample && (
                          <span className="font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-marker-highlight border border-ink text-ink">
                            CONTOH
                          </span>
                        )}
                        {photo.show_on_home && (
                          <span className="font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-ink text-white inline-flex items-center gap-1">
                            <Home size={10} />
                            Beranda
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm font-bold text-ink mt-2.5 line-clamp-2">
                      {photo.caption || "(Tanpa caption)"}
                    </p>

                    <div className="flex flex-wrap gap-1 mt-1.5">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-paper-bg border border-ink/30 text-ink-muted uppercase">
                        {photo.shape || "auto"}
                      </span>
                      {(photo.tags || []).map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-paper-bg border border-ink text-ink"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-ink/15">
                    <button
                      type="button"
                      onClick={() => openEditModal(photo)}
                      className="flex-1 min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-marker-highlight"
                    >
                      <Pencil size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingPhoto(photo)}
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
      </section>

      {/* Edit Modal */}
      {editingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit metadata foto"
          onClick={() => !savingEdit && setEditingPhoto(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ink/20 pb-3">
              <h3 className="font-display text-xl font-bold text-ink">
                Edit Foto Gallery
              </h3>
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => setEditingPhoto(null)}
                aria-label="Tutup modal edit"
                className="w-8 h-8 rounded border border-ink flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3">
              <div>
                <label
                  htmlFor="edit-caption"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Caption
                </label>
                <input
                  id="edit-caption"
                  type="text"
                  disabled={savingEdit}
                  value={editForm.caption}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, caption: e.target.value }))
                  }
                  className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-tags"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Tags (pisah koma)
                </label>
                <input
                  id="edit-tags"
                  type="text"
                  disabled={savingEdit}
                  value={editForm.tagsText}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, tagsText: e.target.value }))
                  }
                  className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
                {existingTagSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {existingTagSuggestions.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        disabled={savingEdit}
                        onClick={() =>
                          appendTagSuggestion(editForm.tagsText, tag, (val) =>
                            setEditForm((f) => ({ ...f, tagsText: val }))
                          )
                        }
                        className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-ink/40 bg-paper-bg hover:bg-marker-highlight"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="edit-shape"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Bentuk Kartu
                </label>
                <select
                  id="edit-shape"
                  disabled={savingEdit}
                  value={editForm.shape}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, shape: e.target.value }))
                  }
                  className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                >
                  {shapeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-taken-on"
                  className="block font-mono text-xs font-bold uppercase mb-1"
                >
                  Tanggal Foto
                </label>
                <input
                  id="edit-taken-on"
                  type="date"
                  disabled={savingEdit}
                  value={editForm.taken_on}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, taken_on: e.target.value }))
                  }
                  className="w-full h-11 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer pt-1">
                <input
                  type="checkbox"
                  disabled={savingEdit}
                  checked={editForm.show_on_home}
                  onChange={(e) =>
                    setEditForm((f) => ({
                      ...f,
                      show_on_home: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-ink"
                />
                <span>Tampilkan di Beranda (show_on_home)</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-ink/15">
                <button
                  type="button"
                  disabled={savingEdit}
                  onClick={() => setEditingPhoto(null)}
                  className="min-h-[42px] px-4 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="min-h-[42px] px-4 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Check size={14} />
                  <span>{savingEdit ? "Menyimpan..." : "Simpan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* In-Page Delete Confirmation Dialog */}
      {deletingPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi hapus foto"
          onClick={() => !deletingBusy && setDeletingPhoto(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#B3261E] flex flex-col gap-4"
          >
            <h3 className="font-display text-xl font-bold text-ink">
              Hapus Foto Ini?
            </h3>
            <p className="text-sm text-ink-muted">
              Foto{" "}
              <strong className="text-ink">
                {deletingPhoto.caption || "(tanpa caption)"}
              </strong>{" "}
              akan dihapus permanen dari Gallery dan Storage.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingPhoto(null)}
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
