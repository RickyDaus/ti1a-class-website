"use client";

import { useState } from "react";
import { Upload, Check, Trash2, Image as ImageIcon, AlertCircle, CheckCircle2 } from "lucide-react";
import { createClient } from "../../lib/supabase/client";
import {
  ALLOWED_IMAGE_TYPES,
  generateRandomPhotoPath,
  getPublicPhotoUrl,
  resizeImageForUpload,
} from "../../lib/supabase/storage";

const SLOT_DEFS = [
  { key: "hero-1", label: "Hero Kolase Kiri (hero-1)", defaultCaption: "KULIAH UMUM · P.01" },
  { key: "hero-2", label: "Hero Kolase Tengah Utama (hero-2)", defaultCaption: "FOTO ANGKATAN EDISI 01" },
  { key: "hero-3", label: "Hero Kolase Kanan (hero-3)", defaultCaption: "LAB KOMPUTER" },
  { key: "featured-memory", label: "Featured Memory (featured-memory)", defaultCaption: "Momen Awal Semester 1" },
];

export default function AdminHomeSlotsClient({ initialSlots = [] }) {
  const slotMapInitial = Object.fromEntries(
    SLOT_DEFS.map((def) => {
      const found = initialSlots.find((s) => s.key === def.key);
      return [
        def.key,
        found || {
          key: def.key,
          image_path: null,
          caption: def.defaultCaption,
          alt: `Foto ${def.label} kelas TI 1A UHAMKA`,
        },
      ];
    })
  );

  const [slots, setSlots] = useState(slotMapInitial);
  const [busyKey, setBusyKey] = useState(null);
  const [statusMsg, setStatusMsg] = useState(null);

  function updateField(key, field, value) {
    setSlots((prev) => ({
      ...prev,
      [key]: { ...prev[key], [field]: value },
    }));
  }

  async function handleSaveMeta(key) {
    if (busyKey) return;
    setBusyKey(key);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const slot = slots[key];
      const { error } = await supabase.from("home_slots").upsert({
        key,
        image_path: slot.image_path || null,
        caption: (slot.caption || "").trim(),
        alt: (slot.alt || "").trim() || "Foto dokumentasi kelas TI 1A UHAMKA",
        updated_at: new Date().toISOString(),
      });

      if (error) throw new Error(error.message);

      setStatusMsg({
        type: "success",
        text: `Slot "${key}" berhasil disimpan.`,
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan ${key}: ${err.message}`,
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleUploadSlot(key, e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || busyKey) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setStatusMsg({
        type: "error",
        text: "Format gambar harus JPG, PNG, atau WEBP.",
      });
      return;
    }

    setBusyKey(key);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const { file: resizedFile, mimeType } = await resizeImageForUpload(file);
      const newPath = generateRandomPhotoPath(`home/${key}`, mimeType);

      const { error: uploadErr } = await supabase.storage
        .from("photos")
        .upload(newPath, resizedFile, { contentType: mimeType, upsert: false });

      if (uploadErr) throw new Error(uploadErr.message);

      const oldPath = slots[key]?.image_path;
      const { error: dbErr } = await supabase.from("home_slots").upsert({
        key,
        image_path: newPath,
        caption: (slots[key]?.caption || "").trim(),
        alt: (slots[key]?.alt || "").trim() || "Foto dokumentasi kelas TI 1A UHAMKA",
        updated_at: new Date().toISOString(),
      });

      if (dbErr) {
        await supabase.storage.from("photos").remove([newPath]);
        throw new Error(dbErr.message);
      }

      if (oldPath) {
        await supabase.storage.from("photos").remove([oldPath]);
      }

      updateField(key, "image_path", newPath);
      setStatusMsg({
        type: "success",
        text: `Foto untuk slot "${key}" berhasil diperbarui.`,
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal upload foto ${key}: ${err.message}`,
      });
    } finally {
      setBusyKey(null);
    }
  }

  async function handleClearPhoto(key) {
    if (busyKey) return;
    setBusyKey(key);
    setStatusMsg(null);

    try {
      const supabase = createClient();
      const oldPath = slots[key]?.image_path;

      const { error } = await supabase.from("home_slots").upsert({
        key,
        image_path: null,
        caption: (slots[key]?.caption || "").trim(),
        alt: (slots[key]?.alt || "").trim() || "Foto dokumentasi kelas TI 1A UHAMKA",
        updated_at: new Date().toISOString(),
      });

      if (error) throw new Error(error.message);

      if (oldPath) {
        await supabase.storage.from("photos").remove([oldPath]);
      }

      updateField(key, "image_path", null);
      setStatusMsg({
        type: "success",
        text: `Foto slot "${key}" dikosongkan (kembali ke placeholder FOTO CONTOH).`,
      });
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus foto ${key}: ${err.message}`,
      });
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[3px_3px_0px_#14171F]">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
          Atur Foto Beranda
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          Unggah dan ganti foto untuk 3 kartu kolase Hero serta Featured Memory
          di halaman Beranda. Untuk foto pada bagian Gallery Beranda, atur
          opsi <code>show_on_home</code> di menu Gallery.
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
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SLOT_DEFS.map((def) => {
          const slot = slots[def.key];
          const publicUrl = slot?.image_path
            ? getPublicPhotoUrl(slot.image_path)
            : null;
          const isBusy = busyKey === def.key;

          return (
            <article
              key={def.key}
              className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    {def.label}
                  </span>
                </div>

                <div className="relative w-full h-44 bg-[#D9DBD5] border-[1.5px] border-ink rounded-lg overflow-hidden flex flex-col items-center justify-center">
                  {publicUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={publicUrl}
                      alt={slot.alt || def.label}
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
                </div>

                <div>
                  <label
                    htmlFor={`caption-${def.key}`}
                    className="block font-mono text-[11px] font-bold uppercase text-ink mb-1"
                  >
                    Caption
                  </label>
                  <input
                    id={`caption-${def.key}`}
                    type="text"
                    disabled={isBusy}
                    value={slot.caption || ""}
                    onChange={(e) =>
                      updateField(def.key, "caption", e.target.value)
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`alt-${def.key}`}
                    className="block font-mono text-[11px] font-bold uppercase text-ink mb-1"
                  >
                    Alt Text (Aksesibilitas)
                  </label>
                  <input
                    id={`alt-${def.key}`}
                    type="text"
                    disabled={isBusy}
                    value={slot.alt || ""}
                    onChange={(e) =>
                      updateField(def.key, "alt", e.target.value)
                    }
                    className="w-full h-10 px-3 rounded-lg bg-paper-bg border-[1.5px] border-ink text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-ink/15">
                <label className="flex-1 min-h-[40px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-marker-highlight">
                  <Upload size={14} />
                  <span>{isBusy ? "Proses..." : "Upload Foto"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isBusy}
                    onChange={(e) => handleUploadSlot(def.key, e)}
                    className="sr-only"
                  />
                </label>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSaveMeta(def.key)}
                  className="min-h-[40px] px-3 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 disabled:opacity-60"
                >
                  <Check size={14} />
                  <span>Simpan Teks</span>
                </button>

                {publicUrl && (
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleClearPhoto(def.key)}
                    aria-label={`Hapus foto ${def.key}`}
                    className="min-h-[40px] px-3 rounded-lg border-[1.5px] border-ink bg-surface-card text-status-error font-mono text-xs font-bold uppercase inline-flex items-center gap-1"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
