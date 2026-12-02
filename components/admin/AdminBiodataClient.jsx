"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { createClient } from "../../lib/supabase/client";

function emptyStudentForm() {
  return {
    id: null,
    nim: "",
    nama: "",
    panggilan: "",
    domisili: "",
    asal: "",
    space: "Boys",
    kategori: "Web Dev",
    kelompok: "",
    website_url: "",
    sort_order: 0,
  };
}

function normalizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return "";
  return `https://${trimmed}`;
}

export default function AdminBiodataClient({ initialStudents = [] }) {
  const [students, setStudents] = useState(initialStudents);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(emptyStudentForm());
  const [saving, setSaving] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  function openNew() {
    setForm(emptyStudentForm());
    setFormOpen(true);
    setStatusMsg(null);
  }

  function openEdit(s) {
    setForm({
      id: s.id,
      nim: s.nim || "",
      nama: s.nama || "",
      panggilan: s.panggilan || "",
      domisili: s.domisili || "",
      asal: s.asal || "",
      space: s.space === "Girls" ? "Girls" : "Boys",
      kategori: s.kategori || "Web Dev",
      kelompok: s.kelompok || "",
      website_url: s.website_url || "",
      sort_order: Number(s.sort_order) || 0,
    });
    setFormOpen(true);
    setStatusMsg(null);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (saving) return;

    if (!form.nim.trim() || !form.nama.trim()) {
      setStatusMsg({
        type: "error",
        text: "NIM dan Nama Lengkap wajib diisi.",
      });
      return;
    }

    const normalizedUrl = normalizeUrl(form.website_url);
    if (form.website_url.trim() && !normalizedUrl) {
      setStatusMsg({
        type: "error",
        text: "Format URL Website tidak valid. Gunakan awalan https://",
      });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    const payload = {
      nim: form.nim.trim(),
      nama: form.nama.trim(),
      panggilan: form.panggilan.trim(),
      domisili: form.domisili.trim(),
      asal: form.asal.trim(),
      space: form.space === "Girls" ? "Girls" : "Boys",
      kategori: form.kategori.trim() || "Web Dev",
      kelompok: form.kelompok.trim(),
      website_url: normalizedUrl,
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      const supabase = createClient();
      if (form.id) {
        const { data: updated, error } = await supabase
          .from("biodata_students")
          .update(payload)
          .eq("id", form.id)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setStudents((prev) =>
          prev.map((s) => (s.id === form.id ? updated : s))
        );
        setStatusMsg({
          type: "success",
          text: `Biodata "${payload.nama}" berhasil diperbarui.`,
        });
      } else {
        const { data: inserted, error } = await supabase
          .from("biodata_students")
          .insert(payload)
          .select("*")
          .single();
        if (error) throw new Error(error.message);

        setStudents((prev) => [...prev, inserted]);
        setStatusMsg({
          type: "success",
          text: `Biodata "${payload.nama}" berhasil ditambahkan.`,
        });
      }
      setFormOpen(false);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menyimpan biodata: ${err.message}`,
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingItem || deletingBusy) return;
    setDeletingBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("biodata_students")
        .delete()
        .eq("id", deletingItem.id);
      if (error) throw new Error(error.message);

      setStudents((prev) => prev.filter((s) => s.id !== deletingItem.id));
      setStatusMsg({
        type: "success",
        text: `Biodata "${deletingItem.nama}" berhasil dihapus.`,
      });
      setDeletingItem(null);
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: `Gagal menghapus biodata: ${err.message}`,
      });
    } finally {
      setDeletingBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[3px_3px_0px_#14171F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-ink">
            Kelola Biodata &amp; Link Website ({students.length})
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Atur daftar NIM mahasiswa untuk halaman /biodata beserta link
            website pribadi (Netlify) masing-masing.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="min-h-[44px] px-4 rounded-lg bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 shrink-0 hover:opacity-90 cursor-pointer"
        >
          <Plus size={16} />
          <span>Tambah Mahasiswa</span>
        </button>
      </header>

      {statusMsg && (
        <div
          role="status"
          className={`rounded-xl p-4 border-[1.5px] flex items-start gap-2.5 text-sm ${
            statusMsg.type === "error"
              ? "bg-surface-card border-status-error text-status-error"
              : "bg-surface-card border-status-success text-ink"
          }`}
        >
          {statusMsg.type === "error" ? (
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2
              size={18}
              className="shrink-0 mt-0.5 text-status-success"
            />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {students.length === 0 ? (
          <div className="md:col-span-2 bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center text-sm text-ink-muted">
            Belum ada data mahasiswa di database. Klik &ldquo;Tambah
            Mahasiswa&rdquo; untuk mulai mengisi (selama kosong, halaman /biodata
            menampilkan data contoh).
          </div>
        ) : (
          students.map((s) => (
            <article
              key={s.id}
              className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-bold bg-paper-bg border border-ink px-2 py-0.5 rounded text-ink">
                    NIM: {s.nim}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-ink bg-paper-bg">
                      {s.space}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-ink/40 bg-surface-card">
                      {s.kategori}
                    </span>
                  </div>
                </div>

                <h2 className="font-display text-lg font-bold text-ink truncate">
                  {s.nama}
                </h2>
                <p className="font-mono text-xs text-ink-muted mt-0.5">
                  {[s.panggilan, s.domisili, s.asal, s.kelompok]
                    .filter(Boolean)
                    .join(" · ") || "Info tambahan belum diisi"}
                </p>

                {s.website_url ? (
                  <a
                    href={s.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-boys-blue hover:underline break-all"
                  >
                    <ExternalLink size={13} className="shrink-0" />
                    <span>{s.website_url}</span>
                  </a>
                ) : (
                  <p className="mt-2.5 font-mono text-[11px] text-status-error">
                    Link website belum diisi
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-ink/15">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="flex-1 min-h-[38px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-ink font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-surface-container cursor-pointer"
                >
                  <Pencil size={13} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeletingItem(s)}
                  className="min-h-[38px] px-3 rounded-lg border-[1.5px] border-status-error text-status-error bg-surface-card font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-status-error/10 cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Hapus</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Modal Form */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={form.id ? "Edit Biodata" : "Tambah Biodata"}
          onClick={() => setFormOpen(false)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] max-h-[90vh] overflow-y-auto flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-ink/15 pb-3">
              <h2 className="font-display text-xl font-bold text-ink">
                {form.id ? "Edit Biodata Mahasiswa" : "Tambah Biodata Mahasiswa"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="min-h-[36px] min-w-[36px] rounded-lg border border-ink bg-paper-bg flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    NIM *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nim}
                    onChange={(e) => setForm({ ...form, nim: e.target.value })}
                    placeholder="24010200xx"
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    placeholder="Nama Mahasiswa"
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">
                  Link Website Pribadi (Netlify)
                </label>
                <input
                  type="url"
                  value={form.website_url}
                  onChange={(e) =>
                    setForm({ ...form, website_url: e.target.value })
                  }
                  placeholder="https://nama-mahasiswa.netlify.app"
                  className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Ruang (Space)
                  </label>
                  <select
                    value={form.space}
                    onChange={(e) =>
                      setForm({ ...form, space: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  >
                    <option value="Boys">Boys</option>
                    <option value="Girls">Girls</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Kategori Minat
                  </label>
                  <select
                    value={form.kategori}
                    onChange={(e) =>
                      setForm({ ...form, kategori: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  >
                    <option value="Web Dev">Web Dev</option>
                    <option value="Mobile">Mobile</option>
                    <option value="AI & Data">AI &amp; Data</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Nama Panggilan
                  </label>
                  <input
                    type="text"
                    value={form.panggilan}
                    onChange={(e) =>
                      setForm({ ...form, panggilan: e.target.value })
                    }
                    placeholder="Contoh: Daus"
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Domisili
                  </label>
                  <input
                    type="text"
                    value={form.domisili}
                    onChange={(e) =>
                      setForm({ ...form, domisili: e.target.value })
                    }
                    placeholder="Jakarta Timur"
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Asal Sekolah
                  </label>
                  <input
                    type="text"
                    value={form.asal}
                    onChange={(e) => setForm({ ...form, asal: e.target.value })}
                    placeholder="SMAN / SMKN ..."
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Kelompok Praktikum
                  </label>
                  <input
                    type="text"
                    value={form.kelompok}
                    onChange={(e) =>
                      setForm({ ...form, kelompok: e.target.value })
                    }
                    placeholder="Cluster 01 (Lab A)"
                    className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">
                  Urutan Tampil (angka kecil tampil duluan)
                </label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: Number(e.target.value) })
                  }
                  className="w-full min-h-[42px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg text-sm"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="flex-1 min-h-[44px] rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 min-h-[44px] rounded-lg bg-ink text-surface-card border-[1.5px] border-ink font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 disabled:opacity-60 cursor-pointer"
                >
                  <Check size={15} />
                  <span>{saving ? "Menyimpan..." : "Simpan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Delete */}
      {deletingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi hapus biodata"
          onClick={() => !deletingBusy && setDeletingItem(null)}
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] flex flex-col gap-4"
          >
            <h2 className="font-display text-lg font-bold text-ink">
              Hapus Biodata Mahasiswa?
            </h2>
            <p className="text-sm text-ink-muted">
              Data{" "}
              <strong className="text-ink">
                {deletingItem.nama} ({deletingItem.nim})
              </strong>{" "}
              akan dihapus permanen.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingItem(null)}
                className="flex-1 min-h-[42px] rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold uppercase cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={handleConfirmDelete}
                className="flex-1 min-h-[42px] rounded-lg bg-status-error text-white border-[1.5px] border-ink font-mono text-xs font-bold uppercase disabled:opacity-60 cursor-pointer"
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
